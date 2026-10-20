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
if(G)G.registerPlugin(ST);
if(motion)root.classList.add('anim');

/* ═══ SMOOTH SCROLL ═══ */
let lenis=null;
if(window.Lenis&&!reduce){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  if(G){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0);}
  else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf);};requestAnimationFrame(raf);}
}
function scrollToEl(target){
  const top=target.id==='top';
  if(lenis)lenis.scrollTo(top?0:target,{offset:top?0:-10,duration:1.4});
  else window.scrollTo({top:top?0:target.getBoundingClientRect().top+scrollY-10,behavior:reduce?'auto':'smooth'});
}

/* ═══ MOBILE MENU ═══ */
const burger=$('#burger'),menu=$('#menu');
function setMenu(open){
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.setAttribute('aria-hidden',!open);
  if(lenis)open?lenis.stop():lenis.start();
  if(open&&motion)G.fromTo('.m-links a, .m-foot',{y:40,opacity:0},{y:0,opacity:1,stagger:.05,duration:.7,ease:'power3.out',delay:.15});
}
burger.addEventListener('click',()=>setMenu(!document.body.classList.contains('menu-open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open'))setMenu(false);});

/* in-page links → smooth scroll (and close the menu) */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href');if(id.length<2)return;
  const t=$(id);if(!t)return;
  e.preventDefault();
  if(document.body.classList.contains('menu-open'))setMenu(false);
  scrollToEl(t);
  history.replaceState(null,'',id==='#top'?location.pathname:id);
}));

/* ═══ NAV — hide on scroll down, show on scroll up, active section ═══ */
const nav=$('#nav'),progress=$('#progress');
let lastY=scrollY;
function onScroll(){
  const y=scrollY;
  nav.classList.toggle('is-scrolled',y>40);
  nav.classList.toggle('is-hidden',y>lastY&&y>window.innerHeight*.6&&!document.body.classList.contains('menu-open'));
  lastY=y;
  const max=document.documentElement.scrollHeight-innerHeight;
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
  document.addEventListener('pointerover',e=>{
    const t=e.target.closest('[data-cursor],a,button,.el,input,textarea,label');
    if(!t){cur.className='';return;}
    if(t.matches('input,textarea,label')){cur.className='is-text';return;}
    const l=t.dataset.cursor||'';
    cur.className=l?'is-label':'is-hover';
    label.textContent=l;
  });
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
const roles=['Full-Stack Developer','Product Builder','Chemistry Instructor','BUET CSE Undergraduate','Co-founder @ Factorite'];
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
setInterval(()=>{roleI=(roleI+1)%roles.length;reduce?(roleEl.textContent=roles[roleI]):scrambleTo(roleEl,roles[roleI]);},2800);

/* ═══ LIVE CLOCKS (Dhaka) ═══ */
const fmt=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
const clocks=[$('#dhaka-time'),$('#ft-time')].filter(Boolean);
const tickClock=()=>{const s=fmt.format(new Date());clocks.forEach(c=>c.textContent=s);};
tickClock();setInterval(tickClock,1000);

/* ═══ EXPERIENCE FILTER ═══ */
const tlItems=$$('.tl-item');
$$('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  const f=btn.dataset.filter;
  $$('[data-filter]').forEach(b=>{const on=b===btn;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on);});
  const shown=[];
  tlItems.forEach(it=>{const show=f==='all'||it.dataset.cat===f;it.classList.toggle('is-out',!show);if(show)shown.push(it);});
  if(motion){G.fromTo(shown,{opacity:0,y:24},{opacity:1,y:0,stagger:.06,duration:.6,ease:'power3.out',clearProps:'transform'});ST.refresh();}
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

/* ═══ GALLERY — drag to scroll, arrows, lightbox ═══ */
const gal=$('#gal'),gItems=$$('.g-item');
let drag=null,dragged=false;
gal.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,l:gal.scrollLeft};dragged=false;});
window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){dragged=true;gal.classList.add('is-drag');}gal.scrollLeft=drag.l-dx;});
window.addEventListener('pointerup',()=>{drag=null;gal.classList.remove('is-drag');});
$$('.gal-btn').forEach(b=>b.addEventListener('click',()=>{const w=gItems[0].getBoundingClientRect().width+16;gal.scrollBy({left:w*2*b.dataset.dir,behavior:reduce?'auto':'smooth'});}));

