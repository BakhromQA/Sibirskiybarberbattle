(function(){
'use strict';
function $(id){return document.getElementById(id);}
function on(id,ev,fn){var el=$(id);if(el)el.addEventListener(ev,fn);}
function revealFallback(){document.querySelectorAll('.reveal,.tl-item').forEach(function(el){el.classList.add('visible');});}

function adminUnlock(){}
function submitVote(){}

try{
// МОДАЛ персональных данных
function openPdModal(){var m=$('pdModal');if(m){m.classList.add('open');document.body.style.overflow='hidden';}}
function closePdModal(){var m=$('pdModal');if(m){m.classList.remove('open');document.body.style.overflow='';}}
on('pdLink','click',function(e){e.preventDefault();e.stopPropagation();openPdModal();});
on('pdModalClose','click',closePdModal);
on('pdModalDone','click',closePdModal);
on('pdModal','click',function(e){if(e.target===this)closePdModal();});

// LOGO — прокрутка наверх
document.querySelectorAll('a.logo, a[href="#hero"]').forEach(function(el){
  el.addEventListener('click',function(e){
    e.preventDefault();
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// HEADER
var header=$('header');
if(header){
  window.addEventListener('scroll',function(){header.classList.toggle('scrolled',window.scrollY>20);});
}

// MOBILE MENU
var hamburger=$('hamburger');
var mobileMenu=$('mobileMenu');
if(hamburger&&mobileMenu){
  hamburger.addEventListener('click',function(){
    mobileMenu.classList.toggle('open');
    hamburger.textContent=mobileMenu.classList.contains('open')?'✕':'☰';
  });
  mobileMenu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){mobileMenu.classList.remove('open');hamburger.textContent='☰';});
  });
}

// ACCORDION
document.querySelectorAll('.accordion-header').forEach(function(btn){
  btn.addEventListener('click',function(){
    var item=btn.closest('.accordion-item');
    var body=item.querySelector('.accordion-body');
    var isOpen=item.classList.contains('active');
    document.querySelectorAll('.accordion-item').forEach(function(i){
      i.classList.remove('active');
      i.querySelector('.accordion-body').style.maxHeight=null;
    });
    if(!isOpen){item.classList.add('active');body.style.maxHeight=body.scrollHeight+'px';}
  });
});

// ВАЛИДАЦИЯ ПОЛЕЙ
var nameOnlyRe=/[^А-Яа-яЁёA-Za-z\s\-]/g;
['nameInput','cityInput'].forEach(function(id){
  var el=$(id);
  if(!el)return;
  el.addEventListener('input',function(){
    var pos=this.selectionStart;
    var cleaned=this.value.replace(nameOnlyRe,'');
    if(cleaned!==this.value){this.value=cleaned;try{this.setSelectionRange(pos-1,pos-1);}catch(e){}}
  });
  el.addEventListener('keydown',function(e){
    var allowed=['Backspace','Delete','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab','Home','End','Enter'];
    if(allowed.indexOf(e.key)>-1||e.ctrlKey||e.metaKey)return;
    if(/[^А-Яа-яЁёA-Za-z\s\-]/.test(e.key))e.preventDefault();
  });
});

var phoneEl=$('phoneInput');
if(phoneEl){
  phoneEl.addEventListener('input',function(){
    var v=this.value.replace(/[^0-9+]/g,'');
    v=v.replace(/(?!^)\+/g,'');
    if(this.value!==v)this.value=v;
  });
  phoneEl.addEventListener('keydown',function(e){
    var allowed=['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Home','End'];
    if(allowed.indexOf(e.key)>-1||e.ctrlKey||e.metaKey)return;
    if(!/^[0-9+]$/.test(e.key))e.preventDefault();
  });
}

var tgEl=$('telegramInput');
if(tgEl){
  function tgEnforce(el){
    var v=el.value;
    if(!v.startsWith('@'))v='@'+v.replace(/^@*/,'');
    v=v.replace(/\s/g,'').replace(/^@+/,'@');
    if(el.value!==v){var p=el.selectionStart;el.value=v;try{el.setSelectionRange(Math.max(1,p),Math.max(1,p));}catch(e){}}
  }
  tgEl.addEventListener('focus',function(){if(!this.value)this.value='@';});
  tgEl.addEventListener('input',function(){tgEnforce(this);});
  tgEl.addEventListener('keydown',function(e){
    if((e.key==='Backspace'||e.key==='Delete')&&this.value==='@'){e.preventDefault();}
    if(e.key==='Backspace'&&this.selectionStart<=1&&this.selectionEnd<=1){e.preventDefault();}
  });
  tgEl.addEventListener('blur',function(){
    tgEnforce(this);
    if(this.value.length<4){this.setCustomValidity('Введите ник: минимум 3 символа после @');}
    else{this.setCustomValidity('');}
  });
  tgEl.addEventListener('input',function(){
    if(this.value.length>=4){this.setCustomValidity('');}
  });
}

var checkboxInput=$('checkboxInput');
var customCheck=$('customCheck');
if(checkboxInput&&customCheck){
  function syncCheckbox(){customCheck.classList.toggle('checked',checkboxInput.checked);}
  checkboxInput.addEventListener('change',syncCheckbox);
  customCheck.addEventListener('click',function(e){e.preventDefault();checkboxInput.checked=!checkboxInput.checked;syncCheckbox();});
}

var formOverlay=$('formOverlay');
var selectNext={'expSelect':'nomSelect','nomSelect':'phone'};
['expSelect','nomSelect'].forEach(function(id){
  var sel=$(id);
  if(!sel)return;
  sel.addEventListener('change',function(){
    sel.classList.toggle('filled',sel.value!=='');
    if(sel.value!==''){
      sel.blur();
      var nextId=selectNext[id];
      var nextEl=nextId==='phone'
        ?document.querySelector('input[name="phone"]')
        :$(nextId);
      if(nextEl)setTimeout(function(){nextEl.focus();},120);
    }
  });
  sel.addEventListener('focus',function(){
    sel.classList.add('select-active');
    sel.parentElement.classList.add('select-active-wrap');
    if(formOverlay)formOverlay.classList.add('active');
  });
  sel.addEventListener('blur',function(){
    sel.classList.remove('select-active');
    sel.parentElement.classList.remove('select-active-wrap');
    if(formOverlay)formOverlay.classList.remove('active');
  });
});

// FORM SUBMIT — Google Apps Script (может быть недоступен без VPN в РФ)
var GOOGLE_SCRIPT_URL='https://script.google.com/macros/s/AKfycbxayE4YVJeZec41AhGduY6hfIlO4jhGQi9LXyubLmB24b76RCwaHzsRLiqFGxk09ZW9Mg/exec';
var _pendingFormData=null;
var SUBMIT_TIMEOUT_MS=15000;

function submitToGoogle(data){
  var ctrl=new AbortController();
  var timer=setTimeout(function(){ctrl.abort();},SUBMIT_TIMEOUT_MS);
  return fetch(GOOGLE_SCRIPT_URL,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data),
    signal:ctrl.signal
  }).then(function(res){
    clearTimeout(timer);
    if(!res.ok)throw new Error('HTTP '+res.status);
    return res.text();
  }).catch(function(err){
    clearTimeout(timer);
    throw err;
  });
}

var regForm=$('regForm');
if(regForm){
  regForm.addEventListener('submit',function(e){
    e.preventDefault();
    var form=e.target;
    _pendingFormData={
      name:form.name.value.trim(),
      city:form.city.value.trim(),
      experience:form.experience.value,
      nomination:form.nomination.value,
      phone:form.phone.value.trim(),
      telegram:form.telegram.value.trim(),
      agreement:form.querySelector('#checkboxInput').checked
    };
    var receiptCheck=$('receiptCheck');
    var payDoneBtn=$('payDoneBtn');
    var payModal=$('payModal');
    if(receiptCheck)receiptCheck.checked=false;
    if(payDoneBtn){payDoneBtn.disabled=true;payDoneBtn.style.opacity='0.4';}
    if(payModal){payModal.classList.add('open');document.body.style.overflow='hidden';}
  });
}

on('botReceiptLink','click',function(){
  var label=$('receiptLabel');
  var check=$('receiptCheck');
  setTimeout(function(){
    if(!check||!label)return;
    check.disabled=false;
    label.style.opacity='1';
    label.style.cursor='pointer';
    label.style.borderColor='rgba(212,175,55,.35)';
    label.style.background='rgba(212,175,55,.06)';
    check.style.cursor='pointer';
  },400);
});

on('receiptCheck','change',function(){
  var btn=$('payDoneBtn');
  if(!btn)return;
  btn.disabled=!this.checked;
  btn.style.opacity=this.checked?'1':'0.4';
});

on('payDoneBtn','click',function(){
  if(!_pendingFormData)return;
  var receiptCheck=$('receiptCheck');
  if(!receiptCheck||!receiptCheck.checked)return;
  var btn=this;
  btn.textContent='Отправляем заявку...';
  btn.disabled=true;
  var data=Object.assign({},_pendingFormData,{payment:'confirmed'});
  submitToGoogle(data).then(function(){
    _pendingFormData=null;
    var payModal=$('payModal');
    if(payModal){payModal.classList.remove('open');document.body.style.overflow='';}
    var successBox=$('successBox');
    if(successBox)successBox.style.display='block';
    if(regForm)regForm.style.display='none';
    btn.textContent='✓ Оплатил — закрыть';
    btn.disabled=false;
    btn.style.opacity='1';
  }).catch(function(err){
    console.error('Submit error:',err);
    var msg='Ошибка отправки. ';
    if(err&&err.name==='AbortError'){msg+='Превышено время ожидания.';}
    else{msg+='Проверьте интернет. Если не помогает — напишите в Telegram (иногда нужен VPN для Google).';}
    btn.textContent=msg;
    btn.disabled=false;
    btn.style.opacity='1';
  });
});

// SCROLL REVEAL
var revealEls=document.querySelectorAll('.reveal,.tl-item');
revealEls.forEach(function(el){el.classList.add('visible');});
if('IntersectionObserver' in window){
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry,i){
      if(entry.isIntersecting){
        setTimeout(function(){entry.target.classList.add('visible');},i*60);
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.05,rootMargin:'0px 0px -5% 0px'});
  revealEls.forEach(function(el){observer.observe(el);});
}

