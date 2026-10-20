/* ═══ MAIN — motion + interaction for the single-page portfolio ═══
   Content is fully visible without JS; GSAP/Lenis (CDN) layer the motion on top.
   Everything respects prefers-reduced-motion. */
(()=>{
'use strict';
const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
const G=window.gsap&&window.ScrollTrigger?window.gsap:null;
const ST=G?window.ScrollTrigger:null;
const motion=!!G&&!reduce;
const S=window.Sound||{supported:false,on:false,set(){},toggle(){},click(){},open(){},close(){},chime(){},scroll(){},pref(){},onChange(){}};
const L=window.I18N||{lang:'en',t:k=>k,num:String,ordinal:(n,s)=>n+(s||''),locale:()=>'en-US'};
const bn=()=>L.lang==='bn';
if(G)G.registerPlugin(ST);
if(motion)root.classList.add('anim');

/* ═══ SMOOTH SCROLL ═══ */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  if(G){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0);}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf);};requestAnimationFrame(raf);}
}
let locks=0; // overlays + menu stop the page from scrolling underneath
function lockScroll(on){
  locks=Math.max(0,locks+(on?1:-1));
  if(lenis)locks?lenis.stop():lenis.start();
  else root.style.overflow=locks?'hidden':'';
}
function scrollToEl(target,offset=-10){
  const top=target.id==='top';
  if(lenis)lenis.scrollTo(top?0:target,{offset:top?0:offset,duration:1.4});
  else window.scrollTo({top:top?0:target.getBoundingClientRect().top+scrollY+offset,behavior:reduce?'auto':'smooth'});
}

/* ═══ MOBILE MENU ═══ */
const burger=$('#burger'),menu=$('#menu');
const menuOpen=()=>document.body.classList.contains('menu-open');
function setMenu(open){
  if(open===menuOpen())return;
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.setAttribute('aria-hidden',!open);
  lockScroll(open);
  if(open&&motion)G.fromTo('.m-links a, .m-foot',{y:40,opacity:0},{y:0,opacity:1,stagger:.05,duration:.7,ease:'power3.out',delay:.15});
}
burger.addEventListener('click',()=>setMenu(!menuOpen()));

/* in-page links → smooth scroll; works for links inside the focus view too (delegated) */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;
  e.preventDefault();
  const go=()=>{scrollToEl(t);history.replaceState(null,'',id==='#top'?location.pathname:id);};
  if(menuOpen()){setMenu(false);go();}
  else if(!fx.hidden){closeFx();setTimeout(go,650);}
  else go();
});

/* ═══ NAV — hide on scroll down, active section, scroll sound ═══ */
const nav=$('#nav'),progress=$('#progress');
let lastY=scrollY,lastT=performance.now();
function onScroll(){
  const y=scrollY,now=performance.now();
  S.scroll(Math.abs(y-lastY)/Math.max(1,now-lastT));
  nav.classList.toggle('is-scrolled',y>40);
  nav.classList.toggle('is-hidden',y>lastY&&y>innerHeight*.6&&!menuOpen());
  lastY=y;lastT=now;
  const max=root.scrollHeight-innerHeight;
  progress.style.transform=`scaleX(${max>0?y/max:0})`;
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
// active link = section under the viewport's middle line (an IntersectionObserver goes stale around the pinned section)
const navLinks=$$('.nav-links a'),sections=$$('main section[id]');
let activeId='',navRaf=0;
function updateActive(){
  navRaf=0;
  const mid=innerHeight*.45;
  const cur=sections.find(s=>{const r=s.getBoundingClientRect();return r.top<=mid&&r.bottom>mid;});
  const id=cur?cur.id:'';
  if(id===activeId)return;
  if(activeId&&id)S.chime();
  activeId=id;
  navLinks.forEach(l=>l.classList.toggle('is-active',l.getAttribute('href')==='#'+id));
}
window.addEventListener('scroll',()=>{if(!navRaf)navRaf=requestAnimationFrame(updateActive);},{passive:true});
updateActive();

/* ═══ CURSOR ═══ */
if(fine&&!reduce){
  root.classList.add('has-cursor');
  const cur=$('#cursor'),dot=$('.c-dot'),ring=$('.c-ring'),label=$('.c-label');
  let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
  window.addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px)`;cur.classList.remove('is-out');},{passive:true});
  document.addEventListener('pointerleave',()=>cur.classList.add('is-out'));
  (function loop(){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop);})();
  let hint='',overT=null;
  const paint=()=>{
    if(hint){cur.className='is-label';label.textContent=L.t('cur')[hint]||hint;return;}
    const t=overT;
    if(!t){cur.className='';return;}
    if(t.matches('input,textarea,label')){cur.className='is-text';return;}
    const l=t.dataset.cursor||'';
    cur.className=l?'is-label':'is-hover';
    label.textContent=l;
  };
  document.addEventListener('pointerover',e=>{overT=e.target.closest('[data-cursor],a,button,.el,input,textarea,label');paint();});
  // the hero canvas asks for a "Spin" label while the pointer is over the molecule
  window.addEventListener('cursorhint',e=>{hint=e.detail||'';paint();});
}

/* ═══ MAGNETIC + TILT + SPOTLIGHT ═══ */
if(fine&&!reduce){
  $$('.magnetic').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`;});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
  // tilt goes through GSAP so it never fights the reveal tween on the same element
  if(G)$$('.tilt').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;G.to(el,{rotateX:(.5-py)*7,rotateY:(px-.5)*9,transformPerspective:900,duration:.4,ease:'power2.out',overwrite:'auto'});});
    el.addEventListener('pointerleave',()=>G.to(el,{rotateX:0,rotateY:0,duration:.8,ease:'elastic.out(1,.6)',overwrite:'auto'}));
  });
}
document.addEventListener('pointermove',e=>{
  const el=e.target.closest&&e.target.closest('.spot');if(!el)return;
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
},{passive:true});

