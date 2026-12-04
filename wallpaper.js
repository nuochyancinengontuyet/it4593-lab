
/* Local wallpaper preferences stored as image blobs, never sent to Firebase or Gemini. */
(()=>{
 const root=document.documentElement, layer=document.getElementById('wallpaperLayer'),
 dialog=document.getElementById('wallpaperDialog'), input=document.getElementById('wallpaperInput'),
 preview=document.getElementById('wallpaperPreview'), label=document.getElementById('wallpaperPreviewLabel'),
 status=document.getElementById('wallpaperStatus'), choose=document.getElementById('chooseWallpaper'),
 reset=document.getElementById('resetWallpaper');
 let currentURL='', busy=false;
 const dbPromise=new Promise((resolve,reject)=>{
   try{
     const req=indexedDB.open('kanji-lab-wallpaper',1);
     req.onupgradeneeded=()=>req.result.createObjectStore('preferences');
     req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
     req.onblocked=()=>reject(new Error('Storage blocked'));
   }catch(e){reject(e)}
 });
 async function storage(action,blob){
   const db=await dbPromise;
   return new Promise((resolve,reject)=>{
     const tx=db.transaction('preferences',action==='get'?'readonly':'readwrite'), store=tx.objectStore('preferences');
     const req=action==='get'?store.get('image'):action==='put'?store.put(blob,'image'):store.delete('image');
     tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
   });
 }
 function show(blob){
   if(currentURL)URL.revokeObjectURL(currentURL);
   currentURL=blob?URL.createObjectURL(blob):'';
   const bg=currentURL?'url("'+currentURL+'")':'url("./ellen1.jpg")';
   layer.style.backgroundImage=bg;preview.style.backgroundImage=bg;
   root.toggleAttribute('data-wallpaper',true);
   label.hidden=true;reset.disabled=!currentURL;
 }
 function setBusy(value){busy=value;choose.disabled=value;reset.disabled=value||!currentURL}
 async function optimize(file){
   if(!/^image\/(jpeg|png|webp|gif|avif|bmp|x-ms-bmp|heic|heif)$/i.test(file.type))throw new Error('Hãy chọn ảnh JPG, PNG, WebP hoặc định dạng ảnh được trình duyệt hỗ trợ.');
   if(file.size>30*1024*1024)throw new Error('Ảnh quá lớn. Vui lòng chọn ảnh dưới 30 MB.');
   const url=URL.createObjectURL(file);
   try{
     const img=new Image();img.src=url;await img.decode();
     if(!img.naturalWidth||!img.naturalHeight)throw new Error('Không đọc được ảnh.');
     const scale=Math.min(1,2400/Math.max(img.naturalWidth,img.naturalHeight));
     const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
     const ctx=c.getContext('2d');if(!ctx)throw new Error('Không xử lý được ảnh.');
     ctx.drawImage(img,0,0,c.width,c.height);
     return await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('Không thể lưu ảnh.')),'image/webp',.88));
   }finally{URL.revokeObjectURL(url)}
 }
 document.getElementById('wallpaperButton').onclick=()=>{dialog.showModal()};
 document.getElementById('closeWallpaper').onclick=()=>dialog.close();
 choose.onclick=()=>input.click();
 input.onchange=async()=>{
   const file=input.files[0];input.value='';if(!file||busy)return;
   setBusy(true);status.textContent='Đang xử lý ảnh…';
   try{
     const blob=await optimize(file);show(blob);
     try{await storage('put',blob);status.textContent='Đã đổi ảnh nền và lưu trên thiết bị.'}
     catch{status.textContent='Đã đổi ảnh nền, nhưng trình duyệt không cho lưu. Ảnh chỉ dùng trong phiên này.'}
   }catch(e){status.textContent=e.message||'Không mở được ảnh. Hãy chọn ảnh khác.'}
   finally{setBusy(false)}
 };
 reset.onclick=async()=>{
   if(busy)return;setBusy(true);
   try{await storage('delete');show(null);status.textContent='Đã khôi phục giao diện mặc định.'}
   catch{show(null);status.textContent='Đã khôi phục trong phiên này; không thể xóa ảnh đã lưu.'}
   finally{setBusy(false)}
 };
 show(null);
 setBusy(true);
 storage('get').then(blob=>{if(blob instanceof Blob)show(blob)}).catch(()=>{}).finally(()=>setBusy(false));
})();