const lb=$('#lb'),lbImg=$('#lb-img'),lbCap=$('#lb-cap');
let lbI=0,lastFocus=null;
function openOverlay(el){lastFocus=document.activeElement;el.hidden=false;requestAnimationFrame(()=>el.classList.add('is-open'));if(lenis)lenis.stop();el.querySelector('.ov-x').focus();}
function closeOverlay(el,after){el.classList.remove('is-open');setTimeout(()=>{el.hidden=true;after&&after();},300);if(lenis)lenis.start();lastFocus&&lastFocus.focus();}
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

/* ═══ VIDEO MODAL ═══ */
const vm=$('#vm'),vmFrame=$('#vm-frame');
$$('[data-video]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  vmFrame.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0" title="Project demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  openOverlay(vm);
}));
const closeVm=()=>closeOverlay(vm,()=>{vmFrame.innerHTML='';});
$('#vm-x').addEventListener('click',closeVm);
vm.addEventListener('click',e=>{if(e.target===vm)closeVm();});
document.addEventListener('keydown',e=>{
  if(!lb.hidden){if(e.key==='Escape')closeOverlay(lb);if(e.key==='ArrowLeft')showLb(lbI-1);if(e.key==='ArrowRight')showLb(lbI+1);}
  if(!vm.hidden&&e.key==='Escape')closeVm();
});

/* ═══ COPY EMAIL + TOAST ═══ */
const toast=$('#toast');let toastT;
function say(msg){toast.textContent=msg;toast.classList.add('is-on');clearTimeout(toastT);toastT=setTimeout(()=>toast.classList.remove('is-on'),2400);}
$('#copy-mail').addEventListener('click',e=>{
  const mail=e.currentTarget.dataset.email;
  (navigator.clipboard?navigator.clipboard.writeText(mail):Promise.reject()).then(()=>say('Email copied ✓')).catch(()=>say(mail));
});

/* ═══ CONTACT FORM — Formspree (sends to mdushakhan007@gmail.com) ═══ */
const cf=$('#cf');
cf.addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=$('#cf-sub'),note=$('#cf-note');
  const name=cf.name.value.trim(),email=cf.email.value.trim(),msg=cf.message.value.trim();
  if(!name||!email||!msg){note.textContent='Please fill in your name, email and message.';note.style.color='var(--sr)';return;}
  btn.textContent='Sending…';btn.disabled=true;note.textContent='';
  try{
    const res=await fetch(cf.action,{method:'POST',body:new FormData(cf),headers:{Accept:'application/json'}});
    if(!res.ok)throw new Error();
    btn.textContent='Sent ✓';note.textContent="Your message is on its way to Usha's inbox!";note.style.color='var(--cu)';cf.reset();
  }catch{
    btn.textContent='Send message';btn.disabled=false;note.textContent='Something went wrong. Email directly: mdushakhan007@gmail.com';note.style.color='var(--sr)';
  }
  setTimeout(()=>{btn.textContent='Send message';btn.disabled=false;},5000);
});