/* ═══ HERO ROLE — scramble between roles ═══ */
const roleEl=$('#role');
let roles=L.t('roles');
roleEl.textContent=roles[0];
const glyphs='!#$%*+-=?/[]{}01';
function scrambleTo(el,text){
  const from=el.textContent,len=Math.max(from.length,text.length),q=[];
  for(let i=0;i<len;i++){const s=Math.random()*18|0;q.push({f:from[i]||'',t:text[i]||'',s,e:s+(Math.random()*18|0),ch:''});}
  let fr=0;cancelAnimationFrame(el._raf);
  (function tick(){
    let out='',done=0;
    for(const c of q){
      if(fr>=c.e){done++;out+=c.t;}
      else if(fr>=c.s){if(!c.ch||Math.random()<.3)c.ch=glyphs[Math.random()*glyphs.length|0];out+=`<span class="scr">${c.ch}</span>`;}
      else out+=c.f;
    }
    el.innerHTML=out;
    if(done<q.length){fr++;el._raf=requestAnimationFrame(tick);}
  })();
}
let roleI=0;
// Bangla letters carry combining marks, so they cross-fade instead of scrambling
setInterval(()=>{roleI=(roleI+1)%roles.length;(reduce||bn())?(roleEl.textContent=roles[roleI]):scrambleTo(roleEl,roles[roleI]);},2800);

/* ═══ LIVE CLOCKS (Dhaka) — class-based so copies inside the focus view tick too ═══ */
const clockFmt=()=>new Intl.DateTimeFormat(L.locale(),{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
let fmt=clockFmt();
const tickClock=()=>{const s=fmt.format(new Date());$$('.js-clock').forEach(c=>c.textContent=s);};
tickClock();setInterval(tickClock,1000);

/* ═══ THEME — dark (default) / light, remembered ═══ */
const themeBtn=$('#theme');
function setTheme(light,persist=true){
  root.dataset.theme=light?'light':'dark';
  themeBtn.setAttribute('aria-pressed',light);
  themeBtn.setAttribute('aria-label',L.t(light?'toDark':'toLight'));
  $('meta[name="theme-color"]').setAttribute('content',light?'#F4F6F5':'#0B0F14');
  if(persist)try{localStorage.setItem('uk-theme',light?'light':'dark');}catch(e){}
  document.dispatchEvent(new CustomEvent('themechange',{detail:light?'light':'dark'}));
}
setTheme(root.dataset.theme==='light',false);
themeBtn.addEventListener('click',()=>{
  const light=root.dataset.theme!=='light';
  root.classList.add('theme-anim');setTimeout(()=>root.classList.remove('theme-anim'),700);
  setTheme(light);say(L.t(light?'lightOn':'darkOn'));
});

/* ═══ EXPERIENCE FILTER ═══
   Dims non-matching roles instead of removing them: the page height never changes,
   so the pinned Projects section below can't be thrown off (it was, when roles collapsed). */
const tlItems=$$('.tl-item');
$$('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  const f=btn.dataset.filter;
  $$('[data-filter]').forEach(b=>{const on=b===btn;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on);});
  tlItems.forEach(it=>it.classList.toggle('is-dim',f!=='all'&&it.dataset.cat!==f));
  // glide to the first match if it isn't comfortably in view
  const first=f==='all'?null:tlItems.find(it=>it.dataset.cat===f);
  if(first){const r=first.getBoundingClientRect();if(r.top<90||r.top>innerHeight*.65)scrollToEl(first,-160);}
}));

