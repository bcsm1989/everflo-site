(function(){
  // ส่งเข้า Google Form "เปิดสถานีกับ EverFlo" (บัญชีบริษัท) เปิดในเครื่องจะไม่ส่งข้อมูลจริง
  var ENDPOINT='https://docs.google.com/forms/d/e/1FAIpQLSfizeqoAqo0UqOTs72b_OlxUaWN0PCSqW7v-rmX1M1jc8QGyA/formResponse',
    ENTRY={kind:'entry.57342899',name:'entry.385238368',phone:'entry.1068579621',place:'entry.1864224058',note:'entry.1585797627'};
  var LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var en=document.documentElement.lang.slice(0,2)==='en'?1:0;
  var MSG={kind:['เลือก 1 ข้อ','Choose one option.'],need:['กรอกช่องนี้ด้วย','Please fill in this field.'],
    phone:['เบอร์มือถือ 10 หลัก ขึ้นต้นด้วย 06 08 หรือ 09','Enter a 10-digit mobile number starting with 06, 08 or 09.'],
    sending:['กำลังส่ง…','Sending…'],
    fail:['ส่งไม่สำเร็จ ลองอีกครั้ง หรือโทร 082-595-1989','Could not send. Try again or call 082-595-1989.'],
    off:['ฟอร์มนี้ยังไม่เปิดรับ โทร 082-595-1989 หรือทัก LINE @780mrzxn ได้เลย','This form is not open yet. Please call 082-595-1989 or message LINE @780mrzxn.']};
  var form=document.getElementById('osForm'),send=document.getElementById('osSend'),err=document.getElementById('osErr'),label=send.textContent;
  function val(k){var e=form.elements[k];return (e.value||'').trim();}
  function tel(){return val('phone').replace(/[\s-]/g,'').replace(/^\+?66(?=[689])/,'0');}
  function check(k){
    var m='';
    if(k==='kind'){if(!val(k))m='kind';}
    else if(k!=='note'){if(!val(k))m='need';else if(k==='phone'&&!/^0[689]\d{8}$/.test(tel()))m='phone';}
    var f=form.querySelector('[data-k='+k+']'),e=f.querySelector('.err');
    f.classList.toggle('bad',!!m);e.textContent=m?MSG[m][en]:'';e.hidden=!m;
    f.querySelectorAll('input,textarea').forEach(function(i){if(m)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');});
    return !m;
  }
  function re(e){var f=e.target.closest('.fld');if(f&&f.classList.contains('bad'))check(f.dataset.k);}
  form.addEventListener('input',re);form.addEventListener('change',re);
  function fail(k){err.textContent=MSG[k][en];err.hidden=false;send.disabled=false;send.textContent=label;}
  function done(test){form.hidden=true;document.getElementById('osTel').textContent=tel();document.getElementById('osTest').hidden=!test;
    var d=document.getElementById('osDone');d.hidden=false;d.focus();d.scrollIntoView({block:'center'});}
  form.addEventListener('submit',function(e){e.preventDefault();err.hidden=true;
    var bad=['kind','name','phone','place','note'].filter(function(k){return !check(k);});
    if(bad.length){var b=form.querySelector('[data-k='+bad[0]+']');b.querySelector('input').focus({preventScroll:true});b.scrollIntoView({block:'center'});return;}
    if(val('website'))return;
    if(LOCAL){done(true);return;}
    if(!ENDPOINT){fail('off');return;}
    var body=new URLSearchParams();Object.keys(ENTRY).forEach(function(k){body.append(ENTRY[k],k==='phone'?tel():val(k));});
    send.disabled=true;send.textContent=MSG.sending[en];
    fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:body}).then(function(){done(false);}).catch(function(){fail('fail');});
  });
})();
