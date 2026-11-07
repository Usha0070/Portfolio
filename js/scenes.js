/* ═══ HERO SCENE — 3D caffeine molecule (drag to spin) that morphs into </> as you scroll ═══
   The molecule is a point cloud sampled over real atom positions (C₈H₁₀N₄O₂: planar purine core,
   methyl hydrogens out of plane), rotated in 3D and projected with perspective.
   Scroll progress blends every particle toward a point on the </> glyph (with a "reaction" burst
   mid-way); the cursor repels particles; a quick tap sends a shockwave. */
const isLight=()=>document.documentElement.dataset.theme==='light';

(()=>{
  const cv=document.getElementById('hero-canvas');
  if(!cv)return;
  const ctx=cv.getContext('2d');
  const hero=cv.closest('.hero'),hint=document.getElementById('spin-hint');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // palette index: 0 C (copper), 1 N (lilac, K⁺), 2 O (strontium), 3 H (pale), 4 bond (dim copper)
  const PAL={
    dark:['rgb(20,200,180)','rgb(191,147,241)','rgb(255,77,109)','rgb(234,242,242)','rgba(20,200,180,.5)'],
    light:['rgb(10,143,128)','rgb(123,79,196)','rgb(214,40,75)','rgb(70,82,94)','rgba(10,143,128,.45)']
  };
  const R={C:.27,N:.26,O:.26,H:.16},CI={C:0,N:1,O:2,H:3};
  const AUTO=.0045,BASE_X=-.38,CAM=7;

  // ── caffeine geometry (bond length ≈ 1). M* = methyl carbons, H8 = the C8 hydrogen.
  const heavy={C5:[.866,.5],C6:[0,1],N1:[-.866,.5],C2:[-.866,-.5],N3:[0,-1],C4:[.866,-.5],
    N7:[1.817,.809],C8:[2.405,0],N9:[1.817,-.809],O6:[0,2],O2:[-1.732,-1],M1:[-1.732,1],M3:[0,-2],M7:[2.126,1.76],H8:[3.05,0]};
  const bondList=[['C5','C6'],['C6','N1'],['N1','C2'],['C2','N3'],['N3','C4'],['C4','C5'],['C5','N7'],['N7','C8'],['C8','N9'],
    ['N9','C4'],['C6','O6'],['C2','O2'],['N1','M1'],['N3','M3'],['N7','M7'],['C8','H8']];
  function molecule(){
    const atoms=[],idx={};
    for(const [k,[x,y]] of Object.entries(heavy)){idx[k]=atoms.length;atoms.push({p:[x,y,0],e:k[0]==='M'?'C':k[0]});}
    const bonds=bondList.map(([a,b])=>[idx[a],idx[b]]);
    // three hydrogens per methyl group, arranged tetrahedrally around the N–C axis
    [['N1','M1'],['N3','M3'],['N7','M7']].forEach(([n,m])=>{
      const P=heavy[n],M=heavy[m],L=Math.hypot(M[0]-P[0],M[1]-P[1]),d=[(M[0]-P[0])/L,(M[1]-P[1])/L],q=[-d[1],d[0]];
      for(const [a,z] of [[.94,0],[-.47,.82],[-.47,-.82]]){
        atoms.push({p:[M[0]+.72*(d[0]*.34+q[0]*a),M[1]+.72*(d[1]*.34+q[1]*a),.72*z],e:'H'});
        bonds.push([idx[m],atoms.length-1]);
      }
    });
    const c=[0,0,0];atoms.forEach(a=>{for(let i=0;i<3;i++)c[i]+=a.p[i]/atoms.length;});
    atoms.forEach(a=>{for(let i=0;i<3;i++)a.p[i]-=c[i];});
    return {atoms,bonds};
  }
  function sampleMolecule(n){
    const {atoms,bonds}=molecule(),pts=[];
    const aw=atoms.map(a=>R[a.e]*R[a.e]),aSum=aw.reduce((s,v)=>s+v,0);
    const bl=bonds.map(([i,j])=>Math.hypot(...atoms[i].p.map((v,k)=>v-atoms[j].p[k]))),bSum=bl.reduce((s,v)=>s+v,0);
    const nA=Math.round(n*.72),nB=n-nA;
    atoms.forEach((a,i)=>{
      for(let k=Math.round(nA*aw[i]/aSum);k>0;k--){
        const z=Math.random()*2-1,t=Math.random()*6.283,s=Math.sqrt(1-z*z),r=R[a.e]*Math.cbrt(.15+Math.random()*.85); // solid ball
        pts.push([a.p[0]+s*Math.cos(t)*r,a.p[1]+s*Math.sin(t)*r,a.p[2]+z*r,CI[a.e]]);
      }
    });
    bonds.forEach(([i,j],b)=>{
      const A=atoms[i].p,B=atoms[j].p;
      for(let k=Math.round(nB*bl[b]/bSum);k>0;k--){
        const t=.12+Math.random()*.76,jit=()=>(Math.random()-.5)*.07;
        pts.push([A[0]+(B[0]-A[0])*t+jit(),A[1]+(B[1]-A[1])*t+jit(),A[2]+(B[2]-A[2])*t+jit(),4]);
      }
    });
    while(pts.length<n)pts.push(pts[Math.random()*pts.length|0].slice());
    pts.length=n;
    return shuffle(pts);
  }

  let W=0,H=0,DPR=1,N=0,parts=[],centre={x:0,y:0},size=0,scale=1;
  let prog=0,progS=0,running=false,visible=true;
  let rotY=.6,rotX=BASE_X,spinY=AUTO,spinX=0,dragging=false;
  const mouse={x:-9999,y:-9999,active:false};

  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}

  // draw a shape offscreen and sample its filled pixels as n points around (0,0)
  function sampleGlyph(n){
    const s=Math.max(200,Math.round(size)),oc=document.createElement('canvas');
    oc.width=oc.height=s;
    const o=oc.getContext('2d');
    o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle';
    o.font=`800 ${s*.42}px "JetBrains Mono", ui-monospace, monospace`;
    o.fillText('</>',s/2,s/2);
    const d=o.getImageData(0,0,s,s).data,pts=[],step=Math.max(2,Math.round(s/170));
    for(let y=0;y<s;y+=step)for(let x=0;x<s;x+=step)if(d[(y*s+x)*4+3]>140)pts.push([x-s/2,y-s/2]);
    shuffle(pts);
    const out=[];
    for(let i=0;i<n;i++){const p=pts[i%pts.length]||[0,0];out.push([p[0]+(Math.random()-.5)*step,p[1]+(Math.random()-.5)*step]);}
    return out;
  }

  function layout(){
    const r=hero.getBoundingClientRect();
    W=r.width;H=r.height;DPR=Math.min(2,window.devicePixelRatio||1);
    cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
    const wide=W>=900;
    centre=wide?{x:W*.72,y:H*.48}:{x:W*.6,y:H*.29};
    size=wide?Math.min(H*.78,W*.44):Math.min(W*.95,H*.5);
    scale=size/6.3;
    const lowEnd=(navigator.hardwareConcurrency||8)<=4;
    N=wide?(lowEnd?1100:1800):(lowEnd?520:800);
    if(hint){hint.style.left=centre.x+'px';hint.style.top=(centre.y+size*.5)+'px';}
  }

  function build(){
    layout();
    const A=sampleMolecule(N),B=sampleGlyph(N),old=parts;
    parts=new Array(N);
    for(let i=0;i<N;i++){
      const prev=old[i],ang=Math.random()*6.283,burst=40+Math.random()*120;
      parts[i]={x:prev?prev.x:centre.x+(Math.random()-.5)*W*.6,y:prev?prev.y:centre.y+(Math.random()-.5)*H*.6,vx:0,vy:0,
        ax:A[i][0],ay:A[i][1],az:A[i][2],c:A[i][3],bx:B[i][0],by:B[i][1],
        nx:Math.cos(ang)*burst,ny:Math.sin(ang)*burst,s:Math.random()<.1?2.6:1.7,ph:Math.random()*6.283};
    }
    parts.sort((a,b)=>a.c-b.c); // fewer fillStyle switches per frame
  }

  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

  function render(t,physics){
    const e=ease(Math.min(1,Math.max(0,progS))),bang=Math.sin(e*Math.PI),light=isLight();
    hero.style.setProperty('--morph',e.toFixed(3));
    const cY=Math.cos(rotY),sY=Math.sin(rotY),cX=Math.cos(rotX),sX=Math.sin(rotX),pal=light?PAL.light:PAL.dark;
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation=light?'source-over':'lighter';
    let col=-1;
    for(const p of parts){
      const x1=p.ax*cY+p.az*sY,z1=-p.ax*sY+p.az*cY,y2=p.ay*cX-z1*sX,z2=p.ay*sX+z1*cX;
      const persp=CAM/(CAM-z2),mx=centre.x+x1*scale*persp,my=centre.y-y2*scale*persp;
      const depth=Math.min(1,Math.max(0,(z2+2.6)/5.2));
      const tx=mx+(centre.x+p.bx-mx)*e+p.nx*bang+(physics?Math.sin(t*1.6+p.ph)*1.2:0);
      const ty=my+(centre.y+p.by-my)*e+p.ny*bang+(physics?Math.cos(t*1.3+p.ph)*1.2:0);
      if(physics){
        if(mouse.active&&!dragging){
          const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
          if(d2<12000){const d=Math.sqrt(d2)||1,f=(1-d/110)*2.4;p.vx+=dx/d*f;p.vy+=dy/d*f;}
        }
        p.vx=(p.vx+(tx-p.x)*.06)*.82;p.vy=(p.vy+(ty-p.y)*.06)*.82;
        p.x+=p.vx;p.y+=p.vy;
      }else{p.x=tx;p.y=ty;}
      if(p.c!==col){col=p.c;ctx.fillStyle=pal[col];}
      const k=e+(1-e)*depth; // near atoms brighter and bigger; flattens out as it becomes code
      ctx.globalAlpha=.3+.7*k;
      const s=p.s*(.65+.55*k);
      ctx.fillRect(p.x,p.y,s,s);
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }

  function frame(now){
    if(!running)return;
    progS+=(prog-progS)*.08;
    if(!dragging){
      spinY+=(AUTO-spinY)*.015;spinX*=.94;
      if(Math.abs(spinX)<.002)rotX+=(BASE_X-rotX)*.01;
    }
    rotY+=spinY;rotX+=spinX;
    render(now*.001,true);
    requestAnimationFrame(frame);
  }
  const drawStill=()=>{progS=prog;render(0,false);};

  function onScroll(){prog=Math.min(1,Math.max(0,window.scrollY/(hero.offsetHeight*.75)));if(reduce)drawStill();}
  function setRunning(){
    if(reduce)return;
    const should=visible&&!document.hidden;
    if(should&&!running){running=true;requestAnimationFrame(frame);}
    else if(!should)running=false;
  }

  // ── grab & spin ──
  const local=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  const nearMol=(x,y)=>progS<.35&&Math.hypot(x-centre.x,y-centre.y)<size*.62;
  let last=[0,0],down=[0,0],downT=0,hover=false;
  function burst(x,y){for(const p of parts){const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<260){const f=(1-d/260)*18;p.vx+=dx/d*f;p.vy+=dy/d*f;}}}
  function onDrag(e){
    const [x,y]=local(e),dx=x-last[0],dy=y-last[1];last=[x,y];
    rotY+=dx*.01;rotX+=dy*.01;spinY=dx*.01;spinX=dy*.01;
    if(reduce)drawStill();
  }
  function endDrag(e){
    dragging=false;hero.classList.remove('grabbing');
    window.removeEventListener('pointermove',onDrag);
    const [x,y]=local(e);
    if(Math.hypot(x-down[0],y-down[1])<6&&performance.now()-downT<350)burst(x,y);
    else if(hint)hint.classList.add('is-used');
    if(reduce){spinY=spinX=0;}
  }
  hero.addEventListener('pointerdown',e=>{
    if(e.target.closest('a,button'))return;
    const [x,y]=local(e);
    if(!nearMol(x,y)){if(!reduce)burst(x,y);return;}
    dragging=true;last=down=[x,y];downT=performance.now();
    hero.classList.add('grabbing');
    if(e.pointerType==='mouse')e.preventDefault(); // no text selection while dragging
    window.addEventListener('pointermove',onDrag);
    window.addEventListener('pointerup',endDrag,{once:true});
    window.addEventListener('pointercancel',endDrag,{once:true});
  });
  window.addEventListener('pointermove',e=>{
    const [x,y]=local(e);mouse.x=x;mouse.y=y;mouse.active=true;
    const near=!dragging&&nearMol(x,y)&&!e.target.closest('a,button');
    if(near!==hover){hover=near;hero.classList.toggle('can-grab',near);window.dispatchEvent(new CustomEvent('cursorhint',{detail:near?'Spin':''}));}
  },{passive:true});
  document.addEventListener('pointerleave',()=>{mouse.active=false;});

  build();
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  if(reduce){spinY=0;drawStill();}
  else{
    new IntersectionObserver(([en])=>{visible=en.isIntersecting;setRunning();}).observe(hero);
    document.addEventListener('visibilitychange',setRunning);
    setRunning();
  }
  document.addEventListener('themechange',()=>{if(reduce)drawStill();});
  // rebuild on real size changes only (mobile URL-bar show/hide fires resize constantly)
  let rT;
  window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{
    const r=hero.getBoundingClientRect();
    if(Math.abs(r.width-W)<2&&Math.abs(r.height-H)<120)return;
    build();if(reduce)drawStill();
  },180);});
  // re-sample the </> glyph once the mono font has loaded
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{build();if(reduce)drawStill();});
})();

