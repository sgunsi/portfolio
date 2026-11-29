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