/* ═══ SKILLS — periodic table filter + tap-to-flip ═══ */
const els=$$('.el');
$$('[data-group]').forEach(btn=>btn.addEventListener('click',()=>{
  const g=btn.dataset.group;
  $$('[data-group]').forEach(b=>{const on=b===btn;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on);});
  els.forEach(el=>el.classList.toggle('is-dim',g!=='all'&&el.dataset.g!==g));
}));
els.forEach(el=>{
  el.addEventListener('click',()=>{if(!fine)el.classList.toggle('is-flipped');});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.classList.toggle('is-flipped');}});
});

/* ═══ OVERLAY HELPERS (lightbox, video) ═══ */
const focusStack=[];
function openOverlay(el){focusStack.push(document.activeElement);el.hidden=false;requestAnimationFrame(()=>el.classList.add('is-open'));lockScroll(true);el.querySelector('.ov-x').focus({preventScroll:true});S.open();}
function closeOverlay(el,after){
  if(el.hidden)return;
  el.classList.remove('is-open');lockScroll(false);S.close();
  setTimeout(()=>{el.hidden=true;after&&after();},300);
  const f=focusStack.pop();f&&f.focus&&f.focus({preventScroll:true});
}

/* ═══ GALLERY — drag to scroll, arrows, lightbox ═══ */
const gal=$('#gal'),gItems=$$('.g-item');
let drag=null,dragged=false;
gal.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,l:gal.scrollLeft};dragged=false;});
window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){dragged=true;gal.classList.add('is-drag');}gal.scrollLeft=drag.l-dx;});
window.addEventListener('pointerup',()=>{drag=null;gal.classList.remove('is-drag');});
// arrows tween scrollLeft themselves — native smooth scrollBy proved unreliable here
$$('.gal-btn').forEach(b=>b.addEventListener('click',()=>{
  const w=gItems[0].getBoundingClientRect().width+16;
  const to=Math.max(0,Math.min(gal.scrollWidth-gal.clientWidth,gal.scrollLeft+w*2*b.dataset.dir));
  if(motion)G.to(gal,{scrollLeft:to,duration:.7,ease:'power3.out',overwrite:true});else gal.scrollLeft=to;
}));

const lb=$('#lb'),lbImg=$('#lb-img'),lbCap=$('#lb-cap');
let lbI=0;
function showLb(i){lbI=(i+gItems.length)%gItems.length;const im=gItems[lbI].querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lbCap.textContent=gItems[lbI].querySelector('figcaption').textContent;}
gItems.forEach((it,i)=>{
  it.tabIndex=0;it.setAttribute('role','button');it.setAttribute('aria-label','Enlarge photo: '+it.querySelector('figcaption').textContent);
  it.addEventListener('click',()=>{if(dragged){dragged=false;return;}showLb(i);openOverlay(lb);});
  it.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLb(i);openOverlay(lb);}});
});
$('#lb-x').addEventListener('click',()=>closeOverlay(lb));
$('#lb-prev').addEventListener('click',()=>showLb(lbI-1));
$('#lb-next').addEventListener('click',()=>showLb(lbI+1));
lb.addEventListener('click',e=>{if(e.target===lb)closeOverlay(lb);});