/* ═══ BACKGROUND — drifting molecules over slow flame-aurora waves (whole page, behind content) ═══
   The aurora is drawn on a tiny buffer and upscaled, which gives a free soft blur.
   Molecules sit at different depths: deeper ones are fainter, smaller and parallax less. */
(()=>{
  const cv=document.getElementById('bg-canvas');
  if(!cv)return;
  const ctx=cv.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('bg-live');
  const RGB={dark:[[20,200,180],[255,77,109],[255,182,39]],light:[[10,143,128],[214,40,75],[183,116,10]]};
  const ab=document.createElement('canvas'),actx=ab.getContext('2d');
  let W=0,H=0,mols=[],dust=[],last=0,running=true;
  const mouse={x:-9999,y:-9999};

  function makeMol(){
    const r=12+Math.random()*24,atoms=[],bonds=[],kind=Math.random();
    if(kind<.7){ // aromatic ring
      for(let i=0;i<6;i++){const a=i*Math.PI/3;atoms.push([r*Math.cos(a),r*Math.sin(a)]);bonds.push([i,(i+1)%6]);}
      for(let i=0;i<6;i++)if(Math.random()<.35){const a=i*Math.PI/3;atoms.push([r*1.8*Math.cos(a),r*1.8*Math.sin(a)]);bonds.push([i,atoms.length-1]);}
    }else{ // zig-zag chain
      const n=4+(Math.random()*3|0);
      for(let i=0;i<n;i++){atoms.push([(i-n/2)*r*.85,(i%2?.5:-.5)*r*.6]);if(i)bonds.push([i-1,i]);}
    }
    const roll=Math.random();
    return {atoms,bonds,x:Math.random()*W,y:Math.random()*H*1.4,z:.3+Math.random()*.7,
      rot:Math.random()*6.28,vr:(Math.random()-.5)*.0016,vx:(Math.random()-.5)*.1,vy:-.04-Math.random()*.07,
      c:roll<.55?0:roll<.85?1:2,px:0,py:0};
  }
  function layout(){
    W=innerWidth;H=innerHeight;
    const dpr=Math.min(1.5,window.devicePixelRatio||1);
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    ab.width=Math.ceil(W/18);ab.height=Math.ceil(H/18);
    const small=W<700;
    mols=Array.from({length:small?9:18},makeMol);
    dust=Array.from({length:small?28:60},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),ph:Math.random()*6.28}));
  }

  function aurora(t,light){
    const w=ab.width,h=ab.height,sy=window.scrollY,pal=light?RGB.light:RGB.dark;
    actx.clearRect(0,0,w,h);
    actx.globalCompositeOperation=light?'source-over':'lighter';
    actx.lineWidth=h*.34;actx.lineCap='round';
    for(let i=0;i<3;i++){
      const [r,g,b]=pal[i],base=h*(.2+i*.32)+Math.sin(t*.00007+i*2+sy*.0006)*h*.1;
      actx.beginPath();
      for(let x=-4;x<=w+4;x+=2){
        const y=base+Math.sin(x*.07+t*.00013*(i+1)+i*2)*h*.09+Math.sin(x*.022-t*.00009+i)*h*.16;
        x<=-4?actx.moveTo(x,y):actx.lineTo(x,y);
      }
      actx.strokeStyle=`rgba(${r},${g},${b},${light?(i===2?.06:.07):(i===2?.045:.065)})`;
      actx.stroke();
    }
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(ab,0,0,W,H);
  }

  function draw(t,step){
    if(!W||!H||!ab.width||!ab.height)return; // hidden / zero-size window: nothing to draw
    const sy=window.scrollY,span=H*1.4,light=isLight(),pal=light?RGB.light:RGB.dark;
    ctx.clearRect(0,0,W,H);
    aurora(t,light);
    // dust
    for(const d of dust){
      if(step){d.y-=.05+d.z*.12;if(d.y<-5)d.y=H+5;}
      const y=((d.y-sy*d.z*.12)%H+H)%H,a=(.12+.25*d.z*(.6+.4*Math.sin(t*.0015+d.ph)))*(light?.55:1);
      ctx.fillStyle=light?`rgba(11,15,20,${a.toFixed(3)})`:`rgba(234,242,242,${a.toFixed(3)})`;ctx.fillRect(d.x,y,1+d.z,1+d.z);
    }
    // molecules
    for(const m of mols){
      if(step){m.x+=m.vx*m.z;m.y+=m.vy*m.z;m.rot+=m.vr;if(m.x<-80)m.x=W+80;if(m.x>W+80)m.x=-80;}
      const sx=m.x+m.px,syy=(((m.y-sy*m.z*.35)%span)+span)%span-H*.2+m.py;
      const dx=sx-mouse.x,dy=syy-mouse.y,d=Math.hypot(dx,dy)||1,near=Math.max(0,1-d/230);
      if(step){m.px+=(dx/d*near*40-m.px)*.04;m.py+=(dy/d*near*40-m.py)*.04;}
      const a=(.07+.2*m.z)*(1+near*2.2)*(light?.8:1),s=.6+m.z*.7,[r,g,b]=pal[m.c],cr=Math.cos(m.rot),si=Math.sin(m.rot);
      const pts=m.atoms.map(([x,y])=>[sx+(x*cr-y*si)*s,syy+(x*si+y*cr)*s]);
      ctx.strokeStyle=`rgba(${r},${g},${b},${Math.min(.7,a).toFixed(3)})`;ctx.lineWidth=.7+m.z*.7;
      ctx.beginPath();for(const [i,j] of m.bonds){ctx.moveTo(pts[i][0],pts[i][1]);ctx.lineTo(pts[j][0],pts[j][1]);}ctx.stroke();
      ctx.fillStyle=`rgba(${r},${g},${b},${Math.min(.9,a*1.5).toFixed(3)})`;
      for(const p of pts){ctx.beginPath();ctx.arc(p[0],p[1],1.1+m.z*1.6,0,6.283);ctx.fill();}
    }
  }

  function frame(now){
    if(!running)return;
    requestAnimationFrame(frame);
    if(now-last<25)return; // ~40fps is plenty for slow ambient motion
    last=now;draw(now,true);
  }

  layout();
  window.addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;},{passive:true});
  document.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-9999;});
  let rT;
  window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{
    if(Math.abs(innerWidth-W)<2&&Math.abs(innerHeight-H)<120)return;
    layout();if(reduce)draw(0,false);
  },200);});
  if(reduce){
    draw(0,false);
    let q=0;window.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw(0,false);});},{passive:true});
    document.addEventListener('themechange',()=>draw(0,false));
    return;
  }
  document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running)requestAnimationFrame(frame);});
  requestAnimationFrame(frame);
})();
