(function(){
  'use strict';
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));

  const menu=$('.menu-toggle');
  const nav=$('#navigation');
  const langToggle=$('.lang-toggle');
  const langList=$('#languages');
  function closeNav(){
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  }
  function closeLanguage(){
    langList.hidden=true;
    langToggle.setAttribute('aria-expanded','false');
  }
  menu.addEventListener('click',()=>{
    closeLanguage();
    const open=menu.getAttribute('aria-expanded')!=='true';
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
  });
  langToggle.addEventListener('click',()=>{
    closeNav();
    const open=langList.hidden;
    langList.hidden=!open;
    langToggle.setAttribute('aria-expanded',String(open));
  });
  $$('.nav a,.brand').forEach(a=>a.addEventListener('click',closeNav));
  document.addEventListener('click',e=>{
    if(!e.target.closest('.language'))closeLanguage();
    if(!e.target.closest('.site-header'))closeNav();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(!langList.hidden){closeLanguage();langToggle.focus();}
      if(nav.classList.contains('open')){closeNav();menu.focus();}
    }
  });
  window.addEventListener('resize',()=>{
    if(window.innerWidth>1060)closeNav();
  });

  const slides=$$('.slide');
  const dots=$$('.slide-dots button');
  let slideIndex=0;
  function showSlide(index){
    slideIndex=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{
      slide.classList.toggle('active',i===slideIndex);
      slide.setAttribute('aria-hidden',String(i!==slideIndex));
      dots[i].setAttribute('aria-pressed',String(i===slideIndex));
    });
  }
  $('.previous').addEventListener('click',()=>showSlide(slideIndex-1));
  $('.next').addEventListener('click',()=>showSlide(slideIndex+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));
  $('.hero-controls').addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      showSlide(slideIndex+(e.key==='ArrowRight'?1:-1));
      if(e.target.closest('.slide-dots'))dots[slideIndex].focus();
    }
  });
  let touchStart=null;
  const media=$('.hero-media');
  media.addEventListener('touchstart',e=>{
    const p=e.touches[0];
    touchStart={x:p.clientX,y:p.clientY};
  },{passive:true});
  media.addEventListener('touchend',e=>{
    if(!touchStart)return;
    const p=e.changedTouches[0];
    const dx=p.clientX-touchStart.x;
    const dy=p.clientY-touchStart.y;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)showSlide(slideIndex+(dx<0?1:-1));
    touchStart=null;
  },{passive:true});

  const vehicles=$$('[data-vehicle]');
  const graphic=$('#vehicleGraphic');
  function selectVehicle(button){
    vehicles.forEach(b=>{
      const active=b===button;
      b.setAttribute('aria-pressed',String(active));
      $('#model-'+b.dataset.vehicle).classList.toggle('active',active);
    });
    graphic.setAttribute('aria-label',button.textContent+' · EverFlo');
    $('#vehicleNote').textContent=button.dataset.note;
  }
  vehicles.forEach((button,index)=>{
    button.addEventListener('click',()=>selectVehicle(button));
    button.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      let next=(index+(e.key==='ArrowRight'?1:-1)+vehicles.length)%vehicles.length;
      if(e.key==='Home')next=0;
      if(e.key==='End')next=vehicles.length-1;
      vehicles[next].focus();
      selectVehicle(vehicles[next]);
    });
  });

  const notifyLink=$('#notifyLink');
  if(notifyLink){
    // ลิงก์ oaMessage บนคอมไปหน้าแรกของ LINE จึงให้คอมใช้ QR
    const phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
    $('#notify').classList.add(phone?'phone':'desk');
    const base={href:notifyLink.href,msg:$('#notifyMe').textContent,reply:$('#notifyUs').textContent,i:'0'};
    const options=$$('.notify-options button');
    options.forEach(button=>button.addEventListener('click',()=>{
      const on=button.getAttribute('aria-pressed')!=='true';
      options.forEach(b=>b.setAttribute('aria-pressed',String(on&&b===button)));
      const v=on?button.dataset:base;
      notifyLink.href=v.href;
      $('#notifyMe').textContent=v.msg;
      $('#notifyUs').textContent=v.reply;
      $$('.notify-qr').forEach(q=>q.classList.toggle('active',q.dataset.i===v.i));
    }));
  }

  const mapDialog=$('#mapDialog');
  function openDialog(dialog){
    dialog.showModal();
    document.body.style.overflow='hidden';
  }
  $('#enlargeMap').addEventListener('click',()=>openDialog(mapDialog));
  $$('dialog').forEach(dialog=>{
    $('.dialog-close',dialog).addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{document.body.style.overflow=''});
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    });
  });

  if('IntersectionObserver' in window){
    const sectionLinks=$$('.nav a');
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        const link=sectionLinks.find(a=>a.hash==='#'+entry.target.id);
        if(link)link.classList.toggle('current',entry.isIntersecting);
      });
    },{rootMargin:'-20% 0px -55% 0px'});
    sectionLinks.forEach(link=>{
      const section=document.getElementById(link.hash.slice(1));
      if(section)observer.observe(section);
    });
  }
})();