/* ═══ VIDEO MODAL (delegated, so demo links inside the focus view work too) ═══ */
const vm=$('#vm'),vmFrame=$('#vm-frame');
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-video]');if(!a)return;
  e.preventDefault();e.stopPropagation();
  vmFrame.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0" title="Project demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  openOverlay(vm);
},true);
const closeVm=()=>closeOverlay(vm,()=>{vmFrame.innerHTML='';});
$('#vm-x').addEventListener('click',closeVm);
vm.addEventListener('click',e=>{if(e.target===vm)closeVm();});

/* ═══ FOCUS VIEW — any [data-expand] card opens full-screen; ✕ / Esc / backdrop closes ═══ */
const fx=$('#fx'),fxPanel=$('.fx-panel'),fxBody=$('#fx-body'),fxTitle=$('#fx-title');
let fxSrc=null;
function cleanClone(el){
  const c=el.cloneNode(true);
  [c,...c.querySelectorAll('*')].forEach(n=>{
    if(n.id)n.removeAttribute('id');
    if(n.style)['transform','opacity','translate','rotate','scale','visibility'].forEach(p=>n.style.removeProperty(p));
  });
  c.classList.remove('reveal','tilt','spot','is-lit','is-dim');
  c.removeAttribute('data-expand');c.removeAttribute('data-cursor');
  // the card's own count-up may not have run yet — the copy always shows the real number
  c.querySelectorAll('[data-count]').forEach(n=>{n.textContent=L.ordinal(+n.dataset.count,n.dataset.suffix);});
  c.querySelectorAll('.fx-open').forEach(b=>b.remove());
  // a video project shows its demo right in the panel
  const v=c.querySelector('a.p-media[data-video]');
  if(v){const box=document.createElement('div');box.className='fx-video';box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.video}?rel=0" title="Project demo video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;v.replaceWith(box);}
  c.classList.add('fx-clone');
  return c;
}
function openFx(el){
  if(!fx.hidden)return;
  fxSrc=el;focusStack.push(document.activeElement);
  fxBody.replaceChildren(cleanClone(el));
  fxTitle.textContent=el.dataset.title||(el.querySelector('h3,.p-title,.award-title')||{}).textContent||'Details';
  fx.hidden=false;lockScroll(true);S.open();
  fxPanel.scrollTop=0;
  if(motion){
    const r=el.getBoundingClientRect(),p=fxPanel.getBoundingClientRect();
    G.fromTo('.fx-backdrop',{opacity:0},{opacity:1,duration:.5});
    G.fromTo(fxPanel,{x:r.left-p.left,y:r.top-p.top,scaleX:r.width/p.width,scaleY:r.height/p.height,transformOrigin:'0 0',opacity:.5},
      {x:0,y:0,scaleX:1,scaleY:1,opacity:1,duration:.75,ease:'expo.inOut'});
    G.fromTo(fxBody,{opacity:0},{opacity:1,duration:.35,delay:.45});
    G.from(fxBody.querySelectorAll('.fx-clone > *, .fx-clone .p-body > *, .fx-clone .tl-card > *, .fx-clone .award-body > *'),{y:22,opacity:0,stagger:.04,duration:.6,ease:'power3.out',delay:.5});
    fxBody.querySelectorAll('[data-count]').forEach(n=>{
      const to=+n.dataset.count,suf=n.dataset.suffix||'',o={v:0};
      G.to(o,{v:to,duration:1.4,delay:.5,ease:'power3.out',onUpdate:()=>n.textContent=L.num(Math.round(o.v)),onComplete:()=>n.textContent=L.ordinal(to,suf)});
    });
  }
  $('.fx-x').focus({preventScroll:true});
}
function closeFx(){
  if(fx.hidden||fx._closing)return;
  fx._closing=true;S.close();
  let finished=false;
  const done=()=>{
    if(finished)return;finished=true;
    fx.hidden=true;fx._closing=false;fxBody.replaceChildren();
    if(G){const els=[fxPanel,fxBody,$('.fx-backdrop')];G.killTweensOf(els);G.set(els,{clearProps:'all'});}
    lockScroll(false);
    const f=focusStack.pop();f&&f.focus&&f.focus({preventScroll:true});
  };
  if(!motion)return done();
  setTimeout(done,1200); // never leave the panel stuck if animation frames are throttled
  const r=fxSrc.getBoundingClientRect(),p=fxPanel.getBoundingClientRect();
  G.to(fxBody,{opacity:0,duration:.2});
  G.to('.fx-backdrop',{opacity:0,duration:.5,delay:.15});
  if(r.bottom>0&&r.top<innerHeight&&r.width>0)
    G.to(fxPanel,{x:r.left-p.left,y:r.top-p.top,scaleX:r.width/p.width,scaleY:r.height/p.height,transformOrigin:'0 0',opacity:.4,duration:.6,ease:'expo.inOut',onComplete:done});
  else G.to(fxPanel,{scale:.92,opacity:0,duration:.4,ease:'power2.in',onComplete:done});
}
$$('[data-expand]').forEach(el=>{
  const host=el.matches('.tl-item')?el.querySelector('.tl-card'):el;
  const name=el.dataset.title||(el.querySelector('h3,.p-title,.award-title')||{}).textContent||'details';
  const b=document.createElement('button');
  b.type='button';b.className='fx-open';b.setAttribute('aria-label','Open details: '+name.trim());
  b.innerHTML='<svg width="14" height="14" aria-hidden="true"><use href="#i-expand"/></svg>';
  host.appendChild(b);
  if(!el.dataset.cursor)el.dataset.cursor='Open';
  el.addEventListener('click',e=>{
    if(e.target.closest('a,input,textarea,[data-video]')||(e.target.closest('button')&&!e.target.closest('.fx-open')))return;
    openFx(el);
  });
});
$('.fx-x').addEventListener('click',closeFx);
$('.fx-backdrop').addEventListener('click',closeFx);
fx.addEventListener('click',e=>{if(e.target===fx)closeFx();});

