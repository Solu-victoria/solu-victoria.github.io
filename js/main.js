(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var SP=window.SPRITES, root=document.documentElement;
var M={paused:false,sound:false,reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches};
if(M.reduced) root.classList.add('reduce');
var typingAudio=$('#typingSound'), heroInView=false, heroTyping=false;
if(typingAudio)typingAudio.volume=.5;

function syncTypingSound(){
  if(!typingAudio)return;
  if(M.sound&&!M.paused&&!M.reduced&&heroInView&&heroTyping){
    if(typingAudio.paused)typingAudio.play().catch(function(e){if(e.name!=='AbortError')console.warn('Could not play the typing sound:',e)});
  }else typingAudio.pause();
}
if(typingAudio)typingAudio.addEventListener('error',function(){console.error('Typing sound could not be loaded. Add a Pixabay MP3 at assets/audio/typing.mp3.')});

/* ---------- one clock for everything: pausing it pauses typing, walking and frames ---------- */
var tasks=new Set(), last=performance.now();
function loop(t){var dt=M.paused?0:Math.min(t-last,60);last=t;
  tasks.forEach(function(k){if(k(dt)===true)tasks.delete(k)});requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* ---------- sprite helpers ---------- */
function mk(name,parent,figH){
  var d=SP[name], s=figH/d.ch, el=document.createElement('div');
  el.className='spr';el.style.width=d.cw*s+'px';el.style.height=figH+'px';
  el.style.backgroundImage='url('+d.src+')';el.style.backgroundSize=(d.cw*d.n*s)+'px '+figH+'px';
  parent.appendChild(el);
  var o={el:el,d:d,s:s,w:d.cw*s,
    frame:function(i){el.style.backgroundPosition=(-i*d.cw*s)+'px 0'},
    place:function(x,flip){el.style.transform='translate3d('+x+'px,0,0)'+(flip?' scaleX(-1)':'')},
    hide:function(){el.style.display='none'},show:function(){el.style.display='block'}};
  o.frame(0);return o;
}
function tableCut(name,parent,sp,left){
  var d=SP[name], s=sp.s, el=document.createElement('div'), w=(d.cw-d.tableLeft)*s;
  el.className='spr';el.style.width=w+'px';el.style.height=sp.el.style.height;
  el.style.backgroundImage='url('+d.tableSrc+')';el.style.backgroundSize=w+'px '+sp.el.style.height;
  el.style.transform='translate3d('+(left+d.tableLeft*s)+'px,0,0)';parent.appendChild(el);
  return {el:el,hide:function(){el.style.display='none'},show:function(){el.style.display='block'}};
}
/* plays frames[] once, or loops; the horizontal walk below is a separate task */
function seq(sp,frames,ms,o){o=o||{};var t=0,i=-1;
  return function(dt){t+=dt;var k=Math.floor(t/ms),idx=o.loop?k%frames.length:Math.min(k,frames.length-1);
    if(idx!==i){i=idx;sp.frame(frames[idx]);if(o.onFrame)o.onFrame(frames[idx])}
    if(!o.loop&&k>=frames.length){if(o.onDone)o.onDone();return true}}}
function walk(sp,x0,x1,dir,speed,done){var x=x0,t=0,i=-1,fr=[1,2,3,4,5,6,7];
  return function(dt){x+=dir*speed*dt/1000;t+=dt;
    var idx=fr[Math.floor(t/110)%fr.length];if(idx!==i){i=idx;sp.frame(idx)}
    sp.place(x,dir<0);
    if(dir>0?x>=x1:x<=x1){done();return true}}}
function wait(ms,fn){var t=0;return function(dt){t+=dt;if(t>=ms){fn();return true}}}

/* ---------- scenes ---------- */
function Scene(el,build){this.el=el;this.build=build;this.list=[];this.armed=false;this.started=false;this.visible=true}
Scene.prototype.run=function(k){var me=this,job=function(dt){return me.visible?k(dt):false};this.list.push(job);tasks.add(job);return job};
Scene.prototype.kill=function(k){tasks.delete(k)};
Scene.prototype.reset=function(){var me=this;this.list.forEach(function(k){tasks.delete(k)});this.list=[];this.started=false;
  if(this.el.clientHeight>0){this.el.innerHTML='<div class="ground"></div>';this.build(this)}};
Scene.prototype.go=function(){if(this.started||!this.onGo)return;this.started=true;this.onGo()};

var hero=new Scene($('#heroStage'),function(sc){
  var st=sc.el,W=st.clientWidth,H=st.clientHeight,speed=H*.6,
  ty=mk('type',st,H),wk=mk('walk',st,H),margin=Math.max(12,W*.05),
  left=W-ty.w-margin,tb=tableCut('type',st,ty,left),target=left+SP.type.cx*ty.s,end=target-SP.walk.cx*wk.s;
  ty.place(left);ty.hide();
  if(M.reduced){wk.hide();tb.hide();ty.show();ty.frame(8);return}
  wk.place(-wk.w);
  sc.onGo=function(){
    heroTyping=false;syncTypingSound();
    sc.run(walk(wk,-wk.w,end,1,speed,function(){
      wk.hide();tb.hide();ty.show();
      sc.run(seq(ty,[0,1,2,3,4,5,6],300,{
        onFrame:function(f){if(f===6){heroTyping=true;syncTypingSound()}},
        onDone:function(){sc.run(seq(ty,[6,8],420,{loop:true}))}
      }));
    }));
  };
  sc.go();
});

var pick=new Scene($('#pickupStage'),function(sc){
  var st=sc.el,W=st.clientWidth,H=st.clientHeight,p=mk('pickup',st,H);p.place(Math.max(0,(W-p.w)/2));
  if(M.reduced){p.frame(7);return}
  sc.onGo=function(){sc.run(seq(p,[0,1,2,3,4,5,6,7],170))};
});

var foot=new Scene($('#footStage'),function(sc){
  var st=sc.el,W=st.clientWidth,H=st.clientHeight,speed=H*.6,
  cs=mk('close',st,H),ws=mk('wave',st,H),wk=mk('walk',st,H),margin=Math.max(12,W*.05),
  left=W-cs.w-margin,tb=tableCut('close',st,cs,left),bodyX=left+SP.close.cx*cs.s;
  cs.place(left);tb.hide();ws.hide();wk.hide();
  var waveLeft=bodyX-SP.wave.cx*ws.s;ws.place(waveLeft);
  if(M.reduced){cs.hide();tb.show();ws.show();ws.frame(3);return}
  sc.onGo=function(){
    var typing=sc.run(seq(cs,[1,8],280,{loop:true}));
    sc.run(wait(2400,function(){
      sc.kill(typing);
      sc.run(seq(cs,[2,3,4,5,6,7],260,{onDone:function(){
        cs.hide();tb.show();ws.show();
        sc.run(seq(ws,[0,1,2,3,4,5,6,7,3,4,5,6,7],280,{onDone:function(){
          ws.hide();wk.place(bodyX+SP.walk.cx*wk.s,true);wk.show();
          sc.run(walk(wk,bodyX+SP.walk.cx*wk.s,0,-1,speed,function(){wk.hide()}));
        }}));
      }}));
    }));
  };
});

var scenes=[hero,pick,foot];
function inView(el,f){var r=el.getBoundingClientRect(),h=window.innerHeight,v=Math.min(r.bottom,h)-Math.max(r.top,0);return v>=Math.min(r.height*(f||.5),h*.5)}
function rebuild(){heroTyping=false;syncTypingSound();scenes.forEach(function(s){s.visible=inView(s.el,s===hero ? .1 : .5);s.reset();if(s!==hero&&s.visible&&!M.reduced)s.go()})}
if('IntersectionObserver' in window){
  var heroIo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target===hero.el){heroInView=e.intersectionRatio>=.1;hero.visible=heroInView;if(heroInView&&!M.reduced)hero.go();syncTypingSound()}})},{threshold:.1});
  heroIo.observe(hero.el);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var s=scenes.filter(function(x){return x.el===e.target})[0];
    if(s){s.visible=e.intersectionRatio>=.55;if(s.visible&&!M.reduced)s.go()}
  })},{threshold:.55});
  [pick,foot].forEach(function(s){io.observe(s.el)});
}else window.addEventListener('scroll',function(){
  scenes.forEach(function(s){s.visible=inView(s.el,s===hero ? .1 : .5);if(s.visible&&!M.reduced)s.go()});
  heroInView=hero.visible;syncTypingSound()
},{passive:true});
window.addEventListener('load',rebuild);
var rt,lastW=window.innerWidth;
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(window.innerWidth!==lastW){lastW=window.innerWidth;rebuild()}},250)});
window.addEventListener('load',function(){heroInView=inView(hero.el,.1);syncTypingSound()});

