// ProDentim — shared site behaviour. No purchase, tracking or redirect logic here.
(function(){
  var toggle=document.querySelector('.nav-toggle');
  var nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open?'true':'false');});}
  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.faq-item'); var was=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i){i.classList.remove('open');});
      if(!was) item.classList.add('open');
    });
  });
  // Scroll reveal
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('visible');});}
  else{var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.12});els.forEach(function(e){io.observe(e);});}
  // Bottom-left informational notification — informational only, no names/cities/purchases/ratings
  var messages=[
    'Compare the 2, 3 and 6-bottle packages.',
    'A 60-day money-back guarantee is available from the seller.',
    'Explore the available ProDentim packages.',
    'One tablet a day — chew slowly and let it dissolve.',
    'Each bottle contains 30 soft tablets for a 30-day supply.',
    'Free US shipping is available on 3 and 6-bottle packages.'
  ];
  var notify=document.getElementById('notify-card');
  if(notify){
    var msgEl=document.getElementById('notify-text');
    var closeBtn=document.getElementById('notify-close');
    var idx=0, timer=null, hideTimer=null, dismissed=false;
    function show(){
      if(dismissed||reduce) return;
      msgEl.textContent=messages[idx % messages.length]; idx++;
      notify.classList.add('show');
      hideTimer=setTimeout(function(){notify.classList.remove('show');},6000);
    }
    function schedule(){ timer=setTimeout(function(){show(); schedule();}, 18000 + Math.random()*8000); }
    if(closeBtn){closeBtn.addEventListener('click',function(){dismissed=true;notify.classList.remove('show');clearTimeout(hideTimer);clearTimeout(timer);});}
    setTimeout(function(){show(); schedule();},5000);
  }
  // Centre promotional modal — once per session, no countdown, no scarcity
  var overlay=document.getElementById('offer-modal');
  if(overlay){
    var shown=false;
    try{ shown=sessionStorage.getItem('prodentim-offer-shown')==='1'; }catch(e){}
    function openModal(){
      if(shown) return; shown=true;
      try{sessionStorage.setItem('prodentim-offer-shown','1');}catch(e){}
      overlay.classList.add('show'); document.body.style.overflow='hidden';
    }
    function closeModal(){ overlay.classList.remove('show'); document.body.style.overflow=''; }
    overlay.querySelectorAll('[data-close-modal]').forEach(function(el){el.addEventListener('click',closeModal);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape') closeModal();});
    if(!shown){ setTimeout(openModal, 6000 + Math.random()*2000); }
  }
})();
