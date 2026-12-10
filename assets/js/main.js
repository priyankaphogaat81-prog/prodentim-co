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
  // Scroll progress bar (thin gold bar, like the reference) + header shadow
  var bar=document.createElement('div'); bar.className='progress-bar'; bar.setAttribute('aria-hidden','true');
  document.body.appendChild(bar);
  var header=document.querySelector('.site-header');
  var ticking=false;
  function onScroll(){
    var h=document.documentElement; var max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
    if(header) header.classList.toggle('scrolled', h.scrollTop>8);
    ticking=false;
  }
  window.addEventListener('scroll',function(){ if(!ticking){ requestAnimationFrame(onScroll); ticking=true; } },{passive:true});
  onScroll();
  // Scroll reveal
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Stagger reveals in each row by ~90ms, like the reference
  document.querySelectorAll('.grid3,.grid4,.pricing,.ref-grid').forEach(function(group){
    Array.prototype.forEach.call(group.children,function(child,i){ child.style.transitionDelay=(i*90)+'ms'; });
  });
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
  // Hero 3D pointer parallax + subtle card tilt (fine pointers only, reduced-motion respected)
  var fine=window.matchMedia('(pointer: fine)').matches;
  if(fine && !reduce){
    var heroVis=document.querySelector('.hero-visual');
    var heroImg=heroVis ? heroVis.querySelector('img') : null;
    if(heroVis && heroImg){
      heroVis.addEventListener('mousemove',function(e){
        var r=heroVis.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-0.5, y=(e.clientY-r.top)/r.height-0.5;
        heroImg.style.transform='translateY(-6px) perspective(1000px) rotateY('+(x*8)+'deg) rotateX('+(-y*6)+'deg)';
        heroVis.querySelectorAll('.orbit-chip').forEach(function(chip,i){
          var depth=(i%3+1)*4; chip.style.translate=(-x*depth)+'px '+(-y*depth)+'px';
        });
        var ring=heroVis.querySelector('.orbit-ring');
        if(ring){ ring.style.marginLeft=(x*10)+'px'; ring.style.marginTop=(y*8)+'px'; }
        heroVis.querySelectorAll('.bokeh').forEach(function(b,i){
          b.style.translate=(x*(6+i*3))+'px '+(y*(6+i*3))+'px';
        });
      });
      heroVis.addEventListener('mouseleave',function(){
        heroImg.style.transform='';
        heroVis.querySelectorAll('.orbit-chip,.bokeh').forEach(function(el){ el.style.translate=''; });
        var ring2=heroVis.querySelector('.orbit-ring'); if(ring2){ ring2.style.marginLeft=''; ring2.style.marginTop=''; }
      });
    }
    document.querySelectorAll('.card,.price-card,.ref-card,.blog-card').forEach(function(card){
      card.addEventListener('mousemove',function(e){
        var r=card.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-0.5, y=(e.clientY-r.top)/r.height-0.5;
        card.style.transform='translateY(-6px) perspective(900px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg)';
      });
      card.addEventListener('mouseleave',function(){ card.style.transform=''; });
    });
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
