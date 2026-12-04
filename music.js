
(()=>{
 const tracks=Array.isArray(window.KANJI_MUSIC_TRACKS)?window.KANJI_MUSIC_TRACKS:[{"name":"Music 1","src":"./music1.mp3"},{"name":"Music 2","src":"./music2.mp3"},{"name":"Music 3","src":"./music3.mp3"}];
 const el=id=>document.getElementById(id), dialog=el('musicDialog'), trigger=el('soundToggle'), audio=new Audio();
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('kanji-music-'+key))??fallback}catch{return fallback}};
 const save=(key,value)=>{try{localStorage.setItem('kanji-music-'+key,JSON.stringify(value))}catch{}};
 let index=tracks.findIndex(t=>t.src===read('track-src',null));if(index<0)index=Number(read('track',0));if(!Number.isInteger(index)||index<0||index>=tracks.length)index=0;
 audio.preload='metadata';audio.setAttribute('playsinline','');audio.hidden=true;document.body.append(audio);audio.volume=Math.max(0,Math.min(1,Number(read('volume',.5))||0));
 el('musicVolume').value=audio.volume;
 el('musicShuffle').checked=!!read('shuffle',false);
 el('musicRepeat').checked=!!read('repeat',false);
 audio.loop=el('musicRepeat').checked;
 const oldSound=trigger.onclick;
 el('musicEffects').checked=trigger.getAttribute('aria-pressed')==='true';
 el('musicEffects').onchange=()=>{if(oldSound)oldSound();update()};
 trigger.removeAttribute('aria-pressed');trigger.title='Nhạc nền';trigger.setAttribute('aria-label','Mở trình phát nhạc nền');trigger.setAttribute('aria-haspopup','dialog');
 const buttons=tracks.map((track,i)=>{const b=document.createElement('button');b.type='button';b.className='secondary track';b.textContent=(i+1)+'. '+track.name;b.onclick=()=>load(i,true);el('musicTracks').append(b);return b});
 function update(){el('musicNow').textContent=tracks[index]?.name||'Chưa có bài nhạc';el('musicPlay').textContent=audio.paused?'▶ Phát':'Ⅱ Tạm dừng';trigger.classList.toggle('on',!audio.paused);trigger.removeAttribute('aria-pressed');buttons.forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-current',i===index?'true':'false')})}
 let autoPending=false, dragging=false, seekTarget=null, seekJob=0, seekTimer=null, seekAbort=null, localAudioURL='';
 const seek=el('musicSeek');
 function cancelSeek(){seekJob++;clearTimeout(seekTimer);seekTimer=null;seekAbort?.abort();seekAbort=null;seekTarget=null;dragging=false;}
 function releaseAudioURL(){if(localAudioURL){URL.revokeObjectURL(localAudioURL);localAudioURL='';}}
 const activationEvents=['pointerup','touchend','click','keydown'];
 let playAttempt=0;
 function cancelAutoplay(){autoPending=false;for(const type of activationEvents)document.removeEventListener(type,resumeOnGesture,true)}
 function resumeOnGesture(event){
   if(!autoPending||!event.isTrusted)return;
   if(event.type==='keydown'&&(event.repeat||['Shift','Control','Alt','Meta','Escape'].includes(event.key)))return;
   if(event.target.closest?.('#musicPlay,#musicPrev,#musicNext,#musicTracks'))return;
   if(audio.paused)play(true);
 }
 function play(automatic=false){
   if(!automatic)cancelAutoplay();
   const attempt=++playAttempt;
   el('musicStatus').textContent='';
   audio.play().catch(e=>{
     if(attempt!==playAttempt||(automatic&&!autoPending))return;
     if(e.name==='NotAllowedError'&&automatic){
       el('musicStatus').textContent='Chạm vào màn hình để bắt đầu phát nhạc.';
     }else{
       if(automatic&&e.name!=='AbortError')cancelAutoplay();
       if(e.name!=='AbortError')el('musicStatus').textContent='Không phát được nhạc. Kiểm tra tệp MP3 hoặc nhấn Phát lại.';
     }
     update();
   });
 }
 function load(i,start){cancelSeek();releaseAudioURL();index=(i+tracks.length)%tracks.length;audio.src=tracks[index].src;save('track',index);save('track-src',tracks[index].src);el('musicSeek').value=0;el('musicStatus').textContent='';update();if(start)play()}
 function next(){let i=(index+1)%tracks.length;if(el('musicShuffle').checked&&tracks.length>1)i=(index+1+Math.floor(Math.random()*(tracks.length-1)))%tracks.length;load(i,true)}
 const fmt=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
 function clock(){
   const ready=Number.isFinite(audio.duration)&&audio.duration>0;
   seek.disabled=!ready;
   const time=dragging&&ready?audio.duration*Number(seek.value)/100:seekTarget??audio.currentTime;
   el('musicTime').textContent=fmt(time)+' / '+fmt(audio.duration);
   if(!dragging&&seekTarget===null)seek.value=ready?100*audio.currentTime/audio.duration:0;
 }
 function isSeekable(t){for(let i=0;i<audio.seekable.length;i++)if(t>=audio.seekable.start(i)&&t<=audio.seekable.end(i)+.1)return true;return false}
 async function useLocalAudio(t,job){
   if(job!==seekJob||localAudioURL)return;
   const controller=new AbortController();seekAbort=controller;
   el('musicStatus').textContent='Đang tải nhạc để tua…';
   try{
     const response=await fetch(tracks[index].src,{signal:controller.signal});
     if(!response.ok)throw Error('HTTP '+response.status);
     const blob=await response.blob();
     if(job!==seekJob)return;
     const wasPlaying=!audio.paused;
     localAudioURL=URL.createObjectURL(blob);
     audio.src=localAudioURL;
     audio.addEventListener('loadedmetadata',()=>{if(job!==seekJob)return;audio.currentTime=Math.min(t,Math.max(0,audio.duration-.05));seekTarget=null;clock();el('musicStatus').textContent='';if(wasPlaying)play();},{once:true});
     audio.load();
   }catch(e){if(job===seekJob&&e.name!=='AbortError'){seekTarget=null;el('musicStatus').textContent='Không thể tua bài này. Hãy thử lại.';clock()}}
   finally{if(seekAbort===controller)seekAbort=null}
 }
 function commitSeek(){
   if(!Number.isFinite(audio.duration)||audio.duration<=0)return;
   const t=Math.min(Math.max(0,audio.duration-.05),audio.duration*Number(seek.value)/100);
   cancelSeek();seekTarget=t;const job=seekJob;
   if(!isSeekable(t)&&!localAudioURL){useLocalAudio(t,job);return}
   try{audio.currentTime=t}catch{useLocalAudio(t,job);return}
   seekTimer=setTimeout(()=>{if(job!==seekJob)return;if((audio.seeking||Math.abs(audio.currentTime-t)>2)&&!localAudioURL)useLocalAudio(t,job);else{seekTarget=null;clock()}},1500);
 }
 audio.addEventListener('seeked',()=>{if(seekTarget!==null&&Math.abs(audio.currentTime-seekTarget)<2){clearTimeout(seekTimer);seekTarget=null;clock()}});
 trigger.onclick=()=>{if(!dialog.open)dialog.showModal();update()};
 el('musicClose').onclick=()=>dialog.close();
 el('musicPlay').onclick=()=>{cancelAutoplay();playAttempt++;if(audio.paused)play();else audio.pause()};
 el('musicPrev').onclick=()=>load(index-1,true);el('musicNext').onclick=next;
 el('musicVolume').oninput=e=>{audio.volume=Number(e.target.value);save('volume',audio.volume)};
 seek.oninput=()=>{dragging=true;clock()};
 seek.onchange=commitSeek;
 seek.addEventListener('pointercancel',()=>{dragging=false;clock()});
 seek.addEventListener('blur',()=>{if(dragging){dragging=false;clock()}});
 el('musicShuffle').onchange=e=>save('shuffle',e.target.checked);
 el('musicRepeat').onchange=e=>{audio.loop=e.target.checked;save('repeat',audio.loop)};
 audio.addEventListener('ended',next);
 ['play','pause'].forEach(event=>audio.addEventListener(event,update));
 audio.addEventListener('playing',cancelAutoplay);
 ['timeupdate','loadedmetadata','durationchange'].forEach(event=>audio.addEventListener(event,clock));
 audio.addEventListener('error',()=>{cancelAutoplay();el('musicStatus').textContent='Không tải được '+tracks[index].src;update()});
 if(!tracks.length){trigger.onclick=()=>{if(!dialog.open)dialog.showModal()};for(const id of ['musicPlay','musicPrev','musicNext','musicSeek','musicShuffle','musicRepeat'])el(id).disabled=true;el('musicNow').textContent='Chưa có bài nhạc';el('musicStatus').textContent='Danh sách nhạc đang trống.';return;}
 clock();load(index,false);
 autoPending=true;for(const type of activationEvents)document.addEventListener(type,resumeOnGesture,{capture:true,passive:true});play(true);
})();
