/* Shared behaviour for v2 case studies: TLDR toggle, section rail, reveal, count-up, zoom, note highlights */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.querySelector('.m6');if(!root)return;

  // Full / TLDR
  document.querySelectorAll('.tldr button').forEach(function(b){b.addEventListener('click',function(){var l=b.dataset.l;document.querySelectorAll('.tldr button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l===l)});root.classList.toggle('short',l==='tldr')})});

  // Section rail
  var rail=document.getElementById('rail'),top=document.getElementById('top');
  if(rail&&top){var links=[].slice.call(rail.querySelectorAll('a'));
    new IntersectionObserver(function(es){rail.classList.toggle('show',!es[0].isIntersecting)},{threshold:.05}).observe(top);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('.s6[id]').forEach(function(s){io.observe(s)});}

  // Reveal on scroll
  if(!reduce){var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.s6 .h2,.s6 .rv').forEach(function(el){el.classList.add('reveal');rv.observe(el)});}

  // Count-up numbers
  document.querySelectorAll('.nums [data-count]').forEach(function(el){if(reduce)return;var to=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now()+300;(function f(t){var k=Math.max(0,Math.min(1,(t-t0)/1400)),v=to*(1-Math.pow(1-k,4));el.textContent=v.toFixed(dec);if(k<1)requestAnimationFrame(f)})(performance.now())});

  // Note highlights (hover a note, highlight matching zone)
  function hl(k,on){document.querySelectorAll('.zone[data-k="'+k+'"],.notes li[data-k="'+k+'"]').forEach(function(x){x.classList.toggle('on',on)})}
  document.querySelectorAll('.notes li[data-k]').forEach(function(el){var k=el.dataset.k;el.addEventListener('mouseenter',function(){hl(k,true)});el.addEventListener('mouseleave',function(){hl(k,false)})});

  // Zoom lightbox for any .zoomable (uses data-zoom or the inner img)
  var zb=document.getElementById('zb');if(!zb)return;var zi=document.getElementById('zbImg'),zc=document.getElementById('zbCap'),last;
  function open(f){last=f;var im=f.querySelector('img');zi.src=f.dataset.zoom||im.src;zi.alt=im?im.alt:'';zc.textContent=f.dataset.cap||'';zb.hidden=false;zb.querySelector('.lb-x').focus({preventScroll:true})}
  function close(){zb.hidden=true;last&&last.focus({preventScroll:true})}
  document.querySelectorAll('.zoomable').forEach(function(f){f.setAttribute('tabindex','0');f.setAttribute('role','button');f.addEventListener('click',function(){open(f)});f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(f)}})});
  zb.addEventListener('click',function(e){if(e.target===zb||e.target.closest('.lb-x'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!zb.hidden)close()});
  // warm zoom images
  var urls=[].map.call(document.querySelectorAll('.zoomable[data-zoom]'),function(f){return f.dataset.zoom});
  setTimeout(function(){urls.forEach(function(u){var i=new Image();i.src=u})},2000);
})();

(function(){var q=document.querySelectorAll('.vt-quotes');if(matchMedia('(prefers-reduced-motion: reduce)').matches){q.forEach(function(x){x.classList.add('in')});return}var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.4});q.forEach(function(x){o.observe(x)})})();

/* tabbed showcase: auto-advances until the visitor picks a tab */
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.tabs6').forEach(function(t){var btns=[].slice.call(t.querySelectorAll('.tabs6-nav button')),panes=[].slice.call(t.querySelectorAll('.tabs6-pane')),cur=0,timer=0,dur=+(t.dataset.auto||6500),vis=false,stop=reduce;
t.style.setProperty('--t',dur+'ms');
btns.forEach(function(b){b.appendChild(document.createElement('i'))});
function go(n){cur=(n+panes.length)%panes.length;btns.forEach(function(b,i){b.setAttribute('aria-selected',i===cur);b.tabIndex=i===cur?0:-1});panes.forEach(function(p,i){p.classList.toggle('on',i===cur)});if(!stop&&vis){t.classList.remove('auto');void t.offsetWidth;t.classList.add('auto');clearTimeout(timer);timer=setTimeout(function(){go(cur+1)},dur)}}
btns.forEach(function(b,i){b.addEventListener('click',function(){stop=true;clearTimeout(timer);t.classList.remove('auto');go(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stop=true;clearTimeout(timer);t.classList.remove('auto');go(cur+(e.key==='ArrowRight'?1:-1));btns[cur].focus()}})});
t.addEventListener('mouseenter',function(){clearTimeout(timer);t.classList.remove('auto')});
t.addEventListener('mouseleave',function(){if(!stop&&vis)go(cur)});
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!stop)go(cur);else{clearTimeout(timer);t.classList.remove('auto')}},{threshold:.35}).observe(t);
go(0)})})();

