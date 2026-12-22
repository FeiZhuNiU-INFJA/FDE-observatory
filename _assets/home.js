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
    const fan=$('fan'), n=pages.length, num=i=>String(i).padStart(2,'0');
    const wrap=i=>((i%n)+n)%n, reduce=matchMedia('(prefers-reduced-motion:reduce)');
    const cards=pages.map((d,i)=>{
      const a=document.createElement('a'), title=document.createElement('h2');
      a.className='fan-card';a.href=d.path;a.draggable=false;title.textContent=d.title;
      a.append(span('card-edition',`${i?'近期收录':'最新收录'}　/　${d.date}`),
        title,span('card-meta',[labels[d.g],...(d.tags||[])].join(' · ')),
        span('card-foot',`阅读文章 ↗`),span('card-no',num(i+1)));
      return a;
    });
    fan.replaceChildren(...cards);
    let position=0,target=0,frame=0,drag=null,blockClick=false;
    function paint(){
      const gap=Math.min(165,fan.clientWidth*.17);
      cards.forEach((a,i)=>{
        const offset=wrap(i-position+n/2)-n/2, dist=Math.abs(offset);
        a.style.transform=`translate(${offset*gap}px,${dist*dist*11}px) rotate(${offset*10}deg) scale(${1-Math.min(dist,3)*.065})`;
        a.style.zIndex=Math.round(100-dist*20);
        a.style.setProperty('--card-veil',Math.min(.8,dist*.34));
        a.style.opacity=Math.max(0,Math.min(1,(2.7-dist)*2));
        a.style.pointerEvents=dist>2.5?'none':'';
      });
    }
    function settle(next){
      target=next;const active=wrap(next), hadFocus=cards.includes(document.activeElement);
      cards.forEach((a,i)=>{a.tabIndex=i===active?0:-1;a.setAttribute('aria-hidden',String(i!==active))});
      if(hadFocus)cards[active].focus({preventScroll:true});
      $('page-count').textContent=`${num(active+1)} / ${num(n)}`;
      cancelAnimationFrame(frame);
      const from=position,t0=performance.now();
      function tick(t){
        const f=reduce.matches?1:Math.min(1,(t-t0)/360);
        position=from+(next-from)*(1-(1-f)**3);paint();
        if(f<1)frame=requestAnimationFrame(tick);
      }
      if(from===next)paint();else frame=requestAnimationFrame(tick);
    }
    settle(0);$('pager').hidden=n<2;
    new ResizeObserver(paint).observe(fan);
    const step=d=>{if(!drag)settle(target+d)};
    $('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
    fan.parentNode.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};
    fan.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||n<2)return;
      blockClick=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,origin:position,moved:false};
    };
    fan.onpointermove=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=e.clientX-drag.x;
      if(!drag.moved){
        if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;
        cancelAnimationFrame(frame);drag.origin=position;drag.moved=true;
        fan.setPointerCapture(e.pointerId);fan.classList.add('dragging');
      }
      position=drag.origin-dx/Math.min(235,fan.clientWidth*.42);paint();
    };
    function release(e){
      if(!drag||drag.id!==e.pointerId)return;
      const {moved,origin}=drag;drag=null;fan.classList.remove('dragging');
      if(!moved)return;
      blockClick=true;
      const delta=position-origin;
      settle(e.type==='pointercancel'?target:Math.round(position+(Math.abs(delta)>.18?Math.sign(delta)*.32:0)));
    }
    fan.onpointerup=fan.onpointercancel=release;
    fan.onlostpointercapture=e=>{if(e.target===fan)release(e)};
    fan.onpointerleave=()=>{if(drag&&!drag.moved)drag=null};
    fan.onclick=e=>{
      const i=cards.indexOf(e.target.closest('.fan-card'));
      if(blockClick&&e.detail){blockClick=false;e.preventDefault();return}
      if(i>=0&&i!==wrap(target)){e.preventDefault();step(wrap(i-target+n/2)-n/2)}
    };
    let wheelTime=-Infinity,lastStep=-Infinity,wheelSum=0,direction=0;
    const album=fan.closest('.album');
    album.addEventListener('wheel',e=>{
      if(n<2||drag||e.ctrlKey||e.metaKey||!e.cancelable)return;
      const unit=e.deltaMode===1?16:e.deltaMode===2?album.clientHeight:1;
      const delta=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*unit;
      if(!delta)return;
      e.preventDefault();
      const now=e.timeStamp,sign=Math.sign(delta);
      if(now-wheelTime>160||sign!==direction){wheelSum=0;lastStep=-Infinity}
      wheelTime=now;direction=sign;
      if(now-lastStep<350)return;
      wheelSum+=delta;
      if(Math.abs(wheelSum)>=24){step(sign);lastStep=now;wheelSum=0}
    },{passive:false});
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