// VOTE
var ADMIN_HASH='305800b71062b49b350208327a02ec378199b4cf35e60eeb971611bef4928394';
var candidates=[
  {id:1,name:'Участник 1',city:'Новосибирск',icon:'✂'},
  {id:2,name:'Участник 2',city:'Новосибирск',icon:'⭐'},
  {id:3,name:'Участник 3',city:'Новосибирск',icon:'🔥'},
  {id:4,name:'Участник 4',city:'Новосибирск',icon:'⚡'}
];
var votes={};var selectedId=null;
try{var sv=localStorage.getItem('sbb_votes');if(sv)votes=JSON.parse(sv);}catch(e){}

function saveVotes(){try{localStorage.setItem('sbb_votes',JSON.stringify(votes));}catch(e){}}
function sha256Hex(str){
  return crypto.subtle.digest('SHA-256',new TextEncoder().encode(str)).then(function(buf){
    return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,'0');}).join('');
  });
}
adminUnlock=function(){
  var passEl=$('adminPass');
  var errEl=$('adminError');
  if(!passEl||!errEl)return;
  var pass=passEl.value;
  if(!window.crypto||!window.crypto.subtle){
    errEl.textContent='Браузер не поддерживает проверку кода';
    errEl.style.display='block';
    return;
  }
  sha256Hex(pass).then(function(hash){
    if(hash===ADMIN_HASH){errEl.style.display='none';localStorage.setItem('sbb_open','1');openVoting();}
    else{errEl.textContent='Неверный код';errEl.style.display='block';}
  });
};
function openVoting(){
  var voteClosed=$('voteClosed');
  if(voteClosed)voteClosed.style.display='none';
  var hasVoted=localStorage.getItem('sbb_voted');
  if(hasVoted){showAlreadyVoted(hasVoted);return;}
  var voteOpen=$('voteOpen');
  if(voteOpen)voteOpen.style.display='block';
  renderCandidates();
}
function renderCandidates(){
  var grid=$('candidateGrid');
  if(!grid)return;
  grid.innerHTML='';
  candidates.forEach(function(c){
    var div=document.createElement('div');div.id='card-'+c.id;
    div.onclick=function(){selectCandidate(c.id);};
    div.style.cssText='flex:0 0 calc(50% - .5rem);max-width:calc(50% - .5rem);padding:1.5rem 1rem;border-radius:12px;background:rgba(255,255,255,.05);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);text-align:center;cursor:pointer;transition:transform .2s,box-shadow .25s,background .25s;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);';
    div.innerHTML='<div style="font-size:2rem;margin-bottom:.75rem;">'+c.icon+'</div><div style="font-size:.85rem;font-weight:600;color:#fff;margin-bottom:.25rem;">'+c.name+'</div><div style="font-size:.7rem;opacity:.4;">'+c.city+'</div>';
    grid.appendChild(div);
  });
}
function selectCandidate(id){
  selectedId=id;
  candidates.forEach(function(c){
    var card=$('card-'+c.id);if(!card)return;
    if(c.id===id){card.style.background='rgba(212,175,55,.12)';card.style.transform='translateY(-3px)';card.style.boxShadow='inset 0 1px 0 rgba(255,255,255,.2),0 8px 28px rgba(212,175,55,.18)';}
    else{card.style.background='rgba(255,255,255,.05)';card.style.transform='none';card.style.boxShadow='inset 0 1px 0 rgba(255,255,255,.12)';}
  });
  var btn=$('voteBtn');
  if(btn){btn.style.opacity='1';btn.style.pointerEvents='auto';}
}
submitVote=function(){
  if(!selectedId)return;
  votes[selectedId]=(votes[selectedId]||0)+1;saveVotes();
  localStorage.setItem('sbb_voted',selectedId);
  var voteOpen=$('voteOpen');
  if(voteOpen)voteOpen.style.display='none';
  showAlreadyVoted(selectedId);
};
function showAlreadyVoted(nameOrId){
  var found=candidates.find(function(c){return String(c.id)===String(nameOrId);});
  var name=found?found.name:nameOrId;
  var voteAlready=$('voteAlready');
  if(!voteAlready)return;
  voteAlready.style.display='block';
  var votedForName=$('votedForName');
  if(votedForName)votedForName.textContent='Ты проголосовал за: '+name;
  if(!document.querySelector('.show-res-btn')){
    var btn=document.createElement('button');
    btn.className='show-res-btn';btn.textContent='Посмотреть результаты';
    btn.style.cssText='margin-top:1.25rem;background:none;border:none;color:var(--accent);font-size:.72rem;letter-spacing:.1em;padding:.45rem 1.1rem;border-radius:4px;cursor:pointer;font-family:inherit;display:block;margin-left:auto;margin-right:auto;';
    btn.onclick=toggleResults;voteAlready.appendChild(btn);
  }
}
function toggleResults(){
  var el=$('voteResults');
  if(!el)return;
  if(el.style.display==='none'||!el.style.display){renderResults();el.style.display='block';}
  else{el.style.display='none';}
}
function renderResults(){
  var bars=$('resultsBars');
  if(!bars)return;
  bars.innerHTML='';
  var total=candidates.reduce(function(s,c){return s+(votes[c.id]||0);},0);
  candidates.slice().sort(function(a,b){return(votes[b.id]||0)-(votes[a.id]||0);}).forEach(function(c,i){
    var v=votes[c.id]||0,pct=total>0?Math.round(v/total*100):0;
    var row=document.createElement('div');
    row.style.cssText='background:rgba(255,255,255,.05);border-radius:10px;padding:.85rem 1rem;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);';
    row.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem;"><span style="font-size:.8rem;font-weight:600;color:'+(i===0?'var(--accent)':'#fff')+';">'+(i===0?'🏆 ':'')+c.name+'</span><span style="font-size:.8rem;color:var(--accent);font-weight:700;">'+pct+'%<span style="font-size:.65rem;opacity:.5;font-weight:400;margin-left:.4rem;">('+v+')</span></span></div><div style="height:6px;background:rgba(255,255,255,.06);border-radius:99px;overflow:hidden;"><div style="height:100%;width:'+pct+'%;background:'+(i===0?'linear-gradient(90deg,#d4af37,#a8830a)':'rgba(212,175,55,.35)')+';border-radius:99px;transition:width .6s;"></div></div>';
    bars.appendChild(row);
  });
  if(!total)bars.innerHTML='<p style="text-align:center;opacity:.4;font-size:.8rem;">Голосов пока нет</p>';
}

