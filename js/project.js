(function(){
var slug=new URLSearchParams(location.search).get('p'), host=document.getElementById('proj');
var p=(window.PROJECTS||[]).filter(function(x){return x.slug===slug})[0];
var soundButton=document.getElementById('cSound'), bgm=document.getElementById('bgm');
var backLink=document.querySelector('.proj-back');
if(backLink){
  var returnParams=new URLSearchParams(location.search), backUrl=new URL('index.html',location.href);
  ['returnX','returnY','returnFilter'].forEach(function(key){
    if(returnParams.has(key))backUrl.searchParams.set(key,returnParams.get(key));
  });
  backUrl.hash='projects';
  backLink.href=backUrl.href;
}
if(bgm)bgm.volume=.2;
soundButton.onclick=function(){
  var on=soundButton.getAttribute('aria-pressed')!=='true';
  soundButton.setAttribute('aria-pressed',on);
  soundButton.textContent=on?'Turn sound off':'Turn sound on';
  if(on)MUSIC.play().catch(function(e){console.error('Could not play the background music:',e)});
  else MUSIC.pause();
};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
if(!p){host.innerHTML='<h1>Project not found</h1><p><a href="index.html#projects">Back to all projects</a></p>';return}
document.title=p.title+' | Victoria Soluchukwu Ofuasia';
var KIND={research:'Research',technical:'Technical',impact:'Social impact'};
function sec(h,body){return body?'<h2>'+h+'</h2>'+body:''}
function list(a){return a&&a.length?'<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':''}
host.innerHTML='<p class="kind">'+KIND[p.cat]+' · '+esc(p.status)+'</p><h1>'+esc(p.title)+'</h1><p class="lede">'+esc(p.summary)+'</p>'
+'<figure class="photo cover" data-label="Cover image"><img src="assets/img/'+p.slug+'.jpg" alt="" onerror="this.remove()"></figure>'
+sec('Motivation','<p>'+esc(p.motivation)+'</p>')+sec('Problem','<p>'+esc(p.problem)+'</p>')+sec('My contribution','<p>'+esc(p.contribution)+'</p>')
+sec('Method',list(p.method))+sec('Technical implementation','<div class="tags">'+p.tech.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div>')
+sec('Results and findings','<p>'+esc(p.results)+'</p>')+(p.limits?sec('Limitations','<p>'+esc(p.limits)+'</p>'):'')+(p.future?sec('Where this goes next','<p>'+esc(p.future)+'</p>'):'')
+sec('Connects to','<div class="tags">'+p.themes.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div>')
+(p.links.length?'<div class="links">'+p.links.map(function(l){return '<a class="btn solid" href="'+l.url+'">'+esc(l.label)+'</a>'}).join('')+'</div>':'');
})();
