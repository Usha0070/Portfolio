/* ═══ GITHUB — live profile data, fetched in the visitor's browser on every visit ═══
   Sources: GitHub REST API (profile + repos, no token needed) and
   github-contributions-api.jogruber.de (public contribution calendar).
   Cached for 15 minutes per tab so repeat visits stay well inside GitHub's rate limit. */
(()=>{
  const USER='Usha0070',CACHE='uk-gh',TTL=15*60*1000;
  const $=id=>document.getElementById(id);
  if(!$('gh-cal'))return;
  const T=k=>window.I18N?I18N.t(k):k;
  const N=n=>window.I18N?I18N.num(n):String(n);
  const LANG_COL=['var(--cu)','var(--sr)','var(--na)','var(--k)','var(--ba)','var(--muted)'];
  let data=null;

  const loc=()=>window.I18N?I18N.locale():'en-US';
  function ago(iso){
    const s=(new Date(iso)-Date.now())/1000,rtf=new Intl.RelativeTimeFormat(loc(),{numeric:'auto'});
    const steps=[[60,'second'],[3600,'minute'],[86400,'hour'],[604800,'day'],[2629800,'week'],[31557600,'month'],[Infinity,'year']];
    const div={second:1,minute:60,hour:3600,day:86400,week:604800,month:2629800,year:31557600};
    for(const [lim,unit] of steps)if(Math.abs(s)<lim)return rtf.format(Math.round(s/div[unit]),unit);
  }
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  async function load(){
    try{const c=JSON.parse(sessionStorage.getItem(CACHE)||'null');if(c&&Date.now()-c.t<TTL)return c;}catch(e){}
    const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
    const [user,repos,cal]=await Promise.all([
      get(`https://api.github.com/users/${USER}`),
      get(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=30`),
      get(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`).catch(()=>null) // optional
    ]);
    const d={t:Date.now(),user,repos,cal};
    try{sessionStorage.setItem(CACHE,JSON.stringify(d));}catch(e){}
    return d;
  }

  function render(){
    if(!data)return;
    const {user,repos,cal}=data;
    const own=repos.filter(r=>!r.fork&&r.name.toLowerCase()!==USER.toLowerCase());
    // stats
    $('gh-repos').textContent=N(user.public_repos);
    $('gh-contrib').textContent=cal&&cal.total?N(cal.total.lastYear):'—';
    const counts={};own.forEach(r=>{if(r.language)counts[r.language]=(counts[r.language]||0)+1;});
    const langs=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
    $('gh-top').textContent=langs[0]?langs[0][0]:'—';
    $('gh-since').textContent=new Intl.DateTimeFormat(loc(),{month:'short',year:'numeric'}).format(new Date(user.created_at));
    $('gh-time').textContent=' · '+T('ghFetched').replace('{t}',ago(new Date(data.t).toISOString()));

    // contribution calendar: 7 rows, one column per week, newest on the right
    const calEl=$('gh-cal');
    if(cal&&cal.contributions){
      const days=cal.contributions,first=new Date(days[0].date+'T00:00:00'),pad=first.getDay();
      const fmt=new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short',year:'numeric'});
      let html='';
      for(let i=0;i<pad;i++)html+='<i class="pad"></i>';
      for(const d of days){
        const tip=T('ghTip').replace('{n}',N(d.count)).replace('{d}',fmt.format(new Date(d.date+'T00:00:00')));
        html+=`<i data-l="${d.level}" title="${esc(tip)}"></i>`;
      }
      calEl.innerHTML=html;
      const sc=calEl.parentElement;sc.scrollLeft=sc.scrollWidth;
    }else calEl.innerHTML='';

    // language mix (by repository count)
    const total=langs.reduce((s,[,n])=>s+n,0)||1;
    $('gh-bar').innerHTML=langs.map(([l,n],i)=>`<i style="width:${(n/total*100).toFixed(2)}%;background:${LANG_COL[i%LANG_COL.length]}" title="${esc(l)}"></i>`).join('');
    $('gh-lang-list').innerHTML=langs.map(([l,n],i)=>`<li><i style="background:${LANG_COL[i%LANG_COL.length]}"></i>${esc(l)} <span>${N(Math.round(n/total*100))}%</span></li>`).join('');

    // recently updated repositories
    $('gh-repo-list').innerHTML=own.slice(0,6).map(r=>`
      <a class="gh-repo spot" href="${esc(r.html_url)}" target="_blank" rel="noopener" data-cursor="GitHub">
        <span class="gh-repo-name">${esc(r.name.replace(/-/g,' '))}</span>
        <span class="gh-repo-desc">${esc(r.description||T('ghNoDesc'))}</span>
        <span class="gh-repo-meta">${r.language?`<span><i style="background:${LANG_COL[Math.max(0,langs.findIndex(x=>x[0]===r.language))%LANG_COL.length]}"></i>${esc(r.language)}</span>`:''}${r.stargazers_count?`<span>★ ${N(r.stargazers_count)}</span>`:''}<span>${esc(T('ghUpdated').replace('{t}',ago(r.pushed_at)))}</span></span>
      </a>`).join('');
  }

  function fail(){
    $('gh-repo-list').innerHTML=`<p class="gh-msg">${esc(T('ghErr'))} <a href="https://github.com/${USER}" target="_blank" rel="noopener">github.com/${USER}</a></p>`;
    document.querySelector('.gh-live')?.classList.add('is-off');
  }

  // fetch only when the section is about to be seen
  let started=false;
  new IntersectionObserver((es,io)=>{
    if(started||!es.some(e=>e.isIntersecting))return;
    started=true;io.disconnect();
    load().then(d=>{data=d;render();}).catch(fail);
  },{rootMargin:'600px 0px'}).observe($('github'));

  document.addEventListener('langchange',render);
})();
