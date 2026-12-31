// Loader
(function(){var pct=document.getElementById('loadPct'),bar=document.getElementById('loadBar'),loader=document.getElementById('loader'),n=0;
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function done(){loader.classList.add('done');setTimeout(function(){loader.remove()},1000)}
if(reduced){pct.textContent=100;bar.style.width='100%';done();return}
var iv=setInterval(function(){n=Math.min(100,n+Math.ceil(Math.random()*9));pct.textContent=n;bar.style.width=n+'%';if(n>=100){clearInterval(iv);setTimeout(done,350)}},90);
document.getElementById('skipLoader').onclick=function(){clearInterval(iv);done()};
setTimeout(function(){if(document.body.contains(loader))done()},6000);})();
// Cursor exact
(function(){var c=document.getElementById('cursor'),r=document.getElementById('cursorRing');
addEventListener('pointermove',function(e){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
var hov=e.target.closest('a,button,.card');r.style.width=hov?'62px':'38px';r.style.height=hov?'62px':'38px'});})();
// Particles
(function(){var cv=document.getElementById('particles'),ctx=cv.getContext('2d'),W,H,pts=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener('resize',size);
for(var i=0;i<90;i++)pts.push({x:Math.random(),y:Math.random(),s:Math.random()*1.8+.4,v:Math.random()*.0006+.0002});
(function draw(){ctx.clearRect(0,0,W,H);pts.forEach(function(p){p.y-=p.v;if(p.y<0)p.y=1;
ctx.fillStyle=Math.random()>.5?'rgba(201,201,201,.55)':'rgba(163,22,53,.7)';
ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.s,0,7);ctx.fill()});requestAnimationFrame(draw)})();})();
// Reveal + section pose
(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
document.body.dataset.section=e.target.id;
window.dispatchEvent(new CustomEvent('pose',{detail:e.target.dataset.pose}))}})},{threshold:.45});
document.querySelectorAll('section[data-pose]').forEach(function(s){so.observe(s)});})();
// Accordion
document.querySelectorAll('.acc-item>button').forEach(function(b){b.onclick=function(){
var item=b.parentElement,was=item.classList.contains('open');
document.querySelectorAll('.acc-item').forEach(function(i){i.classList.remove('open')});
if(!was)item.classList.add('open')}});
// Filters
document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){
document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
document.querySelectorAll('.card').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f)})}});
// Menu, year, form
document.getElementById('menuBtn').onclick=function(){document.getElementById('nav').classList.toggle('open')};
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').onsubmit=function(e){e.preventDefault();var f=new FormData(e.target);
location.href='mailto:Katreddiharish@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+f.get('name'))+
'&body='+encodeURIComponent(f.get('msg')+'\n\n— '+f.get('name')+' ('+f.get('email')+')')};