/* ---------- typewriter ---------- */
(function(){
  var out=$('#typed'),ph=["I build AI that learns how people learn.", "I am a human-centred technologist.", "How can we infer learner states from learner-AI interactions?", "How can we build AI that adapts to learners?", "How can we measure AI's long-term impact on learners?"];
  var p=0,c=0,mode='type',acc=0;
  tasks.add(function(dt){
    if(M.reduced){if(out.textContent!==ph[0])out.textContent=ph[0];return}
    acc+=dt;
    if(mode==='type'){var n=Math.floor(acc/48);if(n>0){acc-=n*48;c=Math.min(ph[p].length,c+n);out.textContent=ph[p].slice(0,c);if(c===ph[p].length){mode='hold';acc=0}}}
    else if(mode==='hold'){if(acc>2200){mode='del';acc=0}}
    else{var m=Math.floor(acc/22);if(m>0){acc-=m*22;c=Math.max(0,c-m);out.textContent=ph[p].slice(0,c);if(c===0){p=(p+1)%ph.length;mode='type';acc=0}}}
  });
  out.textContent='';
})();

/* ---------- controls ---------- */
var bgm=$('#bgm');
if(bgm)bgm.volume=.2;
function setPressed(b,on,onText,offText){b.setAttribute('aria-pressed',on);b.textContent=on?onText:offText}
$('#cReplay').onclick=function(){M.paused&&togglePause();rebuild();hero.go()};
function togglePause(){M.paused=!M.paused;setPressed($('#cPause'),M.paused,'Play','Pause');
  if(bgm){if(M.paused)MUSIC.pause();else if(M.sound)MUSIC.play().catch(function(e){console.error('Could not play the background music:',e)})}syncTypingSound()}
