(function(){
'use strict';
var header=document.querySelector('.nav'),toggle=document.querySelector('.nav-toggle'),menu=document.getElementById('siteNav');
if(!header||!toggle||!menu)return;

function setOpen(open){
  header.classList.toggle('menu-open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
}
toggle.addEventListener('click',function(){
  setOpen(toggle.getAttribute('aria-expanded')!=='true');
});
menu.addEventListener('click',function(event){
  if(event.target.closest('a'))setOpen(false);
});
document.addEventListener('click',function(event){
  if(toggle.getAttribute('aria-expanded')==='true'&&!header.contains(event.target))setOpen(false);
});
document.addEventListener('keydown',function(event){
  if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
    setOpen(false);
    toggle.focus();
  }
});
window.addEventListener('resize',function(){
  if(window.innerWidth>700)setOpen(false);
});
})();
