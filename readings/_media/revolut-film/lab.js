(() => {
  const $=id=>document.getElementById(id), audio=$('voice');
  const chapters=[
    ['十个人，真的变成两个人了吗？','TEAM / 编制对照','访谈自述',2096,'34:56',7.896],
    ['下一笔资源，投给哪一组？','PORTFOLIO / 同龄毛利排名','按访谈规则示意',1136,'18:56',9.48],
    ['一笔旅行交易，怎样变成推荐？','SIGNAL / 推荐信号','按访谈逻辑重绘',1212,'20:12',11.472],
    ['代码写完了，为什么还没交付？','DELIVERY / 交接闸门','流程示意 · 验收为本文补充',2096,'34:56',11.472],
    ['缩短哪一段，初审才会更快？','CLOCK / 合同初审','本文假设 · 非公司实测',2115,'35:15',9.48]
  ];
  const choices=[['原有团队','两人设想','核对现状'],null,['交易','候选','情境判断'],['写完代码','等待权限','等待交接','完成验收'],null];
  const starts=[0,17.806042,40.388083,62.754125,85.888167];
  let page=0,states=[0,1,0,0,0],work=10,wait=90,lastCue=-1,version=0;
  const signal='var(--signal)', faded='var(--wire)', trace='var(--trace)', mesh='var(--mesh)';
  const tx=(x,y,t,cls='',anchor='start')=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${t}</text>`;
  const path=(d,cls='wire')=>`<path d="${d}" class="${cls}"/>`;
  const circle=(x,y,r,c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c}" ${extra}/>`;
  const rect=(x,y,w,h,c,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${c}"/>`;
  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  const frame=(body,alt)=>`<svg viewBox="0 0 600 240" role="img" aria-label="${alt}">${body}</svg>`;
  const person=(x,y,on)=>group(x,y,`<g class="${on?'signal':'ghost'}" opacity="${on?1:.28}"><circle cy="-9" r="7" fill="currentColor"/><path d="M-13 13 Q-13 -2 0 -2 Q13 -2 13 13Z" fill="currentColor"/></g>`);
  function team(k){
    let body=tx(22,36,'人员席位','micro')+path('M22 48H346 M374 25V210')+tx(394,39,'编制读数','micro');
    for(let i=0;i<10;i++)body+=person(48+(i%5)*65,95+Math.floor(i/5)*63,k!==1||i<2);
    body+=tx(398,125,k===1?'2 ?':'≈10','large')+tx(399,169,['原有小团队','仅为能力设想','仍用原有框架'][k])+tx(24,217,k===1?'淡色席位：假设减少，并非实际裁员':'每个席位代表一人；人数为约数','micro');
    return [body,['先看基线：一项新产品，通常由约十人的团队试出来。','如果一人能跨多个专业，两人也许够用；这一步仍是假设。','问到实际组队，Nik 回答：还没有缩小。'][k]];
  }
  function portfolio(rank){
    let body=tx(19,28,'同一上线月龄 · 毛利由高到低 →','micro');
    for(let i=0;i<100;i++){
      const x=27+(i%20)*18,y=61+Math.floor(i/20)*27;
      body+=circle(x,y,i+1===rank?7.5:4.5,i<25?signal:i<75?faded:trace);
      if(i+1===rank)body+=`<circle cx="${x}" cy="${y}" r="11" fill="none" style="stroke:var(--ink);stroke-width:2"/>`;
    }
    const verdict=rank<=25?'扩团队':rank<=75?'视情况保留':'移走资源';
    body+=path('M396 26V207')+tx(415,56,'示意排名','micro')+tx(413,131,`#${rank}`,'large')+tx(417,175,verdict)+tx(20,217,'100 个点用于表示百分位，非逐项经营数据','micro');
    return [body,rank<=25?'前 25%：比较同龄产品的毛利，再决定加码。':rank<=75?'中间 50%：不自动扩张，也不自动退出。':'后 25%：移走新增投入，不等于关停客户已在用的服务。'];
  }
  function recommend(k){
    let b=tx(18,122,'交易信号')+path('M106 117H236','lit');
    b+=tx(206,30,'客户情境','micro')+path('M292 25H446 Q508 25 508 64',k===2?'lit':'wire');
    b+=tx(206,180,'产品目录','micro')+path('M292 175H446 Q508 175 508 169',k===2?'lit':'wire');
    b+=`<path d="M236 68L327 92V145L236 160Z" class="plate"/>`+tx(280,122,'筛选','','middle');
    b+=path('M327 117H380',k>=1?'lit':'wire')+circle(390,117,9,k>=1?signal:faded)+tx(389,157,'eSIM 候选','micro','middle')+path('M400 117H460',k===2?'lit':'wire');
    b+=`<path d="M508 65L558 117L508 169L458 117Z" class="plate"/>`+tx(508,123,'判断','','middle')+tx(299,217,['能看到交易，不等于能看到完整账单','机器学习列出可能适合的产品','语言模型结合当下情境；权重未披露'][k],'micro','middle');
    return [b,['输入：旅行中的交易提供线索，不能直接证明客户需要流量卡。','候选：传统模型先缩小范围。候选不等于已经推送。','取舍：成交可能性、毛利和打扰成本要一起看。'][k]];
  }
  function gates(k){
    const xs=[64,220,377,536], names=['开发完成','系统权限','专业交接','交付验收'];
    let b=path('M48 122H555')+(k?path(`M64 122H${xs[k]}`,'lit'):'')+tx(24,30,'任务流向 →','micro');
    xs.forEach((x,i)=>{b+=tx(x,72,names[i],'','middle');
      if(i===1||i===2)b+=rect(x-7,87,14,70,i===k?trace:i<k?mesh:faded,3);
      else b+=circle(x,122,16,i<=k?signal:mesh);
      b+=tx(x,185,i<k?'已通过':i===k?(i===3?'已验收':'任务位置'):'待通过','micro','middle');});
    b+=`<g class="reveal-part">${circle(xs[k]-(k===1||k===2?23:0),122,7,trace)}</g>`;
    return [b,['代码生成更快，只改变了第一段。','没有对应系统的权限，任务停在访问闸门前。','拿到权限之后，还可能要等其他专业角色接手。','本文建议：在验收点停表，同时检查质量和返工。'][k]];
  }
  function clock(){
    const sum=work+wait,scale=2.65,x=145;
    let b=tx(18,39,'收件','micro')+tx(542,39,'完成初审','micro','end')+path('M145 41H543');
    for(let i=0;i<=150;i+=30){const p=x+i*scale;b+=path(`M${p} 46V200`)+tx(p,220,String(i),'micro','middle');}
    b+=tx(20,101,'原来 150')+rect(x,78,60*scale,29,signal,3)+rect(x+60*scale,78,90*scale,29,faded,3);
    b+=tx(20,167,`现在 ${sum}`)+rect(x,145,work*scale,29,signal,3)+rect(x+work*scale,145,wait*scale,29,faded,3);
    b+=`<path d="M${x+sum*scale} 135v48" style="stroke:${trace};stroke-width:3"/>`+tx(580,220,'分','micro','end');
    return [b,`整理 ${work} + 等待与复核 ${wait} = ${sum} 分钟　·　比原来省 ${150-sum} 分钟`];
  }
  const renders=[team,portfolio,recommend,gates,clock];
  function draw(){
    const k=states[page],[b,msg]=renders[page](k);
    $('viz').innerHTML=frame(b,msg);$('result').textContent=msg;
    document.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.choice)===k));
    if(page===1){$('rank').value=k;$('rankval').textContent=k;}
    if(page===4){for(const [id,v] of [['work',work],['wait',wait]]){$(id).value=v;$(id+'val').textContent=v;}}
  }
  const slider=(id,name,v,min,max)=>`<label>${name} <input id="${id}" type="range" min="${min}" max="${max}" value="${v}"><b id="${id}val">${v}</b></label>`;
  function change(i){
    page=i;lastCue=-1;
    const [title,eng,basis,start,time]=chapters[i];
    $('question').textContent=title;$('index').textContent=`0${i+1} / 05　${eng}`;$('basis').textContent=basis;
    $('evidence').href=`https://www.youtube.com/watch?v=-NARhJ7jAj4&t=${start}s`;$('evidence').textContent=(i===4?'建议依据 ':'访谈 ')+time+' ↗';
    document.querySelectorAll('[data-scene]').forEach((el,k)=>el.setAttribute('aria-current',k===i));
    $('ctrl').innerHTML=choices[i]?`<div class="choices">${choices[i].map((v,k)=>`<button data-choice="${k}">${v}</button>`).join('')}</div>`:`<div class="adjust">${i===1?slider('rank','试选排名',states[1],1,100):slider('work','整理（分）',work,0,60)+slider('wait','等待与复核（分）',wait,0,90)}</div>`;
    $('prev').disabled=i===0;$('next').disabled=i===4;draw();
  }
  $('ctrl').onclick=e=>{const b=e.target.closest('[data-choice]');if(b){audio.pause();states[page]=Number(b.dataset.choice);draw();}};
  $('ctrl').oninput=e=>{audio.pause();const v=Number(e.target.value);if(e.target.id==='work')work=v;else if(e.target.id==='wait')wait=v;else states[1]=v;draw();};
  // One local media stream: crossing a scene never reloads or pauses the audio.
  // A blob also supports instant chapter seeks on static servers without byte ranges.
  const url='_media/revolut-film/tour.mp3';
  const ready=(async()=>{try{
    if(location.protocol==='file:'){audio.src=url;return;}
    const r=await fetch(url);if(!r.ok)throw Error();audio.src=URL.createObjectURL(await r.blob());
  }catch{audio.src=url;}})();
  async function jump(i){
    if(i<0||i>=starts.length)return;
    const id=++version;change(i);await ready;if(id!==version)return;
    audio.currentTime=starts[i]+.001; $('speak').textContent=audio.paused?'▶ 从这里连播':'Ⅱ 暂停';
  }
  document.querySelectorAll('[data-scene]').forEach((b,i)=>b.onclick=()=>jump(i));
  $('prev').onclick=()=>jump(page-1);$('next').onclick=()=>jump(page+1);
  $('speak').onclick=async()=>{if(!audio.paused){audio.pause();return;}const id=version;lastCue=-1;await ready;if(id!==version)return;try{if(audio.ended){audio.currentTime=0;change(0);}await audio.play();}catch{if(version===id)$('speak').textContent='重试旁白';}};
  audio.onplay=()=>$('speak').textContent='Ⅱ 暂停';
  audio.onpause=()=>$('speak').textContent=audio.currentTime>0?'▶ 继续':'▶ 听讲解';
  audio.onended=()=>{$('speak').textContent='↻ 从头连播';$('progress').style.width='100%';};
  audio.ontimeupdate=()=>{
    if(audio.paused||!Number.isFinite(audio.duration))return;
    const time=audio.currentTime,i=starts.reduce((scene,start,k)=>time>=start?k:scene,0);
    if(i!==page)change(i);
    const t=time-starts[i],split=chapters[page][5];$('progress').style.width=`${100*time/audio.duration}%`;
    const cue=([[0,4.5,split+4],[0,split,split+5,split+9],[0,5,split],[0,3,6,split+5],[0,split]][page]).filter(n=>t>=n).length-1;
    if(cue===lastCue)return;lastCue=cue;
    if(page===1||page===4)return; // Their rank and duration follow the continuous audio-driven interpolation below.
    states[page]=cue;
    draw();
  };
  // The narrated tour animates the actual plotted quantities; exploration still uses exact final states.
  const less=matchMedia('(prefers-reduced-motion:reduce)');let anim=0;
  function animate(){
    if(audio.paused||audio.ended)return;
    const t=audio.currentTime-starts[page],split=chapters[page][5];
    if(page===4){
      const f=less.matches?Number(t>=split):Math.max(0,Math.min(1,(t-split)/1.25));
      const v=Math.round(60-50*f);if(work!==v){work=v;wait=90;draw();}
    }else if(page===1){
      // Slide the selected product between the illustrative percentile groups.
      const marks=[0,split+5,split+9],positions=[50,10,90];let i=marks.findLastIndex(v=>t>=v);if(i<0)i=0;
      const f=less.matches?1:Math.max(0,Math.min(1,(t-marks[i])/.9));
      const v=Math.round(positions[Math.max(0,i-1)]+(positions[i]-positions[Math.max(0,i-1)])*f);
      if(states[1]!==v){states[1]=v;draw();}
    }else if(page===0&&!less.matches&&t>=4.5&&t<split+4){
      $('viz').querySelectorAll('g.ghost').forEach((g,i)=>g.setAttribute('opacity',1-.72*Math.max(0,Math.min(1,(t-4.5-i*.09)/.5))));
    }
    anim=requestAnimationFrame(animate);
  }
  audio.addEventListener('playing',()=>{cancelAnimationFrame(anim);animate()});
  audio.addEventListener('pause',()=>cancelAnimationFrame(anim));
  change(0);
})();
