(function(){
'use strict';
var dialog=document.createElement('dialog');
dialog.className='lightbox';
dialog.setAttribute('aria-label','Image viewer');
dialog.innerHTML='<button class="lightbox-close" type="button" aria-label="Close image viewer">Close</button>'
  +'<button class="lightbox-prev" type="button" aria-label="Previous image">Previous</button>'
  +'<figure class="lightbox-figure"><img class="lightbox-image" alt=""><figcaption class="lightbox-caption"></figcaption></figure>'
  +'<button class="lightbox-next" type="button" aria-label="Next image">Next</button>'
  +'<p class="lightbox-count" aria-live="polite"></p>';
document.body.appendChild(dialog);

var image=dialog.querySelector('.lightbox-image');
var caption=dialog.querySelector('.lightbox-caption');
var count=dialog.querySelector('.lightbox-count');
var currentImages=[],currentIndex=0,returnFocus=null,touchStartX=null;

function getImages(){
  return Array.prototype.filter.call(document.querySelectorAll('img'),function(img){
    return !img.closest('dialog.lightbox')&&img.naturalWidth>0&&img.getClientRects().length>0;
  });
}
function imageLabel(img){
  var figure=img.closest('figure');
  return img.alt||figure&&figure.getAttribute('data-label')||'Image';
}
function prepareImages(){
  getImages().forEach(function(img){
    img.tabIndex=0;
    img.setAttribute('aria-label','View full-size image: '+imageLabel(img));
  });
}
function showImage(index){
  currentIndex=(index+currentImages.length)%currentImages.length;
  var selected=currentImages[currentIndex];
  image.src=selected.currentSrc||selected.src;
  image.alt=selected.alt||imageLabel(selected);
  caption.textContent=imageLabel(selected);
  count.textContent=(currentIndex+1)+' of '+currentImages.length;
}
function openImage(selected){
  currentImages=getImages();
  var index=currentImages.indexOf(selected);
  if(index<0)return;
  returnFocus=selected;
  showImage(index);
  dialog.showModal();
  dialog.querySelector('.lightbox-close').focus();
}
function closeViewer(){
  if(dialog.open)dialog.close();
}

prepareImages();
new MutationObserver(prepareImages).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',function(event){
  var target=event.target;
  var selected=target&&target.closest?target.closest('img'):null;
  if(!selected||!getImages().includes(selected))return;
  event.preventDefault();
  openImage(selected);
},true);
document.addEventListener('keydown',function(event){
  var selected=event.target;
  if(selected&&selected.tagName==='IMG'&&(event.key==='Enter'||event.key===' ')){
    event.preventDefault();
    openImage(selected);
  }
});
dialog.querySelector('.lightbox-close').addEventListener('click',closeViewer);
dialog.querySelector('.lightbox-prev').addEventListener('click',function(){showImage(currentIndex-1)});
dialog.querySelector('.lightbox-next').addEventListener('click',function(){showImage(currentIndex+1)});
dialog.addEventListener('click',function(event){if(event.target===dialog)closeViewer()});
dialog.addEventListener('close',function(){
  if(returnFocus&&returnFocus.isConnected)returnFocus.focus();
});
dialog.addEventListener('keydown',function(event){
  if(event.key==='Escape'){event.preventDefault();closeViewer()}
  else if(event.key==='ArrowLeft'){event.preventDefault();showImage(currentIndex-1)}
  else if(event.key==='ArrowRight'){event.preventDefault();showImage(currentIndex+1)}
});
dialog.addEventListener('touchstart',function(event){
  touchStartX=event.changedTouches[0].clientX;
},{passive:true});
dialog.addEventListener('touchend',function(event){
  if(touchStartX===null)return;
  var distance=event.changedTouches[0].clientX-touchStartX;
  touchStartX=null;
  if(Math.abs(distance)<50||currentImages.length<2)return;
  showImage(currentIndex+(distance<0?1:-1));
},{passive:true});
})();