/* Esc closes the top-most layer */
document.addEventListener('keydown',e=>{
  if(!lb.hidden){if(e.key==='ArrowLeft')showLb(lbI-1);if(e.key==='ArrowRight')showLb(lbI+1);}
  if(e.key!=='Escape')return;
  if(!vm.hidden)closeVm();
  else if(!lb.hidden)closeOverlay(lb);
  else if(!fx.hidden)closeFx();
  else if(menuOpen())setMenu(false);
});

/* ═══ SOUND — nav toggle + click sounds ═══ */
const snd=$('#snd');
function syncSnd(on){
  snd.classList.toggle('is-on',on);snd.setAttribute('aria-pressed',on);
  snd.setAttribute('aria-label',on?'Turn sound off':'Turn sound on');
  snd.querySelector('.snd-bars').classList.toggle('on',on);
}
if(!S.supported){snd.hidden=true;const b=$('[data-enter="sound"]');if(b)b.hidden=true;}
else{
  S.onChange(syncSnd);
  snd.addEventListener('click',()=>{S.toggle();say(L.t(S.on?'sndOn':'sndOff'));});
}
document.addEventListener('click',e=>{
  if(e.target.closest('#snd,[data-enter]'))return;
  if(e.target.closest('a,button,[data-expand],.el,.g-item'))S.click();
},true);

/* ═══ COPY EMAIL + TOAST ═══ */
const toast=$('#toast');let toastT;
function say(msg){toast.textContent=msg;toast.classList.add('is-on');clearTimeout(toastT);toastT=setTimeout(()=>toast.classList.remove('is-on'),2400);}
$('#copy-mail').addEventListener('click',e=>{
  const mail=e.currentTarget.dataset.email;
  (navigator.clipboard?navigator.clipboard.writeText(mail):Promise.reject()).then(()=>say(L.t('copied'))).catch(()=>say(mail));
});

/* ═══ CONTACT FORM — Formspree (sends to mdushakhan007@gmail.com) ═══ */
const cf=$('#cf');
cf.addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=$('#cf-sub'),note=$('#cf-note');
  const name=cf.name.value.trim(),email=cf.email.value.trim(),msg=cf.message.value.trim();
  if(!name||!email||!msg){note.textContent=L.t('need');note.style.color='var(--sr)';return;}
  btn.textContent=L.t('sending');btn.disabled=true;note.textContent='';
  try{
    const res=await fetch(cf.action,{method:'POST',body:new FormData(cf),headers:{Accept:'application/json'}});
    if(!res.ok)throw new Error();
    btn.textContent=L.t('sent');note.textContent=L.t('ok');note.style.color='var(--cu)';cf.reset();
  }catch{
    btn.textContent=L.t('send');btn.disabled=false;note.textContent=L.t('err');note.style.color='var(--sr)';
  }
  setTimeout(()=>{btn.textContent=L.t('send');btn.disabled=false;},5000);
});