/* ═══ SCROLL-DRIVEN MOTION (GSAP) ═══ */
function splitChars(h){
  const text=h.textContent;h.setAttribute('aria-label',text);
  h.innerHTML=`<span class="ln" aria-hidden="true">${[...text].map(c=>`<span class="ch">${c===' '?'&nbsp;':c}</span>`).join('')}</span>`;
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

function initMotion(){
  if(!motion)return;

  // section titles — letters rise out of a mask
  $$('.sec-title').forEach(h=>G.from(splitChars(h),{yPercent:105,rotate:6,duration:1,ease:'expo.out',stagger:.035,scrollTrigger:{trigger:h,start:'top 88%'}}));
  $$('.sec-lede, .hs-hint').forEach(el=>G.from(el,{y:24,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}}));

  // cards fade up in batches
  const rev=$$('.reveal');
  G.set(rev,{y:50,opacity:0});
  ST.batch(rev,{start:'top 90%',once:true,onEnter:b=>G.to(b,{y:0,opacity:1,duration:1,ease:'power3.out',stagger:.09,clearProps:'transform'})});

  // counters
  $$('[data-count]').forEach(el=>{
    const n=+el.dataset.count,suf=el.dataset.suffix||'',o={v:0};
    el.textContent='0'+suf;
    ST.create({trigger:el,start:'top 92%',once:true,onEnter:()=>G.to(o,{v:n,duration:1.8,ease:'power3.out',onUpdate:()=>el.textContent=Math.round(o.v)+suf})});
  });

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

  // projects — pinned horizontal scroll on desktop
  const mm=G.matchMedia();
  mm.add('(min-width: 1024px)',()=>{
    const track=$('.hs-track'),vp=$('.hs-viewport');
    const dist=()=>Math.max(0,track.scrollWidth-vp.clientWidth);
    G.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#projects',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
  });
  G.fromTo('.p-card, .p-end',{y:60,opacity:0},{y:0,opacity:1,duration:1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'#projects',start:'top 70%'}});

  // skills — elements condense into the table
  G.fromTo('.el',{scale:.5,opacity:0,rotateY:-60},{scale:1,opacity:1,rotateY:0,duration:.8,ease:'back.out(1.6)',stagger:{each:.025,from:'random'},scrollTrigger:{trigger:'#ptable',start:'top 82%'}});

  // gallery — drifts sideways as the page scrolls
  G.fromTo('.gal-track',{x:80},{x:-80,ease:'none',scrollTrigger:{trigger:'#gallery',start:'top bottom',end:'bottom top',scrub:true}});

  // award photo parallax
  G.fromTo('.award-img img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.award',start:'top bottom',end:'bottom top',scrub:true}});

  // story — words light up as you read
  const words=splitWords($('.story-quote'));
  G.fromTo(words,{opacity:.13},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:'.story-quote',start:'top 78%',end:'bottom 42%',scrub:true}});

  // contact headline
  G.from('.ct-title span',{yPercent:60,opacity:0,duration:1.1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'.ct-title',start:'top 85%'}});

  // hero copy drifts up and fades as the molecule turns into code
  G.to('.hero-inner',{yPercent:-12,opacity:.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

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

/* ═══ PRELOADER → intro ═══ */
const loader=$('#loader');
const jumpToHash=()=>{const t=location.hash&&$(location.hash);if(t)scrollToEl(t);};
if(!loader||!motion){loader&&loader.remove();initMotion();}
else{
  // reset through Lenis too, or it animates back to the position it captured at construction
  window.scrollTo(0,0);
  if(lenis){lenis.scrollTo(0,{immediate:true,force:true});lenis.stop();}
  const count=$('#ld-count'),bar=$('#ld-bar'),o={v:0};
  const fontsReady=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
  G.timeline()
    .from('.ld-tile',{scale:.6,rotate:-12,opacity:0,duration:.8,ease:'back.out(1.7)'})
    .to(o,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:()=>{count.textContent=Math.round(o.v);bar.style.transform=`scaleX(${o.v/100})`;}},'-=.4')
    .then(()=>fontsReady)
    .then(()=>{
      initMotion();
      heroIntro(.7);
      G.timeline({onComplete:()=>{loader.remove();if(lenis)lenis.start();ST.refresh();jumpToHash();}})
        .to('.ld-tile',{scale:1.15,opacity:0,duration:.45,ease:'power2.in'})
        .to('.ld-meta, .ld-bar',{opacity:0,duration:.3},'<')
        .to(loader,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},'-=.1');
    });
}
})();
