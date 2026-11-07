/* ═══ SOUND — generative ambient music + soft UI sound effects ═══
   Pure Web Audio (no audio files): a slow consonant pad with occasional bells,
   a soft "drop" on click, a swell on open/close, an airy breath that follows scroll speed.
   On by default: browsers only allow audio after a user gesture, so it starts on the
   visitor's first click, tap or key press. The nav toggle mutes it, and that choice is remembered. */
window.Sound=(()=>{
  const KEY='uk-snd'; // new key: choices made on the old "Enter silently" intro no longer apply
  const AC=window.AudioContext||window.webkitAudioContext;
  let ctx=null,master,music,sfx,windGain,windFilter,on=false,timer=0,nextT=0,step=0,windT=0;
  let want=false,onStart=null; // want = on by default, waiting for the first gesture
  const listeners=[];
  const GESTURES=['pointerdown','pointerup','touchend','keydown','click'];
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  // Cmaj7 → Am(add9) → Fmaj7 → G6 — all consonant, nothing resolves too hard
  const CHORDS=[[48,55,59,64],[45,52,59,60],[41,48,52,57],[43,50,55,59]];
  const BELLS=[72,74,76,79,81,84,86];

  function impulse(sec,decay){
    const n=ctx.sampleRate*sec|0,b=ctx.createBuffer(2,n,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay);}
    return b;
  }
  function init(){
    ctx=new AC();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const verb=ctx.createConvolver();verb.buffer=impulse(3.5,2.6);
    const wet=ctx.createGain();wet.gain.value=.45;verb.connect(wet).connect(master);
    music=ctx.createGain();music.gain.value=.5;music.connect(master);music.connect(verb);
    sfx=ctx.createGain();sfx.gain.value=.6;sfx.connect(master);sfx.connect(verb);
    // looping noise through a band-pass = soft wind; its level follows scroll speed
    const n=ctx.sampleRate*2,buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const wind=ctx.createBufferSource();wind.buffer=buf;wind.loop=true;
    windFilter=ctx.createBiquadFilter();windFilter.type='bandpass';windFilter.frequency.value=500;windFilter.Q.value=.7;
    windGain=ctx.createGain();windGain.gain.value=0;
    wind.connect(windFilter).connect(windGain).connect(sfx);wind.start();
  }

  function pad(notes,t,dur){
    notes.forEach((m,i)=>{
      const f=ctx.createBiquadFilter(),g=ctx.createGain(),peak=.045/(1+i*.15);
      f.type='lowpass';f.frequency.value=700+i*120;
      [['sine',0],['triangle',7]].forEach(([type,cents])=>{
        const o=ctx.createOscillator();o.type=type;o.frequency.value=mtof(m);o.detune.value=cents;
        o.connect(f);o.start(t);o.stop(t+dur+3);
      });
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+3);
      g.gain.setValueAtTime(peak,t+dur-1);g.gain.linearRampToValueAtTime(0,t+dur+2.5);
      f.connect(g).connect(music);
    });
  }
  function bell(m,t,v,out){
    const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
    o.type=o2.type='sine';o.frequency.value=mtof(m);o2.frequency.value=mtof(m)*2.01;g2.gain.value=.25;
    o.connect(g);o2.connect(g2).connect(g);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+3);
    g.connect(out||music);o.start(t);o2.start(t);o.stop(t+3.1);o2.stop(t+3.1);
  }
  // look-ahead scheduler: one 8-second chord at a time, with a few random bells over it
  function schedule(){
    while(nextT<ctx.currentTime+2){
      pad(CHORDS[step%CHORDS.length],nextT,8);
      for(let i=1+Math.random()*3|0;i>0;i--)bell(BELLS[Math.random()*BELLS.length|0],nextT+1+Math.random()*6,.012+Math.random()*.014);
      nextT+=8;step++;
    }
  }

  function engage(){
    if(!ctx)init();
    on=true;
    const t=ctx.currentTime;
    master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);
    ctx.resume();
    master.gain.linearRampToValueAtTime(.8,t+2.5);
    if(!timer){nextT=Math.max(nextT,t+.1);schedule();timer=setInterval(schedule,1000);}
  }
  function disengage(){
    on=false;
    if(!ctx)return;
    const t=ctx.currentTime;
    master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);
    master.gain.linearRampToValueAtTime(0,t+.6);
    clearInterval(timer);timer=0;
    setTimeout(()=>{if(!on&&ctx.state==='running')ctx.suspend();},900);
  }
  const notify=()=>listeners.forEach(f=>f(on||want));
  function set(v,persist=true){
    if(!AC)return;
    want=false;detach();
    if(v)engage();else disengage();
    if(persist)try{localStorage.setItem(KEY,on?'on':'off');}catch(e){}
    notify();
  }

  /* default-on: the first real gesture anywhere starts the music (the mute button handles itself) */
  function gesture(e){
    if(!want){detach();return;}
    if(ctx&&ctx.state==='running'){want=false;detach();return;}
    const el=e.target&&e.target.closest?e.target:null;
    if(el&&el.closest('#snd'))return;
    if(e.type==='keydown'&&(e.key==='Escape'||e.ctrlKey||e.metaKey||e.altKey))return;
    const first=!on;
    engage();
    if(first&&onStart)onStart();
  }
  function attach(){GESTURES.forEach(t=>document.addEventListener(t,gesture,{capture:true,passive:true}));}
  function detach(){GESTURES.forEach(t=>document.removeEventListener(t,gesture,{capture:true}));}
  function auto(cb){
    if(!AC||pref()==='off')return false;
    want=true;onStart=cb||null;attach();notify();
    return true;
  }

  function sweep(from,to,dur,vol,type){
    if(!on||!ctx)return;
    const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.06);
    o.connect(g).connect(sfx);o.start(t);o.stop(t+dur+.1);
  }
  const click=()=>sweep(760,380,.12,.06);                 // a drop into a beaker
  const open=()=>sweep(300,640,.38,.045,'triangle');      // rising swell
  const close=()=>sweep(620,300,.32,.04,'triangle');
  const chime=()=>{if(on&&ctx)bell(BELLS[2+(Math.random()*4|0)],ctx.currentTime,.03,sfx);};
  function scroll(v){ // v = scroll speed in px/ms
    if(!on||!ctx)return;
    const t=ctx.currentTime,x=Math.min(1,v/4);
    windGain.gain.setTargetAtTime(x*.05,t,.08);
    windFilter.frequency.setTargetAtTime(380+x*1400,t,.1);
    clearTimeout(windT);windT=setTimeout(()=>windGain.gain.setTargetAtTime(0,ctx.currentTime,.3),140);
  }

  document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend();else if(on)ctx.resume();});
  function pref(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  try{localStorage.removeItem('uk-sound');}catch(e){}
  return {supported:!!AC,get on(){return on||want;},set,auto,toggle:()=>set(!(on||want)),click,open,close,chime,scroll,pref,onChange:f=>listeners.push(f)};
})();
