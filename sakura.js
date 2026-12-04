/* Small, irregular pastel sakura petals scattered by clicks. */
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const touch=window.matchMedia('(pointer: coarse)');
 const rand=(a,b)=>a+Math.random()*(b-a);
 const shapes=[
   'M11 27 C3 20 0 12 4 5 C7 0 13 1 15 4 C19 0 24 5 22 11 C21 19 15 24 11 27Z',
   'M8 28 C3 20 0 12 5 5 C8 1 15 0 18 4 C23 9 20 16 16 21 C12 25 10 27 8 28Z',
   'M13 28 C7 25 1 18 2 11 C3 5 8 2 11 5 C15 0 22 2 23 8 C25 15 19 23 13 28Z',
   'M10 28 C6 24 1 17 3 9 C5 3 10 1 14 3 C18 4 21 9 19 15 C17 21 12 24 10 28Z',
   'M13 27 C4 22 2 15 4 8 C6 3 12 1 17 3 C21 5 23 10 20 16 C18 21 15 25 13 27Z'
 ];
 const palettes=[['#ffe6ee','#efb9ce'],['#ffdce9','#f1b5ca'],['#fce3e7','#eab4c4'],['#ffeaf1','#edbfd2'],['#f8d9e5','#e9acbf']];
 const sprites=shapes.map((shape,index)=>{
   const [light,dark]=palettes[index];
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 30"><defs><linearGradient id="p" x2="80%" y2="100%"><stop stop-color="'+light+'"/><stop offset="100%" stop-color="'+dark+'"/></linearGradient></defs><path fill="url(#p)" d="'+shape+'"/></svg>';
   return 'data:image/svg+xml,'+encodeURIComponent(svg);
 });
 let active=0;
 document.addEventListener('click',event=>{
   if(reduced.matches||!event.isTrusted||event.button!==0||
      (!event.detail&&!event.pointerType&&!event.clientX&&!event.clientY)||
      event.target.closest?.('canvas,input,textarea,select'))return;
   const mobile=touch.matches, limit=mobile?12:30, count=Math.min(mobile?4:7,limit-active);
   if(count<=0)return;
   const fragment=document.createDocumentFragment();
   const parent=event.target.closest?.('dialog[open]')||document.body;
   for(let i=0;i<count;i++){
     const petal=document.createElement('img');
     petal.className='sakuraPetal';petal.alt='';petal.setAttribute('aria-hidden','true');
     petal.src=sprites[Math.floor(rand(0,sprites.length))];
     const angle=rand(0,Math.PI*2), distance=rand(18,55), duration=rand(750,1150);
     const dx=Math.cos(angle)*distance, dy=Math.sin(angle)*distance;
     Object.assign(petal.style,{left:event.clientX+'px',top:event.clientY+'px',width:rand(12,20)+'px',animationDuration:duration+'ms'});
     petal.style.setProperty('--petal-x',dx+'px');
     petal.style.setProperty('--petal-y',dy+'px');
     petal.style.setProperty('--petal-fall',dy+rand(36,68)+'px');
     petal.style.setProperty('--petal-spin',rand(-170,170)+'deg');
     active++;
     const remove=()=>{petal.removeEventListener('animationend',remove);clearTimeout(timer);active--;petal.remove()};
     const timer=setTimeout(remove,duration+120);
     petal.addEventListener('animationend',remove,{once:true});
     fragment.append(petal);
   }
   parent.append(fragment);
 },{capture:true,passive:true});
})();