(function initVote(){
  var isOpen=localStorage.getItem('sbb_open');
  var hasVoted=localStorage.getItem('sbb_voted');
  if(isOpen&&hasVoted){
    var voteClosed=$('voteClosed');
    if(voteClosed)voteClosed.style.display='none';
    showAlreadyVoted(hasVoted);
  }else if(isOpen){openVoting();}
})();

window.adminUnlock=adminUnlock;
window.submitVote=submitVote;

// RIPPLE EFFECT
document.querySelectorAll('.btn-primary,.btn-outline,.btn-submit,.nav-cta').forEach(function(btn){
  btn.addEventListener('click',function(e){
    var rect=btn.getBoundingClientRect();
    var x=e.clientX-rect.left,y=e.clientY-rect.top;
    var rip=document.createElement('span');
    rip.style.cssText='position:absolute;border-radius:50%;background:rgba(255,255,255,.35);transform:scale(0);animation:ripple .55s linear;left:'+(x-20)+'px;top:'+(y-20)+'px;width:40px;height:40px;pointer-events:none;';
    btn.appendChild(rip);
    setTimeout(function(){rip.remove();},600);
  });
});

function closePayModal(){
  var payModal=$('payModal');
  if(payModal){payModal.classList.remove('open');document.body.style.overflow='';}
}
on('payModalClose','click',closePayModal);
on('payModal','click',function(e){if(e.target===this)closePayModal();});

