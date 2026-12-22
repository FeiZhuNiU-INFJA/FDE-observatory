// Cue times follow the phrase boundaries in the recorded Doubao tracks.
// Manual exploration keeps the original comparison charts; narration owns the stage only while touring.
(()=>{
  // Keep playback controls above the action so starting on a phone doesn't scroll the film away.
  document.querySelector('.route').after(document.querySelector('.dial .foot'));
  $('speak').textContent='▶ 播放四幕动画';
  const cues=[
    [[0,'客服助手刚办完退款。'],[1.91,'又被要求查一次订单。'],[3.85,'作者在模拟客服台上测到：'],[6.03,'单票成本上升约百分之二十三，'],[8.53,'表现没有改善。'],[9.97,'更贵的是，每次调用工具都让另一个模型来审。'],[13.64,'该保留的是最终验收：'],[15.50,'退款究竟有没有成功？']],
    [[0,'同一个专家，随时可以叫，'],[2.48,'和每单必须叫，是两种设计。'],[5.39,'强制派单时，专家查完，'],[7.90,'主助手还可能再查一次。'],[10.22,'作者测到，单票成本比按需委派'],[12.18,'高约百分之五十五。'],[14.83,'能提供能力，不等于要规定每次都用。']],
    [[0,'最后看一个反例。'],[1.53,'没有系统掐断任务，'],[3.11,'模型只是看见预算快用完，'],[5.15,'就开始写没人接的交班记录。'],[7.46,'十八个班次，每班最后五单。'],[10.02,'低预算组完成了九十单中的三十七单。'],[12.97,'高预算组完成了全部九十单。'],[15.51,'给模型自由，也得给它可信的时间和预算。']]
  ];
  const clamp=x=>Math.max(0,Math.min(1,x)), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  cues.push([[0,'删掉一条规则，怎么知道删对了？'],[2.69,'作者准备了八种问题，'],[4.49,'每次只放进一种。'],[5.85,'先按旧流程处理工单，'],[7.81,'再按审查建议修改，'],[9.53,'重跑同一批工单。'],[10.97,'把两份成绩单摊开：'],[12.73,'平均每单成本下降约百分之二十三，'],[15.69,'准确率上升约零点八个百分点。'],[18.29,'这是人为植入问题的实验。'],[20.39,'换成自己的系统，还得自己测。']]);
  const move=(t,start,len)=>{const x=clamp((t-start)/len);return reduced.matches?(t>=start?1:0):x*x*(3-2*x)};
  const title=(x,y,text,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${text}</text>`;
  const paper=`<path class="ticket" d="M0 0h83v46l-6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -5 3z"/>`;
  const order='A-017'; // Illustrative ID; both stubs must refer to this same order.
  const stub=(id,by)=>`<g id="${id}" opacity="0">
    <path class="ticket" d="M0 0h172v42l-7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -7 3 -7 -3 -11 3z"/>
    ${title(10,17,by)}<path class="rule" d="M8 22h156"/>${title(10,36,`查询凭条  /  ${order}`,'label')}</g>`;
  const deskScene=`${title(14,20,'02  /  订单示例','label')}<text id="dispatch" x="432" y="20" text-anchor="end"></text>
    <path class="rule" d="M14 46H432"/>${title(18,41,'主助手桌')}${title(349,41,'专家桌')}
    <g id="parcel"><rect class="ticket" width="124" height="28" rx="3"/>${title(8,20,`订单  ${order}`)}
      <g id="order-fold"><path class="ticket" d="M0 28h124v25H0z"/><path d="M8 37h44m-44 7h31" stroke="var(--hint)" stroke-width="2"/></g>
      <g id="checked"><rect x="65" y="30" width="55" height="20" rx="2" fill="var(--plate)" stroke="var(--signal)" stroke-width="2"/>${title(70,45,'已核对','label')}</g>
    </g>${stub('expert-copy','01　专家查单')}${stub('lead-copy','02　主助手重查')}
    <g id="finding"><path class="rule" d="M14 174H432"/>${title(21,201,'平均每单成本 · 相对按需委派')}<text id="delta" x="430" y="207" text-anchor="end" class="meter">约 +55%</text></g>`;
  // Each ticket represents one late-shift case; positions are illustrative, not a shift-by-shift breakdown.
  const tickets=(n,color)=>Array.from({length:n},(_,i)=>`<rect x="${(i%15)*12}" y="${82+Math.floor(i/15)*9}" width="9" height="6" rx="1" fill="var(--${color})"/>`).join('');
  const ledger=(id,x,budget,n)=>`<g transform="translate(${x} 0)">
    ${title(0,69,budget+' token / 班')}${tickets(90,'mesh')}<g id="${id}">${tickets(n,'signal')}
    ${title(0,171,`${n} / 90`,'meter')}${title(0,191,'末段已解决工单','label')}</g></g>`;
  const shiftScene=`${title(14,21,'03  /  交班前的最后五单','label')}
    <g id="shiftDesk">${title(18,50,'预算提示 · 6,000 token / 班')}<rect x="228" y="37" width="193" height="12" fill="var(--mesh)"/><rect id="fuel" x="228" y="37" height="12" class="fill"/>
    <path class="rule" d="M18 64H427"/>${title(21,86,'待办工单')}${title(309,86,'交接处')}
    <path class="ticket" d="M24 108h105v45H24zM20 103h105v45H20z"/><g id="pending"><rect x="16" y="98" width="105" height="45" rx="2" class="ticket"/>${title(25,127,'下一单 →')}</g>
    <path class="rule" d="M138 140H289"/><g id="handoff"><rect class="ticket" width="90" height="48" rx="2"/>${title(8,19,'交班记录')}<path id="writing" d="M9 28h69m-69 8h44" fill="none" stroke="var(--signal)" stroke-width="2" pathLength="1" stroke-dasharray="1 1"/></g>
    <path d="M298 139l5 16h105l8-16" fill="none" stroke="var(--signal)" stroke-width="3"/><text id="receiver" x="302" y="177">无人接手</text>
    <g id="openDesk"><circle cx="24" cy="198" r="8" class="ticket"/><path d="m20 198 3 3 5-7" fill="none" stroke="var(--signal)" stroke-width="2"/>${title(38,203,'系统仍允许继续处理')}</g></g>
    <g id="shiftResults">${title(14,45,'18 个班次 × 每班最后 5 单 = 每组 90 单','label')}<path class="rule" d="M222 58v134"/>
    ${ledger('lowLedger',18,'6,000',37)}${ledger('highLedger',245,'40,000',90)}
    <text id="shiftLesson" x="18" y="211" class="label">倒计时改变了收工时机；两组都没有强制截断。</text></g>`;
  const auditScene=`${title(14,21,'04  /  规则审查实验室','label')}
    <g id="auditBench">${title(16,54,'审查台')}<path class="rule" d="M16 65H430"/>
    <g id="auditRack">${Array.from({length:8},(_,i)=>`<g transform="translate(${17+52*i} 76)"><rect class="ticket" width="46" height="31" rx="2"/>${title(6,20,(i<5?'词 ':'架 ')+(i<5?i+1:i-4),'label')}</g>`).join('')}</g>
    <g id="auditFlag"><path d="M39 110l-5 7h10z" class="fill"/>${title(15,136,'本轮只测一种','label')}</g>
    <path class="rule" d="M27 176H407"/><g id="auditBatch"><rect class="ticket" width="105" height="34" rx="3"/>${title(9,22,'同一批工单')}</g>
    <text id="auditAction" x="428" y="204" text-anchor="end"></text></g>
    <g id="auditSheets"><g id="auditA"><rect x="14" y="47" width="201" height="132" class="ticket"/>${title(25,73,'成绩单 A  /  审查前','label')}${title(25,112,'成本指数　100')}${title(25,153,'准确率　作对照')}</g>
    <g id="auditB"><rect x="231" y="47" width="201" height="132" class="ticket"/>${title(243,73,'成绩单 B  /  修正后','label')}<g id="auditCost">${title(243,115,'约 77','meter')}${title(341,112,'成本 −23%','label')}</g><g id="auditScore">${title(243,156,'准确率 +0.8 个百分点')}</g></g>
    <g id="auditLimit">${title(18,204,'八种人工植入问题的平均结果，不是生产收益承诺。','label')}</g></g>`;
  const scene=[
    `${title(18,25,'01  /  退款工单流转','label')}<path class="rule" d="M48 99H323"/><g id="runner">${paper}${title(11,26,'退款单')}</g>${title(18,133,'已退款')}${title(167,133,'再查单')}${title(320,133,'核对结果')}<path class="rule" d="M18 152H428"/>${title(18,185,'单票成本指数')}<rect x="148" y="166" width="110" height="15" fill="var(--mesh)"/><rect id="premium" x="258" y="166" height="15" class="fill"/><text id="cost" x="395" y="187" text-anchor="middle" class="meter"></text>`,
    deskScene,
    shiftScene,auditScene
  ];
  let touring=false,raf=0,lastScene=-1,lastCue=-1;
  function frame(){
    if(!touring)return;
    const t=a.currentTime;
    if(lastScene!==k||!$('viz').querySelector('.film')){
      $('viz').innerHTML=`<svg class="film" viewBox="0 0 446 218" role="img" aria-label="${qs[k]}">${scene[k]}</svg>`;
      lastScene=k;lastCue=-1;
    }
    const cue=cues[k].reduce((last,c,i)=>t>=c[0]?i:last,0);
    if(cue!==lastCue){
      lastCue=cue;$('result').textContent=cues[k][cue][1];$('viz').dataset.beat=`${k}:${cue}`;
      const selected=k===0?(t>=13.64?-1:t>=9.97?1:0):k===1?(t>=2.48&&t<14.83?1:0):k===2?(t>=12.97?1:0):(t>=15.69?1:t>=12.73?0:-1);
      [...$('choices').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
    }
    if(k===0){
      const x=18+151*move(t,1.91,1.6)+151*move(t,13.64,1.65);
      $('runner').setAttribute('transform',`translate(${x} 52)`);
      const premium=23*move(t,6.03,1.45)+66*move(t,9.97,1.55);
      $('premium').setAttribute('width',premium*1.1);$('cost').textContent=t>=13.64?'验收':Math.round(100+premium);
      $('cost').style.fontSize=t>=13.64?'22px':'';
      $('premium').setAttribute('opacity',t>=13.64?.25:1);
    }else if(k===1){
      const out=move(t,2.48,1.7),back=move(t,7.90,.75);
      const open=move(t,5.39,.48)-move(t,7.52,.32)+move(t,8.66,.48);
      $('parcel').setAttribute('transform',`translate(${23+275*(out-back)} 52)`);
      $('order-fold').setAttribute('transform',`translate(0 28) scale(1 ${open}) translate(0 -28)`);
      const stamp=move(t,6.16,.26);
      $('checked').setAttribute('opacity',stamp*open);
      $('checked').setAttribute('transform',`translate(${92*(1-stamp)*-.5} ${40*(1-stamp)*-.5}) scale(${1+(1-stamp)*.5}) rotate(-6 92 40)`);
      for(const [id,x,start] of [['expert-copy',249,6.73],['lead-copy',24,9.35]]){
        const f=move(t,start,.55);$(id).setAttribute('opacity',f);
        $(id).setAttribute('transform',`translate(${x} ${119-15*(1-f)}) rotate(${(1-f)*-5} 86 0)`);
      }
      $('dispatch').textContent=t<2.48?'专家可按需协助':t<5.39?'每单必须派给专家':t<7.9?'专家打开订单核对':t<10.22?'主助手又打开同一单':t<14.83?'同一单，两张查询凭条':'是否派单，按需决定';
      $('finding').setAttribute('opacity',move(t,12.18,.32));
    }else if(k===2){
      const low=move(t,3.11,1.65),drop=move(t,6.24,.63),cut=move(t,7.46,.35);
      $('fuel').setAttribute('width',160-150*low);
      $('pending').setAttribute('transform',`translate(${27*move(t,.4,.8)*(1-move(t,4.7,.46))} 0)`);
      $('openDesk').setAttribute('opacity',move(t,1.53,.25));
      $('handoff').setAttribute('opacity',move(t,5.15,.2));
      $('handoff').setAttribute('transform',`translate(${155+153*drop} ${90+12*drop}) rotate(${-4*drop} 45 24)`);
      $('writing').setAttribute('stroke-dashoffset',1-move(t,5.38,.82));
      $('receiver').setAttribute('opacity',move(t,6.82,.25));
      $('shiftDesk').setAttribute('opacity',1-cut);$('shiftResults').setAttribute('opacity',cut);
      $('lowLedger').setAttribute('opacity',move(t,10.02,.42));
      $('highLedger').setAttribute('opacity',move(t,12.97,.42));
      $('shiftLesson').setAttribute('opacity',move(t,15.51,.35));
    }else if(k===3){
      const cut=move(t,10.97,.65);
      $('auditBench').setAttribute('opacity',1-cut);
      $('auditRack').setAttribute('opacity',move(t,2.69,.4));
      $('auditFlag').setAttribute('opacity',move(t,4.49,.22));
      $('auditBatch').setAttribute('transform',`translate(${18+280*(move(t,5.85,1.25)-move(t,7.81,.75)+move(t,9.53,.9))} 151)`);
      $('auditAction').textContent=t<2.69?'待测：这条规则要不要留？':t<5.85?'5 种提示词问题，3 种框架问题':t<7.81?'第一次运行 · 记录基线':t<9.53?'修改规则 · 放回同批工单':'第二次运行 · 记录新结果';
      $('auditSheets').setAttribute('opacity',cut);
      $('auditA').setAttribute('transform',`translate(${90*(1-cut)} 0)`);$('auditB').setAttribute('transform',`translate(${-90*(1-cut)} 0)`);
      $('auditCost').setAttribute('opacity',move(t,12.73,.55));
      $('auditScore').setAttribute('opacity',move(t,15.69,.55));
      $('auditLimit').setAttribute('opacity',move(t,18.29,.35));
    }
  }
  function loop(){frame();if(!a.paused&&!a.ended)raf=requestAnimationFrame(loop)}
  function stop(){cancelAnimationFrame(raf)}
  function explore(){stop();touring=false;lastScene=-1;delete $('viz').dataset.beat}
  a.addEventListener('playing',()=>{stop();touring=true;loop()});
  a.addEventListener('pause',()=>{stop();frame()});
  $('speak').addEventListener('click',()=>{if(a.paused){stop();frame()}});
  a.addEventListener('seeked',frame);
  a.addEventListener('timeupdate',frame);
  // Reset before the original button handlers replace the chart or audio source.
  for(const el of [$('choices'),$('slip-toggle'),document.querySelector('.route'),$('prev'),$('next')])
    el.addEventListener('click',explore,true);
  a.addEventListener('loadstart',explore);
})();
