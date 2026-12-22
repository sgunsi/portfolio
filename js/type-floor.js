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