// COUNTDOWN
(function(){
  var target=new Date('2026-06-08T10:00:00+07:00').getTime();
  function pad(n){return String(n).padStart(2,'0');}
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){
      var cd=$('heroCountdown');
      if(cd)cd.innerHTML='<div style="color:var(--accent);font-size:1rem;font-weight:600;letter-spacing:.05em;">🔥 Событие началось!</div>';
      return;
    }
    var d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
    var el=function(id,v){var e=$(id);if(e)e.textContent=pad(v);};
    el('cdDays',d);el('cdHours',h);el('cdMins',m);el('cdSecs',s);
  }
  tick();setInterval(tick,1000);
})();

window.addEventListener('scroll',function(){
  var el=$('scrollProgress');
  if(!el)return;
  var pct=(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight))*100;
  el.style.width=Math.min(pct,100)+'%';
},{passive:true});

(function(){
  var navLinks=document.querySelectorAll('.nav-links a[href^="#"]');
  var sectionIds=[];
  navLinks.forEach(function(a){var h=a.getAttribute('href').slice(1);if(h)sectionIds.push(h);});
  if(!('IntersectionObserver' in window))return;
  var navObs=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var id=entry.target.id;
        navLinks.forEach(function(a){a.classList.toggle('nav-active',a.getAttribute('href')==='#'+id);});
      }
    });
  },{rootMargin:'-30% 0px -60% 0px'});
  sectionIds.forEach(function(id){var s=$(id);if(s)navObs.observe(s);});
})();

(function(){
  var grid=document.querySelector('.hero-grid');
  if(!grid||window.matchMedia('(hover:none)').matches)return;
  document.addEventListener('mousemove',function(e){
    var rx=(e.clientX/window.innerWidth-.5)*14;
    var ry=(e.clientY/window.innerHeight-.5)*14;
    grid.style.transform='translate('+rx+'px,'+ry+'px)';
  },{passive:true});
})();

}catch(e){console.error('Site init error:',e);revealFallback();}
setTimeout(function(){if(document.querySelectorAll('.reveal:not(.visible)').length>3)revealFallback();},3500);
})();
