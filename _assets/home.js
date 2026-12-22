(() => {
  const $=id=>document.getElementById(id), q=$('query'),aud=$('audience'),period=$('period');
  const labels={insights:'前沿洞察',frontier:'厂商信号',readings:'阅读材料',oss:'开源拆解',legacy:'归档'};
  const audience={cross:'跨市场',tob:'ToB',toc:'ToC'};
  let docs=[],group='all',limit=8;
  $('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('site-theme',next)}catch{}};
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
  function mountAlbum(pages){
    if(!pages.length)return;
    const spread=$('spread'), album=spread.closest('.album');
    let page=0, overlay=null, start=null;
    const num=n=>String(n).padStart(2,'0');
    function draw(){
      const d=pages[page];
      $('folio').textContent=num(page+1);
      $('cover-label').textContent=page?'近期收录':'最新收录';
      $('cover-title').textContent=d.title;
      $('cover-date').textContent=d.date;
      $('cover-meta').textContent=[labels[d.g],...(d.tags||[])].join(' · ');
      $('cover-link').href=d.path;
      $('cover-link').textContent='阅读文章 ↗';
      $('page-count').textContent=`${num(page+1)} / ${num(pages.length)}`;
      $('previous').disabled=!page;
      $('next').disabled=page===pages.length-1;
    }
    function turn(step){
      if(page+step<0||page+step>=pages.length)return;
      overlay?.remove();
      const wide=matchMedia('(min-width:681px)').matches;
      const left=wide&&step<0;
      const clone=selector=>{
        const el=spread.querySelector(selector).cloneNode(true);
        el.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
        return el;
      };
      const old=clone(left?'.jacket':'.leaf');
      const focused=document.activeElement;
      page+=step;draw();
      if(focused.disabled)(step>0?$('previous'):$('next')).focus({preventScroll:true});
      if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      const sheet=document.createElement('div');
      sheet.className=`sheet ${left?'from-left':'from-right'}${!wide&&step<0?' returning':''}`;
      sheet.setAttribute('aria-hidden','true');sheet.inert=true;
      old.classList.add('face');sheet.append(old);
      if(wide){const back=clone(left?'.leaf':'.jacket');back.classList.add('face','verso');sheet.append(back)}
      spread.append(sheet);overlay=sheet;
      sheet.addEventListener('animationend',()=>sheet.remove(),{once:true});
    }
    draw();$('pager').hidden=pages.length<2;
    $('previous').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
    album.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}};
    spread.onpointerdown=e=>{start=e.isPrimary&&e.pointerType!=='mouse'&&!e.target.closest('a')?[e.clientX,e.clientY]:null};
    spread.onpointercancel=()=>{start=null};
    spread.onpointerup=e=>{if(!start||!e.isPrimary)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))turn(dx<0?1:-1)};
  }
  function load(m){
    docs=Object.entries({insights:'insights',frontier_deep:'frontier',frontier_digest:'frontier',readings:'readings',oss:'oss',legacy:'legacy'}).flatMap(([key,g])=>(m[key]||[]).map(d=>({...d,g,period:d.date?.slice(0,7),search:[d.title,d.path,labels[g],d.category,d.audience,audience[d.audience],d.status,d.extra?.vendor,...(d.tags||[])].join(' ').toLowerCase()}))).sort((a,b)=>dateKey(b.date).localeCompare(dateKey(a.date)));
    mountAlbum(docs.slice(0,6));
    for(const el of document.querySelectorAll('[data-count]'))el.textContent=docs.filter(d=>d.g===el.dataset.count).length;
    for(const p of [...new Set(docs.map(d=>d.period).filter(Boolean))])period.add(new Option(p,p));
    render();
  }
  async function init(){if(location.protocol==='file:'){const s=document.createElement('script');s.src='_assets/home-index.js';s.onload=()=>load(window.FDE_HOME_INDEX);s.onerror=()=>{$('summary').textContent='离线索引未找到，请从四个板块进入。'};document.head.append(s);return}
    for(const url of ['_manifest.json','_assets/manifest.json'])try{const r=await fetch(url);if(!r.ok)continue;const m=await r.json();if(Array.isArray(m.insights)){load(m);return}}catch{}
    $('summary').textContent='文库索引暂时无法读取，请从上方四个板块进入。';}
  init();
})();
