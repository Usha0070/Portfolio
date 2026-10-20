/* ═══ HERO SCENE — particle molecule that morphs into </> as you scroll ═══
   Each particle has two homes: a point on the molecule and a point on the code glyph.
   Scroll progress through the hero blends between them (with a "reaction" burst mid-way),
   the cursor repels particles, and a click/tap sends a shockwave. */
(()=>{
  const cv=document.getElementById('hero-canvas');
  if(!cv)return;
  const ctx=cv.getContext('2d');
  const hero=cv.closest('.hero');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // flame-test colours: Cu²⁺, Sr²⁺, Na⁺
  const COLORS=['rgba(20,200,180,.95)','rgba(255,77,109,.95)','rgba(255,182,39,.95)'];

  let W=0,H=0,DPR=1,N=0,parts=[],centre={x:0,y:0},size=0;
  let prog=0,progS=0,running=true,visible=true;
  const mouse={x:-9999,y:-9999,active:false};

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};

  // draw a shape on an offscreen canvas, then sample its filled pixels as n points around (0,0)
  function sample(draw,n){
    const s=Math.max(200,Math.round(size)),oc=document.createElement('canvas');
    oc.width=oc.height=s;
    const o=oc.getContext('2d');
    o.fillStyle=o.strokeStyle='#fff';o.lineCap='round';o.lineJoin='round';
    draw(o,s);
    const d=o.getImageData(0,0,s,s).data,pts=[],step=Math.max(2,Math.round(s/170));
    for(let y=0;y<s;y+=step)for(let x=0;x<s;x+=step)if(d[(y*s+x)*4+3]>140)pts.push([x-s/2,y-s/2]);
    shuffle(pts);
    const out=[];
    for(let i=0;i<n;i++){const p=pts[i%pts.length]||[0,0];out.push([p[0]+(Math.random()-.5)*step,p[1]+(Math.random()-.5)*step]);}
    return out;
  }

  // stylised aromatic molecule: hexagonal ring, alternating inner double bonds, substituent atoms
  function drawMolecule(o,s){
    const c=s/2,R=s*.2;
    const ring=[...Array(6)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/3;return[c+R*Math.cos(a),c+R*Math.sin(a)];});
    const line=(a,b,w)=>{o.lineWidth=w;o.beginPath();o.moveTo(a[0],a[1]);o.lineTo(b[0],b[1]);o.stroke();};
    const dot=(p,r)=>{o.beginPath();o.arc(p[0],p[1],r,0,Math.PI*2);o.fill();};
    for(let i=0;i<6;i++)line(ring[i],ring[(i+1)%6],s*.02);
    const inner=ring.map(p=>[c+(p[0]-c)*.74,c+(p[1]-c)*.74]);
    [0,2,4].forEach(i=>line(inner[i],inner[(i+1)%6],s*.014));
    // substituents on three vertices, one with a two-atom chain
    const out=(i,k)=>[c+(ring[i][0]-c)*k,c+(ring[i][1]-c)*k];
    [[0,1.85],[2,1.85],[4,1.85]].forEach(([i,k])=>{line(ring[i],out(i,k),s*.016);dot(out(i,k),s*.05);});
    const chain=out(4,1.85),tip=[chain[0]-s*.13,chain[1]-s*.13];
    line(chain,tip,s*.014);dot(tip,s*.032);
    ring.forEach(p=>dot(p,s*.03));
  }

  function drawCode(o,s){
    o.textAlign='center';o.textBaseline='middle';
    o.font=`800 ${s*.42}px "JetBrains Mono", ui-monospace, monospace`;
    o.fillText('</>',s/2,s/2);
  }

  function layout(){
    const r=hero.getBoundingClientRect();
    W=r.width;H=r.height;DPR=Math.min(2,window.devicePixelRatio||1);
    cv.width=W*DPR;cv.height=H*DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
    const wide=W>=900;
    centre=wide?{x:W*.72,y:H*.48}:{x:W*.62,y:H*.3};
    size=wide?Math.min(H*.78,W*.44):Math.min(W*.95,H*.5);
    const lowEnd=(navigator.hardwareConcurrency||8)<=4;
    N=wide?(lowEnd?900:1500):(lowEnd?420:650);
  }

  function build(){
    layout();
    const A=sample(drawMolecule,N),B=sample(drawCode,N),old=parts;
    parts=new Array(N);
    for(let i=0;i<N;i++){
      const prev=old[i];
      const ang=Math.random()*Math.PI*2,burst=40+Math.random()*120;
      parts[i]={
        x:prev?prev.x:centre.x+(Math.random()-.5)*W*.6,y:prev?prev.y:centre.y+(Math.random()-.5)*H*.6,
        vx:0,vy:0,ax:A[i][0],ay:A[i][1],bx:B[i][0],by:B[i][1],
        nx:Math.cos(ang)*burst,ny:Math.sin(ang)*burst,
        c:Math.random()<.55?0:(Math.random()<.78?1:2),
        s:Math.random()<.12?2.6:1.7,ph:Math.random()*Math.PI*2
      };
    }
    // sort by colour so each frame only switches fillStyle three times
    parts.sort((a,b)=>a.c-b.c);
  }

  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

  function frame(now){
    if(!running)return;
    const t=now*.001;
    progS+=(prog-progS)*.08;
    const e=ease(Math.min(1,Math.max(0,progS)));
    hero.style.setProperty('--morph',e.toFixed(3));
    const rot=t*.18*(1-e),cr=Math.cos(rot),sr=Math.sin(rot),bang=Math.sin(e*Math.PI);
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    let col=-1;
    for(const p of parts){
      const ax=p.ax*cr-p.ay*sr,ay=p.ax*sr+p.ay*cr;
      const wob=Math.sin(t*1.6+p.ph)*1.6;
      const tx=centre.x+ax+(p.bx-ax)*e+p.nx*bang+wob;
      const ty=centre.y+ay+(p.by-ay)*e+p.ny*bang+Math.cos(t*1.3+p.ph)*1.6;
      if(mouse.active){
        const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
        if(d2<12000){const d=Math.sqrt(d2)||1,f=(1-d/110)*2.4;p.vx+=dx/d*f;p.vy+=dy/d*f;}
      }
      p.vx=(p.vx+(tx-p.x)*.055)*.84;
      p.vy=(p.vy+(ty-p.y)*.055)*.84;
      p.x+=p.vx;p.y+=p.vy;
      if(p.c!==col){col=p.c;ctx.fillStyle=COLORS[col];}
      ctx.fillRect(p.x,p.y,p.s,p.s);
    }
    ctx.globalCompositeOperation='source-over';
    requestAnimationFrame(frame);
  }

  function drawStatic(){
    // reduced motion: a single still molecule, no loop
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
    for(const p of parts){ctx.fillStyle=COLORS[p.c];ctx.fillRect(centre.x+p.ax,centre.y+p.ay,p.s,p.s);}
    ctx.globalCompositeOperation='source-over';
  }

  function onScroll(){prog=Math.min(1,Math.max(0,window.scrollY/(hero.offsetHeight*.75)));}
  function setRunning(v){
    if(reduce)return;
    const should=v&&visible&&!document.hidden;
    if(should&&!running){running=true;requestAnimationFrame(frame);}
    else if(!should)running=false;
  }

  build();
  if(reduce){drawStatic();}
  else{
    onScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.active=true;},{passive:true});
    document.addEventListener('pointerleave',()=>{mouse.active=false;});
    hero.addEventListener('pointerdown',e=>{
      if(e.target.closest('a,button'))return;
      const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
      for(const p of parts){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1;if(d<260){const f=(1-d/260)*18;p.vx+=dx/d*f;p.vy+=dy/d*f;}}
    });
    new IntersectionObserver(([en])=>{visible=en.isIntersecting;setRunning(true);}).observe(hero);
    document.addEventListener('visibilitychange',()=>setRunning(true));
    requestAnimationFrame(frame);
  }
  // rebuild on real size changes only (mobile URL-bar show/hide fires resize constantly)
  let rT;
  window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{
    const r=hero.getBoundingClientRect();
    if(Math.abs(r.width-W)<2&&Math.abs(r.height-H)<120)return;
    build();if(reduce)drawStatic();
  },180);});
  // re-sample the </> glyph once the mono font has loaded
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{build();if(reduce)drawStatic();});
})();