/* fleet demo: scale to fit, loop the route */
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.fleet6').forEach(function(f){var inner=f.querySelector('.fleet6-in'),chip=f.querySelector('.fl-chip'),t=[],vis=false,running=false;
function fit(){inner.style.transform='scale('+(f.clientWidth/1284)+')'}fit();addEventListener('resize',fit);new ResizeObserver(fit).observe(f);
function set(c,txt){chip.className='fl-chip '+c;chip.textContent=txt}
function cycle(){running=true;t.forEach(clearTimeout);f.classList.remove('go');set('','Waiting 60s');
 t=[setTimeout(function(){set('en','En route');f.classList.add('go')},1400),
    setTimeout(function(){set('done','Completed')},5600),
    setTimeout(function(){if(vis)cycle();else running=false},8200)]}
if(reduce){f.classList.add('go');set('done','Completed');return}
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!running)cycle()},{threshold:.3}).observe(f)})})();

/* hero fleet7: slow loop */
(function(){var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.fleet7').forEach(function(f){var inner=f.querySelector('.fleet7-in'),chip=f.querySelector('.f7-chip'),t=[],vis=false,running=false;
function fit(){inner.style.transform='scale('+(f.clientWidth/945)+')'}fit();new ResizeObserver(fit).observe(f);
function set(c,x){chip.className='f7-chip '+c;chip.textContent=x}
function cycle(){running=true;t.forEach(clearTimeout);f.classList.remove('go');set('','Waiting 60s');
 t=[setTimeout(function(){set('en','En route');f.classList.add('go')},2500),setTimeout(function(){set('done','Completed')},9700),setTimeout(function(){if(vis)cycle();else running=false},13500)]}
if(reduce){f.classList.add('go');set('done','Completed');return}
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!running)cycle()},{threshold:.3}).observe(f)})})();

