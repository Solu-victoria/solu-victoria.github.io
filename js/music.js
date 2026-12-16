(function(){
'use strict';
var audio=document.getElementById('bgm'), key='soluchi-music-time', restored=false;
if(!audio)return;

function restore(){
  if(restored||audio.readyState<1)return;
  restored=true;
  var saved=Number(localStorage.getItem(key));
  if(!Number.isFinite(saved)||saved<0)return;
  audio.currentTime=Number.isFinite(audio.duration)&&audio.duration>0?saved%audio.duration:saved;
}
function save(){
  if(audio.readyState>=1&&Number.isFinite(audio.currentTime))localStorage.setItem(key,String(audio.currentTime));
}

audio.addEventListener('loadedmetadata',restore);
audio.addEventListener('timeupdate',save);
audio.addEventListener('pause',save);
window.addEventListener('pagehide',save);
if(audio.readyState>=1)restore();

window.MUSIC={
  play:function(){restore();return audio.play()},
  pause:function(){save();audio.pause()}
};
})();
