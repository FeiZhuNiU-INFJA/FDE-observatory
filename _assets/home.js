(() => {
  const $=id=>document.getElementById(id), q=$('query'),aud=$('audience'),period=$('period');
  const labels={insights:'前沿洞察',frontier:'厂商信号',readings:'阅读材料',oss:'开源拆解',legacy:'归档'};
  const audience={cross:'跨市场',tob:'ToB',toc:'ToC'};
  let docs=[],group='all',limit=8;
  $('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('site-theme',next)}catch{}};
  $('work').oninput=e=>{const n=Number(e.target.value);e.target.setAttribute('aria-valuetext',`${n} 分钟`);$('total').textContent=n+90;$('work-num').textContent=`${n} min`;$('saving').value=`省 ${60-n} 分钟`;$('arc').setAttribute('stroke-dasharray',`${n} ${150-n}`);$('clock').setAttribute('aria-label',`整理 ${n} 分钟，加等待与复核 90 分钟，共 ${90+n} 分钟`);};
  function span(cls,t){const s=document.createElement('span');s.className=cls;s.textContent=t;return s}
  function dateKey(s){return (s||'').replace(/-Q([1-4])$/,(_,n)=>'-'+String((n-1)*3+1).padStart(2,'0'))}
  function render(){
    const words=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const results=docs.filter(d=>(group==='all'||d.g===group)&&(!aud.value||d.audience===aud.value)&&(!period.value||d.period===period.value)&&words.every(k=>d.search.includes(k)));
    const fragment=document.createDocumentFragment();
    for(const d of results.slice(0,limit)){
      const li=document.createElement('li'),a=document.createElement('a');a.className='row-link';a.href=d.path;
      const badges=[d.extra?.timing&&`时机：${d.extra.timing}`,d.extra?.confidence&&`信心：${d.extra.confidence}`].filter(Boolean);
      a.append(span('row-date',d.date),span('row-kind',labels[d.g]),span('row-title',d.title),span('row-meta',badges.join('　')),span('row-arrow','↗'));li.append(a);fragment.append(li);
    }
    if(!results.length){const li=document.createElement('li');li.className='empty';li.textContent='没有匹配的文章。可以减少筛选条件，或换一个关键词。';fragment.append(li)}
    $('shelf').replaceChildren(fragment);$('summary').textContent=`显示 ${Math.min(limit,results.length)} / ${results.length} 篇`;$('more').hidden=limit>=results.length;
    $('clear').hidden=!(words.length||aud.value||period.value||group!=='all');
    document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g===group)));
  }
  const update=()=>{limit=8;render()};
  $('groups').onclick=e=>{const b=e.target.closest('[data-g]');if(b){group=b.dataset.g;update()}};
  q.oninput=update;aud.onchange=update;period.onchange=update;$('more').onclick=()=>{limit+=12;render()};
  $('clear').onclick=()=>{group='all';aud.value=period.value=q.value='';update();q.focus()};
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
  function load(m){
    docs=Object.entries({insights:'insights',frontier_deep:'frontier',frontier_digest:'frontier',readings:'readings',oss:'oss',legacy:'legacy'}).flatMap(([key,g])=>(m[key]||[]).map(d=>({...d,g,period:d.date?.slice(0,7),search:[d.title,d.path,labels[g],d.category,d.audience,audience[d.audience],d.status,d.extra?.vendor,...(d.tags||[])].join(' ').toLowerCase()}))).sort((a,b)=>dateKey(b.date).localeCompare(dateKey(a.date)));
    for(const el of document.querySelectorAll('[data-count]'))el.textContent=docs.filter(d=>d.g===el.dataset.count).length;
    for(const p of [...new Set(docs.map(d=>d.period).filter(Boolean))])period.add(new Option(p,p));
    render();
  }
  async function init(){if(location.protocol==='file:'){const s=document.createElement('script');s.src='_assets/home-index.js';s.onload=()=>load(window.FDE_HOME_INDEX);s.onerror=()=>{$('summary').textContent='离线索引未找到，请从四个板块进入。'};document.head.append(s);return}
    for(const url of ['_manifest.json','_assets/manifest.json'])try{const r=await fetch(url);if(!r.ok)continue;const m=await r.json();if(Array.isArray(m.insights)){load(m);return}}catch{}
    $('summary').textContent='文库索引暂时无法读取，请从上方四个板块进入。';}
  init();
})();