/* enlarge hero fleet demo (keeps animation) */
(function(){var h=document.getElementById('heroFleet'),zb=document.getElementById('zb');if(!h||!zb)return;var f=h.querySelector('.fleet7'),home=f.parentNode,card=zb.querySelector('.zb-card'),img=document.getElementById('zbImg'),cap=document.getElementById('zbCap'),on=false;
function open(){on=true;img.hidden=true;card.insertBefore(f,cap);cap.textContent='A robot heads from Station C to Station D while its delivery status updates.';zb.hidden=false;zb.querySelector('.lb-x').focus({preventScroll:true})}
h.addEventListener('click',open);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
new MutationObserver(function(){if(zb.hidden&&on){on=false;home.appendChild(f);img.hidden=false}}).observe(zb,{attributes:true,attributeFilter:['hidden']})})();
/* scale fixed-size layers to their box */
(function(){var els=[].slice.call(document.querySelectorAll('[data-fit]'));if(!els.length)return;function fit(){els.forEach(function(e){var w=e.parentNode.clientWidth;if(w)e.style.transform='scale('+(w/+e.getAttribute('data-fit'))+')'})}fit();if(window.ResizeObserver){var ro=new ResizeObserver(fit);els.forEach(function(e){ro.observe(e.parentNode)})}else window.addEventListener('resize',fit)})();
/* finals: one delivery told across the three crops */
(function(){var sec=document.getElementById('final');if(!sec)return;var chip=sec.querySelector('.l10-chip'),map=sec.querySelector('.l10-map'),bot=sec.querySelector('.l10-bot'),card=sec.querySelector('.l10-card'),loc=sec.querySelector('.l10-loc');if(!chip||!bot)return;var fig=bot.closest('.live10'),t=[],vis=false,run=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function bump(e){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function set(c,txt,l,lc){chip.className='l10-chip'+(c?' '+c:'');chip.textContent=txt;bump(chip);if(loc){loc.textContent=l;loc.className='l10-loc'+(lc?' '+lc:'');bump(loc)}}
function at(ms,f){t.push(setTimeout(f,ms))}
function cycle(){run=true;t.forEach(clearTimeout);t=[];fig.classList.remove('go');bot.classList.remove('out');card&&card.classList.remove('on');set('','Waiting 60s','Near Station C - Now');
if(still){set('en','En route','To Station D - 2 min','en');card&&card.classList.add('on');run=false;return}
at(1000,function(){chip.textContent='Waiting 59s'});at(2000,function(){chip.textContent='Waiting 58s'});
at(3000,function(){set('en','En route','To Station D - 2 min','en');card&&card.classList.add('on');fig.classList.add('go')});
at(12400,function(){set('done','Completed','At Station D - Now')});
at(16500,function(){bot.classList.add('out');card&&card.classList.remove('on')});
at(17500,function(){fig.classList.remove('go');void bot.offsetWidth});
at(18300,function(){if(vis)cycle();else run=false})}
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!run)cycle()},{threshold:.15}).observe(sec)})();
/* pantry: walk through the week tab */
(function(){var ph=document.getElementById('ptLive');if(!ph)return;var inn=ph.querySelector('.pt-live-in'),tap=ph.querySelector('.lv-tap'),days=[].slice.call(ph.querySelectorAll('.lv-days span')),sets=[].slice.call(ph.querySelectorAll('.lv-set')),date=ph.querySelector('.lv-date em'),t=[],vis=false,run=false;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function at(ms,f){t.push(setTimeout(f,ms))}
function pos(el){var r=el.getBoundingClientRect(),b=inn.getBoundingClientRect(),k=b.width/375;return[(r.left-b.left+r.width/2)/k,(r.top-b.top+r.height/2)/k]}
function moveTo(el){var p=pos(el);tap.style.left=p[0]+'px';tap.style.top=p[1]+'px'}
function hit(){tap.classList.remove('hit');void tap.offsetWidth;tap.classList.add('hit')}
function day(i,txt){days.forEach(function(d,k){d.classList.toggle('on',k===i)});sets.forEach(function(s,k){s.classList.toggle('on',k===i)});date.style.opacity=0;setTimeout(function(){date.textContent=txt;date.style.opacity=1},300)}
function cycle(){run=true;t.forEach(clearTimeout);t=[];ph.classList.remove('open');day(0,'Tomorrow, Oct 12');moveTo(days[3]);
at(1800,function(){tap.classList.add('show');moveTo(days[1])});
at(3000,function(){hit();day(1,'Tue, Oct 13')});
at(4600,function(){moveTo(sets[1].querySelectorAll('.lv-card')[2])});
at(5800,function(){hit();sets[1].querySelectorAll('.lv-card')[2].classList.add('press')});
at(6300,function(){sets[1].querySelectorAll('.lv-card')[2].classList.remove('press');tap.classList.remove('show');ph.classList.add('open')});
at(12500,function(){moveTo(ph.querySelector('.lv-detail .lv-top svg'));tap.classList.add('show')});
at(13600,function(){hit();ph.classList.remove('open')});
at(14800,function(){moveTo(days[0])});
at(15900,function(){hit();day(0,'Tomorrow, Oct 12');tap.classList.remove('show')});
at(18500,function(){if(vis)cycle();else run=false})}
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!run)cycle()},{threshold:.3}).observe(ph)})();
/* Avi talks: cycles lines, echoes the voice card you hover, hops on click */
(function(){var art=document.getElementById('aviArt');if(!art)return;var bub=art.querySelector('.avi-bub span'),box=art.querySelector('.avi-bub'),cards=[].slice.call(document.querySelectorAll('.avi-voice>div')),lines=["Hi! I'm Avi."].concat(cards.map(function(c){return c.getAttribute('data-say')})),i=0,held=false,timer;
function say(t){if(bub.textContent===t)return;box.classList.add('swap');setTimeout(function(){bub.textContent=t;box.classList.remove('swap')},350)}
function hop(){art.classList.remove('hop');void art.offsetWidth;art.classList.add('hop')}
function tick(){if(held)return;i=(i+1)%lines.length;say(lines[i]);cards.forEach(function(c,k){c.classList.toggle('on',k===i-1)})}
timer=setInterval(tick,3800);
cards.forEach(function(c){c.addEventListener('mouseenter',function(){held=true;cards.forEach(function(o){o.classList.remove('on')});say(c.getAttribute('data-say'));hop()});c.addEventListener('mouseleave',function(){held=false})});
art.querySelector('img').addEventListener('click',function(){hop();say("Hi! I'm Avi.")});
art.addEventListener('animationend',function(e){if(e.animationName==='aviHop')art.classList.remove('hop')})})();
/* pantry final reveal: fan out once the stage is well in view */
(function(){var w=document.querySelector('.fx-wrap');if(!w)return;if(!('IntersectionObserver' in window)){w.classList.add('go');return}var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){w.classList.add('go');o.disconnect()}})},{threshold:.35});o.observe(w)})();
/* samsung: scroll walkthroughs spotlight the part of the screen each note describes */
(function(){var ws=[].slice.call(document.querySelectorAll('.walk'));if(!ws.length)return;ws.forEach(function(w){var hl=w.querySelector('.walk-hl'),ns=[].slice.call(w.querySelectorAll('.walk-n'));function set(n){ns.forEach(function(x){x.classList.toggle('on',x===n)});var b=(n.getAttribute('data-box')||'0,0,0,0').split(',');hl.style.left=b[0]+'%';hl.style.top=b[1]+'%';hl.style.width=b[2]+'%';hl.style.height=b[3]+'%'}set(ns[0]);if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(e.target)})},{rootMargin:'-45% 0px -45% 0px'});ns.forEach(function(n){io.observe(n)})})})();
/* samsung: flow nodes light up as the study dot passes */
(function(){var st=document.getElementById('flStage');if(!st||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var svg=st.querySelector('svg'),ns=[].slice.call(st.querySelectorAll('.fl-n,.f8-n')),T=[0,1,2,5,8,8.9];function tick(){var t=(svg.getCurrentTime?svg.getCurrentTime():0)%9,a=0;T.forEach(function(x,i){if(t>=x-.15)a=i});ns.forEach(function(n,i){n.classList.toggle('on',i===a)});requestAnimationFrame(tick)}tick()})();
/* samsung: tuck the floating nav away while scrolling down so it never covers screens */
(function(){if(!document.getElementById('page-content'))return;var n=document.querySelector('#page-content .nav-wrap');if(!n)return;var y=scrollY;addEventListener('scroll',function(){var d=scrollY-y;if(Math.abs(d)<6)return;n.classList.toggle('nav-hide',d>0&&scrollY>200);y=scrollY},{passive:true})})();
/* samsung: self-playing portal tour */
(function(){var t=document.getElementById('tour');if(!t)return;var fs=[].slice.call(t.querySelectorAll('.tr-f')),cur=t.querySelector('.tr-cur'),ping=t.querySelector('.tr-ping'),cap=t.querySelector('.tr-cap'),chs=[].slice.call(t.querySelectorAll('.tr-chs button')),pb=t.querySelector('.tr-pause'),prog=t.querySelector('.tr-prog i'),i=0,timers=[],playing=false,paused=false,D=4200,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function clear(){timers.forEach(clearTimeout);timers=[]}
function show(n){i=(n+fs.length)%fs.length;var f=fs[i];fs.forEach(function(x){x.classList.toggle('on',x===f)});cap.innerHTML='<b>'+f.dataset.ch+'</b><span>'+f.dataset.cap+'</span>';chs.forEach(function(b){var g=+b.dataset.go,nx=chs[chs.indexOf(b)+1];b.classList.toggle('on',i>=g&&(!nx||i<+nx.dataset.go))});prog.style.transition='none';prog.style.width=(i/fs.length*100)+'%';
timers.push(setTimeout(function(){cur.style.left=f.dataset.x+'%';cur.style.top=f.dataset.y+'%';prog.style.transition='width '+(D/1000)+'s linear';prog.style.width=((i+1)/fs.length*100)+'%'},300));
timers.push(setTimeout(function(){ping.style.left=f.dataset.x+'%';ping.style.top=f.dataset.y+'%';ping.classList.remove('go');void ping.offsetWidth;ping.classList.add('go')},1700));
if(playing&&!paused)timers.push(setTimeout(function(){show(i+1)},D))}
function play(){playing=true;clear();show(i)}
chs.forEach(function(b){b.addEventListener('click',function(){clear();show(+b.dataset.go)})});
pb.addEventListener('click',function(){paused=!paused;pb.textContent=paused?'Play':'Pause';pb.setAttribute('aria-label',paused?'Play tour':'Pause tour');clear();show(i)});
if(still){paused=true;pb.textContent='Play';show(0);return}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!playing)play()})},{threshold:.4});io.observe(t)}else play()})();
/* v10: sensor demo + insights tooltips */
(function(){
  var d=document.getElementById('sensorDemo');
  if(d){var f=d.querySelectorAll('.dm-f'),bar=d.querySelector('.dm-spo'),cur=d.querySelector('.dm-cur'),run=false,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function end(){f.forEach(function(x){x.classList.remove('on');x.classList.add('done')});bar.classList.add('on')}
    function loop(){f.forEach(function(x){x.classList.remove('on','done')});bar.classList.remove('on');cur.classList.remove('on','go');
      var i=0;var t=setInterval(function(){if(i>0)f[i-1].classList.replace('on','done');if(i<f.length){f[i].classList.add('on');i++}else{clearInterval(t);
        cur.classList.add('on');setTimeout(function(){cur.classList.add('go');bar.classList.add('on')},400);setTimeout(function(){cur.classList.remove('on')},2400);setTimeout(loop,6000)}},650)}
    if(rm){end()}else{new IntersectionObserver(function(e,o){if(e[0].isIntersecting&&!run){run=true;loop();o.disconnect()}},{threshold:.4}).observe(d)}}
  var t=document.getElementById('tipDemo');
  if(t){var dots=t.querySelectorAll('.tip-dot'),li=t.querySelectorAll('.tip-list li'),box=t.querySelector('.tip-box'),auto=true,k=0;
    function set(n){dots.forEach(function(x,i){x.classList.toggle('on',i==n)});li.forEach(function(x,i){x.classList.toggle('on',i==n)});
      var dd=dots[n];box.textContent=li[n].querySelector('b').textContent;box.style.left=dd.style.left;box.style.top=dd.style.top;box.classList.add('on')}
    dots.forEach(function(x,i){x.addEventListener('click',function(e){e.stopPropagation();auto=false;set(i)});x.addEventListener('mouseenter',function(){auto=false;set(i)})});
    li.forEach(function(x,i){x.addEventListener('click',function(){auto=false;set(i)});x.addEventListener('mouseenter',function(){auto=false;set(i)})});
    set(0);setInterval(function(){if(auto){k=(k+1)%dots.length;set(k)}},3500)}
})();
(function(){var s=document.getElementById('crSteps'),g=document.getElementById('crStage');if(!s||!g)return;
var b=s.querySelectorAll('button'),im=g.querySelectorAll('img');
b.forEach(function(x){x.addEventListener('click',function(){var i=+x.dataset.i;b.forEach(function(y,j){y.classList.toggle('on',j==i)});im.forEach(function(y,j){y.classList.toggle('on',j==i)})})})})();
/* v11: sensor demo plays the hovered version */
(function(){var d=document.getElementById('sensorDemo2');if(!d)return;
var cs=d.querySelectorAll('.dm-c'),f=d.querySelectorAll('.dm-f'),bar=d.querySelector('.dm-spo'),cur=d.querySelector('.dm-cur'),T=[],mode=null,auto=true,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function clr(){T.forEach(clearTimeout);T=[]}
function at(ms,fn){T.push(setTimeout(fn,ms))}
function focus(n){cs.forEach(function(c,i){c.classList.toggle('dm-on',i==n);c.classList.toggle('dm-off',i!=n)})}
function v1(){clr();mode=0;focus(0);f.forEach(function(x){x.classList.remove('on','done')});
  f.forEach(function(x,i){at(i*600,function(){if(i)f[i-1].classList.replace('on','done');x.classList.add('on')})});
  at(f.length*600,function(){f[f.length-1].classList.replace('on','done')});
  if(auto)at(f.length*600+1600,v2)}
function v2(){clr();mode=1;focus(1);bar.classList.remove('on');cur.classList.remove('on','go');
  at(300,function(){cur.classList.add('on')});at(700,function(){cur.classList.add('go');bar.classList.add('on')});at(2700,function(){cur.classList.remove('on')});
  if(auto)at(4200,v1)}
function done(){f.forEach(function(x){x.classList.remove('on');x.classList.add('done')});bar.classList.add('on')}
cs.forEach(function(c,i){c.addEventListener('mouseenter',function(){auto=false;if(mode!==i)(i?v2:v1)()});c.addEventListener('click',function(){auto=false;(i?v2:v1)()})});
d.addEventListener('mouseleave',function(){auto=true;at(1500,function(){(mode?v1:v2)()})});
if(rm){done();return}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){v1();o.disconnect()}},{threshold:.4}).observe(d)})();
/* Reading-size floor: body copy outside of product mocks never renders below 16px. */
(function(){
  if(window.__typeFloor)return;window.__typeFloor=1;
  var SKIP='figure,svg,.tip-box,.tip-dot,.sm-br,.phm,.hx,.walk,.tr,#tour,.dm-panel,.tip-im,.pt-art,.pt-scan,.win,.win-bar,[class*=phone],[class*=mock],[class*=dlg],[class*=bubble],[class*=rp-],[class*=wf-],[class*=lv-],[class*=fr8-ui],.f8,.fl-list,nav,.rail,.next-card,.site-foot,footer,.g-tile,.ic-out,.zb';
  function run(){
    var els=document.querySelectorAll('p,li,dd,figcaption,td,span,div');
    for(var i=0;i<els.length;i++){var e=els[i],t='';
      for(var n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3)t+=n.textContent;
      if(t.trim().length<30||e.closest(SKIP))continue;
      var fs=parseFloat(getComputedStyle(e).fontSize);
      if(fs>=13.5&&fs<16)e.style.fontSize='16px';
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
