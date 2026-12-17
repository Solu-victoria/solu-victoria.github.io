(function(){
'use strict';
var key='soluchi-theme',theme='dark';
try{
  theme=localStorage.getItem(key)==='light'?'light':'dark';
}catch(error){
  console.warn('Theme preference could not be loaded:',error);
}
document.documentElement.setAttribute('data-theme',theme);
document.addEventListener('DOMContentLoaded',function(){
  var darkButton=document.getElementById('themeDark'),lightButton=document.getElementById('themeLight');
  if(!darkButton||!lightButton)return;
  function apply(next){
    theme=next;
    document.documentElement.setAttribute('data-theme',theme);
    darkButton.setAttribute('aria-pressed',theme==='dark');
    lightButton.setAttribute('aria-pressed',theme==='light');
    try{
      localStorage.setItem(key,theme);
    }catch(error){
      console.warn('Theme preference could not be saved:',error);
    }
  }
  darkButton.addEventListener('click',function(){apply('dark')});
  lightButton.addEventListener('click',function(){apply('light')});
  darkButton.setAttribute('aria-pressed',theme==='dark');
  lightButton.setAttribute('aria-pressed',theme==='light');
});
})();