$('#cPause').onclick=togglePause;
$('#cSound').onclick=function(){M.sound=!M.sound;setPressed(this,M.sound,'Turn sound off','Turn sound on');
  if(M.sound){if(bgm&&!M.paused)MUSIC.play().catch(function(e){console.error('Could not play the background music:',e)})}else if(bgm)MUSIC.pause();syncTypingSound()};
function applyMotion(){root.classList.toggle('reduce',M.reduced);setPressed($('#cMotion'),M.reduced,'Motion reduced','Reduce motion')}
$('#cMotion').onclick=function(){M.reduced=!M.reduced;applyMotion();rebuild();if(!M.reduced)hero.go();syncTypingSound()};
applyMotion();

/* ---------- reveal on scroll ---------- */
if('IntersectionObserver' in window){var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.08});$$('.rv').forEach(function(e){rv.observe(e)})}
else $$('.rv').forEach(function(e){e.classList.add('in')});

/* ---------- projects, publications, timeline (built from js/data.js) ---------- */
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var KIND={research:'Research',technical:'Technical',impact:'Social impact'};
function chips(host,items,cb){var cur='all';
  function draw(){host.innerHTML='';items.forEach(function(it){var b=el('button','chip',esc(it[1]));b.type='button';b.setAttribute('aria-pressed',it[0]===cur);
    b.onclick=function(){cur=it[0];draw();cb(cur)};host.appendChild(b)})}
  draw();cb(cur)}
