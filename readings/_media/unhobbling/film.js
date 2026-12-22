// Cue times follow the phrase boundaries in the three recorded Doubao tracks.
// Manual exploration keeps the original comparison charts; narration owns the stage only while touring.
(()=>{
  // Keep playback controls above the action so starting on a phone doesn't scroll the film away.
  document.querySelector('.route').after(document.querySelector('.dial .foot'));
  $('speak').textContent='▶ 播放三幕动画';
  const cues=[
    [[0,'客服助手刚办完退款。'],[1.91,'又被要求查一次订单。'],[3.85,'作者在模拟客服台上测到：'],[6.03,'单票成本上升约百分之二十三，'],[8.53,'表现没有改善。'],[9.97,'更贵的是，每次调用工具都让另一个模型来审。'],[13.64,'该保留的是最终验收：'],[15.50,'退款究竟有没有成功？']],
    [[0,'同一个专家，随时可以叫，'],[2.48,'和每单必须叫，是两种设计。'],[5.39,'强制派单时，专家查完，'],[7.90,'主助手还可能再查一次。'],[10.22,'作者测到，单票成本比按需委派'],[12.18,'高约百分之五十五。'],[14.83,'能提供能力，不等于要规定每次都用。']],
    [[0,'最后看一个反例。'],[1.53,'没有系统掐断任务，'],[3.11,'模型只是看见预算快用完，'],[5.15,'就开始写没人接的交班记录。'],[7.46,'十八个班次，每班最后五单。'],[10.02,'低预算组完成了九十单中的三十七单。'],[12.97,'高预算组完成了全部九十单。'],[15.51,'给模型自由，也得给它可信的时间和预算。']]
  ];
  const clamp=x=>Math.max(0,Math.min(1,x)), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const move=(t,start,len)=>{const x=clamp((t-start)/len);return reduced.matches?(t>=start?1:0):x*x*(3-2*x)};
  const title=(x,y,text,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${text}</text>`;
  const paper=`<path class="ticket" d="M0 0h83v46l-6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -6 3 -6 -3 -5 3z"/>`;
  const scene=[
    `${title(18,25,'01  /  退款工单流转','label')}<path class="rule" d="M48 99H323"/><g id="runner">${paper}${title(11,26,'退款单')}</g>${title(18,133,'已退款')}${title(167,133,'再查单')}${title(320,133,'核对结果')}<path class="rule" d="M18 152H428"/>${title(18,185,'单票成本指数')}<rect x="148" y="166" width="110" height="15" fill="var(--mesh)"/><rect id="premium" x="258" y="166" height="15" class="fill"/><text id="cost" x="395" y="187" text-anchor="middle" class="meter"></text>`,
    `${title(18,25,'02  /  同一张订单','label')}<path class="rule" d="M76 125Q210 8 365 125Q220 203 76 125"/><g class="ticket"><rect x="14" y="104" width="117" height="48" rx="4"/><rect x="305" y="104" width="126" height="48" rx="4"/></g>${title(38,134,'主助手')}${title(348,134,'专家')}<g id="parcel"><circle r="15" class="fill"/><path d="M-6 -7h12v14H-6zM-3 -3h6M-3 0h6" stroke="var(--plate)" fill="none"/></g><text id="dispatch" x="220" y="54" text-anchor="middle"></text><text id="delta" x="220" y="201" text-anchor="middle" class="meter"></text>`,
    `${title(18,25,'03  /  交班前的最后五单','label')}<text id="budget" x="18" y="64"></text><rect x="161" y="47" width="250" height="13" fill="var(--mesh)"/><rect id="fuel" x="161" y="47" height="13" class="fill"/>${Array.from({length:90},(_,i)=>`<circle data-dot cx="${20+i%18*14}" cy="${103+Math.floor(i/18)*16}" r="4.7" fill="var(--mesh)"/>`).join('')}<text id="resolved" x="279" y="151" class="meter"></text><text id="sample" x="18" y="200" class="label"></text>`
  ];
  let touring=false,raf=0,lastScene=-1,lastCue=-1,dots=[],lastCount=-1;
  function frame(){
    if(!touring)return;
    const t=a.currentTime;
    if(lastScene!==k||!$('viz').querySelector('.film')){
      $('viz').innerHTML=`<svg class="film" viewBox="0 0 446 218" role="img" aria-label="${qs[k]}">${scene[k]}</svg>`;
      lastScene=k;lastCue=-1;lastCount=-1;dots=[...$('viz').querySelectorAll('[data-dot]')];
    }
    const cue=cues[k].reduce((last,c,i)=>t>=c[0]?i:last,0);
    if(cue!==lastCue){
      lastCue=cue;$('result').textContent=cues[k][cue][1];$('viz').dataset.beat=`${k}:${cue}`;
      const selected=k===0?(t>=13.64?-1:t>=9.97?1:0):k===1?(t>=2.48&&t<14.83?1:0):(t>=12.97?1:0);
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
      const out=move(t,2.48,2.5),back=move(t,7.90,1.7);
      $('parcel').setAttribute('transform',`translate(${76+289*(out-back)} ${97-47*Math.sin(Math.PI*out)+66*Math.sin(Math.PI*back)})`);
      $('dispatch').textContent=t<2.48?'专家待命':t<5.39?'强制派单':t<7.9?'专家查单':t<14.83?'主助手重查':'按需要决定是否委派';
      $('delta').textContent=t>=12.18?`约 +${Math.round(55*move(t,12.18,.85))}%`:'';
    }else{
      const high=t>=12.97, count=high?Math.round(90*move(t,12.97,1.35)):Math.round(37*move(t,10.02,1.25));
      $('budget').textContent=high?'40,000 token':t>=5.15&&t<7.46?'写交班记录':'6,000 token';
      $('fuel').setAttribute('width',high?250:37.5*(1-.94*move(t,3.11,1.7)));
      $('resolved').textContent=t<10.02?'':`${count}/90`;
      $('sample').textContent=t<7.46?'倒计时示意 · 没有硬性截断':'18 个班次 × 末段 5 单 · 实验结果';
      if(count!==lastCount){dots.forEach((d,i)=>d.setAttribute('fill',`var(--${i<count?'signal':'mesh'})`));lastCount=count}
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