/* ═══ SCROLL-DRIVEN MOTION (GSAP) ═══ */
function splitChars(h){
  const text=h.textContent;h.setAttribute('aria-label',text);
  // Bangla splits by word: its letters carry combining marks that must stay together
  const parts=bn()?text.split(/(\s+)/).filter(Boolean):[...text];
  h.innerHTML=`<span class="ln" aria-hidden="true">${parts.map(c=>/^\s+$/.test(c)?'<span class="ch">&nbsp;</span>':`<span class="ch">${c}</span>`).join('')}</span>`;
  return $$('.ch',h);
}
function splitWords(el){
  const frag=[];
  el.childNodes.forEach(n=>{
    if(n.nodeType===3)n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))frag.push(document.createTextNode(t));else{const s=document.createElement('span');s.className='w';s.textContent=t;frag.push(s);}});
    else{const s=document.createElement('span');s.className='w';s.appendChild(n.cloneNode(true));frag.push(s);}
  });
  el.replaceChildren(...frag);
  return $$('.w',el);
}
function countUp(el){
  const n=+el.dataset.count,suf=el.dataset.suffix||'',o={v:0};
  el.textContent='0';
  ST.create({trigger:el,start:'top 92%',once:true,onEnter:()=>G.to(o,{v:n,duration:1.8,ease:'power3.out',
    onUpdate:()=>el.textContent=L.num(Math.round(o.v)),onComplete:()=>{el.textContent=L.ordinal(n,suf);el.dataset.done='1';}})});
}

let storyTween=null;
function storyWords(){
  if(storyTween){storyTween.scrollTrigger&&storyTween.scrollTrigger.kill();storyTween.kill();}
  const words=splitWords($('.story-quote'));
  storyTween=G.fromTo(words,{opacity:.13},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:'.story-quote',start:'top 78%',end:'bottom 42%',scrub:true}});
}

/* language switch: refresh the bits that JavaScript renders */
document.addEventListener('langchange',()=>{
  roles=L.t('roles');roleI=0;roleEl.textContent=roles[0];
  fmt=clockFmt();tickClock();
  $$('[data-count][data-done]').forEach(el=>{el.textContent=L.ordinal(+el.dataset.count,el.dataset.suffix);});
  $$('.sec-title').forEach(h=>h.setAttribute('aria-label',h.textContent));
  if(motion)storyWords();
  setTheme(root.dataset.theme==='light',false);
  if(motion)ST.refresh();
});