chips($('#projFilters'),[['all','All'],['research','Research'],['technical','Technical'],['impact','Social impact']],function(f){
  var host=$('#projCards');host.innerHTML='';
  PROJECTS.filter(function(p){return f==='all'||p.cat===f}).forEach(function(p){
    var c=el('article','card');
    c.innerHTML='<figure class="photo" data-label="Cover: '+esc(p.title)+'"><img src="assets/img/'+p.slug+'.jpg" alt="" onerror="this.remove()"></figure><div class="body"><span class="kind">'+KIND[p.cat]+' · '+esc(p.status)+'</span><h3><a href="project.html?p='+p.slug+'">'+esc(p.title)+'</a></h3><p>'+esc(p.summary)+'</p><div class="tags">'+p.themes.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div></div>';
    host.appendChild(c)})});
$('#projCards').addEventListener('click',function(e){
  var node=e.target.nodeType===1?e.target:e.target.parentElement;
  var link=node&&node.closest('a[href^="project.html?p="]');
  if(!link||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target)return;
  var filter=$('#projFilters .chip[aria-pressed="true"]');
  var projectUrl=new URL(link.href);
  projectUrl.searchParams.set('returnFilter',filter?filter.textContent.trim():'All');
  projectUrl.searchParams.set('returnX',String(window.scrollX));
  projectUrl.searchParams.set('returnY',String(window.scrollY));
  link.href=projectUrl.href;
});
window.addEventListener('load',function(){
  var returnParams=new URLSearchParams(location.search), returnY=returnParams.get('returnY');
  if(returnY===null)return;
  var projectsSection=$('#projects');
  if(projectsSection){
    projectsSection.style.transition='none';
    projectsSection.classList.add('in');
    projectsSection.getBoundingClientRect();
  }
  var target=$$('#projFilters .chip').filter(function(b){return b.textContent.trim()===returnParams.get('returnFilter')})[0];
  var active=$('#projFilters .chip[aria-pressed="true"]');
  if(target&&target!==active)target.click();
  var returnX=Number(returnParams.get('returnX')||0), returnTop=Number(returnY);
  if(Number.isFinite(returnX)&&Number.isFinite(returnTop)){
    requestAnimationFrame(function(){
      window.scrollTo({left:returnX,top:returnTop,behavior:'instant'});
      requestAnimationFrame(function(){if(projectsSection)projectsSection.style.removeProperty('transition')});
    });
  }
});
PUBS.forEach(function(p){var li=el('li');
  li.innerHTML='<span class="status">'+esc(p.status)+'</span><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.authors)+'</p><p>'+esc(p.venue)+(p.url?' · <a href="'+p.url+'">'+esc(p.linkLabel||'Link')+'</a>':'')+'</p></div>';
  $('#pubList').appendChild(li)});
var cats=Object.keys(TL_CATS).map(function(k){return [k,TL_CATS[k]]});
chips($('#tlFilters'),cats,function(f){var host=$('#tlList');host.innerHTML='';
  TIMELINE.filter(function(t){return f==='all'||t.cat===f}).sort(function(a,b){return a.start<b.start?1:-1}).forEach(function(t,i){
    var li=el('li'),id='tl'+f+i;
    li.innerHTML='<button type="button" aria-expanded="false" aria-controls="'+id+'"><span class="w">'+esc(t.when)+'</span><span><span class="t">'+esc(t.title)+'</span><br><span class="o">'+esc(t.org)+'</span></span><span class="plus" aria-hidden="true">+</span></button><p class="more" id="'+id+'" hidden>'+esc(t.detail)+'</p>';
    var b=$('button',li),m=$('.more',li);b.onclick=function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);m.hidden=o;$('.plus',b).textContent=o?'+':'\u2212'};
    host.appendChild(li)})});

/* heads-up for the author: lists placeholders still on the page (console only) */
setTimeout(function(){var m=document.body.innerText.match(/\[[A-Z][^\]]{2,}\]/g);if(m)console.info('Placeholders left on this page: '+m.length,m)},1500);
})();