function initMotion(){
  if(!motion)return;

  // projects pin FIRST — triggers further down the page must be created after it so they include its scroll distance
  const mm=G.matchMedia();
  mm.add('(min-width: 1024px)',()=>{
    const track=$('.hs-track'),vp=$('.hs-viewport');
    const dist=()=>Math.max(0,track.scrollWidth-vp.clientWidth);
    G.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#projects',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
  });

  // section titles — letters rise out of a mask
  $$('.sec-title').forEach(h=>G.from(splitChars(h),{yPercent:105,rotate:6,duration:1,ease:'expo.out',stagger:.035,scrollTrigger:{trigger:h,start:'top 88%'}}));
  $$('.sec-lede, .hs-hint').forEach(el=>G.from(el,{y:24,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}}));

  // cards fade up in batches
  const rev=$$('.reveal');
  G.set(rev,{y:50,opacity:0});
  ST.batch(rev,{start:'top 90%',once:true,onEnter:b=>G.to(b,{y:0,opacity:1,duration:1,ease:'power3.out',stagger:.09,clearProps:'transform'})});

  $$('[data-count]').forEach(countUp);

  // marquee — speeds up and reverses with scroll velocity
  const mq=G.to('.mq-track',{xPercent:-50,repeat:-1,duration:34,ease:'none'});
  let boost=0,dir=1;
  ST.create({onUpdate:s=>{dir=s.direction;boost=Math.min(5,Math.abs(s.getVelocity())/450);}});
  G.ticker.add(()=>{boost*=.93;mq.timeScale(dir*(1+boost));});

  // experience — rail draws itself, dots ignite as each role scrolls past
  G.fromTo('.tl-fill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.tl-wrap',start:'top 65%',end:'bottom 65%',scrub:.6}});
  tlItems.forEach(it=>{
    ST.create({trigger:it,start:'top 65%',onEnter:()=>it.classList.add('is-lit'),onLeaveBack:()=>it.classList.remove('is-lit')});
    G.fromTo(it.querySelector('.tl-card'),{x:50,opacity:0},{x:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:it,start:'top 88%'}});
  });

  G.fromTo('.p-card, .p-end',{y:60,opacity:0},{y:0,opacity:1,duration:1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#projects',start:'top 70%'}});

  // skills — elements condense into the table
  G.fromTo('.el',{scale:.5,opacity:0,rotateY:-60},{scale:1,opacity:1,rotateY:0,duration:.8,ease:'back.out(1.6)',stagger:{each:.025,from:'random'},scrollTrigger:{trigger:'#ptable',start:'top 82%'}});

  // gallery drifts sideways; award photo parallax
  G.fromTo('.gal-track',{x:80},{x:-80,ease:'none',scrollTrigger:{trigger:'#gallery',start:'top bottom',end:'bottom top',scrub:true}});
  G.fromTo('.award-img img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.award',start:'top bottom',end:'bottom top',scrub:true}});

  // story — words light up as you read
  storyWords();

  G.from('.ct-title span',{yPercent:60,opacity:0,duration:1.1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'.ct-title',start:'top 85%'}});

  // hero copy drifts up and fades as the molecule turns into code
  G.to('.hero-inner',{yPercent:-12,opacity:.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  ST.sort();
  window.addEventListener('load',()=>ST.refresh());
}

// from() renders its start state immediately, so calling this before the curtain lifts hides the copy first
function heroIntro(delay){
  if(!motion)return;
  G.from('.ht-word',{yPercent:115,rotate:5,duration:1.2,ease:'expo.out',stagger:.09,delay});
  G.from('.hero-kicker, .hero-role, .hero-sub, .hero-cta, .hero-legend, .scroll-cue',{y:26,opacity:0,duration:1,ease:'power3.out',stagger:.08,delay:delay+.3});
  // children, not #nav itself — #nav's own transform is the CSS hide-on-scroll
  G.from('#nav > *',{y:-40,opacity:0,duration:.9,ease:'power3.out',stagger:.06,delay:delay+.2});
}

/* ═══ PRELOADER → sound choice → intro ═══ */
const loader=$('#loader');
const jumpToHash=()=>{const t=location.hash&&$(location.hash);if(t)scrollToEl(t);};
if(!loader||!motion){loader&&loader.remove();initMotion();}
else{
  loader.style.animation='none'; // JS is running: no CSS safety-hide, we wait for the visitor's choice
  window.scrollTo(0,0);
  if(lenis){lenis.scrollTo(0,{immediate:true,force:true});}
  lockScroll(true);
  const count=$('#ld-count'),bar=$('#ld-bar'),enter=$('#ld-enter'),o={v:0};
  const fontsReady=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
  let leaving=false;
  const leave=withSound=>{
    if(leaving)return;leaving=true;
    S.set(withSound);
    heroIntro(.7);
    G.timeline({onComplete:()=>{loader.remove();lockScroll(false);ST.refresh();jumpToHash();}})
      .to('.ld-inner',{scale:1.08,opacity:0,duration:.45,ease:'power2.in'})
      .to(loader,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},'-=.1');
  };
  $$('[data-enter]').forEach(b=>b.addEventListener('click',()=>leave(b.dataset.enter==='sound')));
  G.timeline()
    .from('.ld-tile',{scale:.6,rotate:-12,opacity:0,duration:.8,ease:'back.out(1.7)'})
    .to(o,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:()=>{count.textContent=Math.round(o.v);bar.style.transform=`scaleX(${o.v/100})`;}},'-=.4')
    .then(()=>fontsReady)
    .then(()=>{
      initMotion();
      enter.classList.add('is-on');
      G.fromTo(enter.children,{y:18,opacity:0},{y:0,opacity:1,stagger:.08,duration:.6,ease:'power3.out'});
      const preferred=S.pref()==='off'||!S.supported?$('[data-enter="silent"]'):$('[data-enter="sound"]');
      preferred.focus({preventScroll:true});
    });
}
})();
