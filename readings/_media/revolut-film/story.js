(() => {
  const root = document.querySelector('#rv-story');
  const audio = root.querySelector('audio');
  const $ = id => root.querySelector(`#story-${id}`);
  const tabs = [...root.querySelectorAll('[data-scene]')];
  const scenes = [
    {title:'十个人，能变成两个人吗？', source:'访谈自述 · 33:16—36:36', anchor:'organization', nodes:[
      ['约 10 人','原有团队','Nik 描述原来组建约十人的小团队；立项到上线常见为 12–18 个月，包含招聘、开发与审批。'],
      ['2 人？','能力设想','Nik 看好 AI 让两个人做产品的可能性。这是能力设想，不是已经完成的组织实验。'],
      ['尚未改组','实际状态','主持人问团队是否真的缩小，Nik 回答还没有。权限与专业流程仍是阻力。']
    ], captions:['一家银行做一款新产品，原来要组一个十人左右的团队。现在，有了人工智能，两个人够不够？','在访谈里，主持人把这个问题抛给了创始人尼克。他看好两人的可能。可问到团队真的缩小了吗？他的回答是：还没有。']},
    {title:'把产品放到同一条起跑线上', source:'访谈自述 · 17:00—19:59', anchor:'bets', nodes:[
      ['试点上线','先一个国家','先让一个国家用起来，确认正常后扩大范围，并接入自动交叉销售系统。'],
      ['同龄比较','上线月龄 × 毛利','约百次历史试验，按上线同样久的产品比较毛利。接入同一系统不意味着获得相同曝光。'],
      ['调整投入','前后各 25%','前 25% 扩团队，后 25% 移走资源，中间视情况保留。停止追加投入，不等于关闭已有客户使用的服务。']
    ], captions:['先看他们怎么决定下一笔钱投给谁。新产品先在一个国家上线，运转正常，再接入推荐系统，让客户有机会看见它。','尼克说，他们积累了约一百次试验。把上线同样久的产品放在一起比毛利：前四分之一扩团队，后四分之一移走资源。撤走投入，不一定关掉服务。']},
    {title:'这条推荐，值得打扰客户吗？', source:'访谈自述 · 20:12—22:13', anchor:'sell', nodes:[
      ['交易信号','客户正在旅行','Nik 举出国旅行与购买流量卡的例子。他澄清，看到的是交易，不是完整账单。'],
      ['机器学习','提出候选','传统模型先提出可能合适的产品。图为访谈逻辑重绘，并非已核实的内部代码。'],
      ['语言模型','结合情境判断','结合产品、事件和候选判断推荐；共同考虑成交可能性、毛利和打扰成本。权重与增量效果未公开。']
    ], captions:['想象你正在国外旅行。系统看到一笔交易，机器学习模型先挑出候选产品。语言模型再结合当下的情况，判断旅行流量卡是否合适。','这里有一笔容易漏掉的成本：消息发到你手机上，也是一种打扰。公司说它会考虑这笔账，但没有公布权重，也没有披露这套推荐多赚了多少。']},
    {title:'写完代码，工作还没交付', source:'权限与流程：访谈自述 · 验收：本文补充', anchor:'organization', nodes:[
      ['写代码','个人能力','AI 有可能拓宽个人能力，让一个人覆盖多个专业。不能据此推算完整交付的人力。'],
      ['拿权限','系统访问','访问权限仍按专业安排。本文建议为真实流程提供必需且受限的访问。'],
      ['等交接','原有流程','专业角色的交接不会随着代码生成加快而自动消失。先记录实际等待与返工。'],
      ['验收','谁检查结果','本文补充：交付物、检查人和责任仍需明确；质量和用时要一起看。']
    ], captions:['回到开头的问题。即便一个人能写前端、改后端，拿数据还要等权限，发布还要走原来的流程。人的能力变宽了，队伍却还得照排。','所以，两个人做好一款产品，是尼克的设想。能不能真的缩小团队，要看从接到任务到交付，整条路有没有变短。后半句，是我们的判断。']},
    {title:'把秒表停在验收那一刻', source:'本文假设示例 · 非公司经营数据', anchor:'fde', captions:['拿合同初审做个小实验。假设整理问题清单要六十分钟，等材料和律师复核还要九十分钟。总共是一百五十分钟。','如果助手把整理压到十分钟，总用时仍是一百分钟。现在你来试：拖动页面里的滑块，看看继续加快整理，还能省多少。最后再查，重要条款有没有漏掉。']}
  ];
  let current = 0, selected = 0, manual = false, generation = 0;
  let timing = [];
  fetch('_media/revolut-film/timing.json').then(r => r.json()).then(t => {timing=t;}).catch(() => {});
  function selectNode(i) {
    selected=i;
    root.querySelectorAll('.node').forEach((node,k) => node.setAttribute('aria-pressed',String(k===i)));
    $('detail').textContent=scenes[current].nodes[i][2];
  }
  function svgNodes(s) {
    const width=720, step=width/s.nodes.length;
    return `<svg viewBox="0 0 720 235" role="img" aria-label="${s.title}，点击节点查看解释">`+
      s.nodes.map((n,i) => {
        const x=i*step+8, w=step-16;
        return (i<s.nodes.length-1 ? `<path d="M${x+w} 100 H${x+step}" class="link"/>` : '')+
          `<g class="node" role="button" tabindex="0" aria-label="${n[0]}" aria-pressed="${i===0}" data-node="${i}"><rect x="${x}" y="40" width="${w}" height="130" rx="12"/><text x="${x+w/2}" y="99" text-anchor="middle" font-size="${s.nodes.length===4?26:32}">${n[0]}</text><text x="${x+w/2}" y="140" text-anchor="middle" font-size="17">${n[1]}</text></g>`;
      }).join('')+`<text x="360" y="218" text-anchor="middle" font-size="16">点一个节点，看看这一步发生了什么</text></svg>`;
  }
  function pauseForInteraction() { audio.pause(); manual=true; }
  function render(i) {
    generation++;
    audio.pause(); current=i; selected=0; manual=false;
    const s=scenes[i];
    audio.src=`_media/revolut-film/scene-${i}.mp3`;
    tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(k===i));t.tabIndex=k===i?0:-1;});
    $('panel').setAttribute('aria-labelledby',`story-tab-${i}`);
    $('title').textContent=s.title; $('source').textContent=s.source;
    $('evidence').href='#'+s.anchor;
    $('prev').disabled=i===0; $('next').disabled=i===4;
    $('time').textContent=`${i+1} / 5`;
    $('speak').textContent='听本幕讲解';
    $('caption').textContent='可以直接点图探索，也可以开启中文旁白。';
    if (i===4) {
      $('visual').innerHTML=`<div class="story-lab"><label for="story-work">整理清单：<span id="story-work-value">10</span> 分钟<input id="story-work" type="range" min="0" max="60" value="10"></label><label for="story-wait">等材料与复核：<span id="story-wait-value">90</span> 分钟<input id="story-wait" type="range" min="0" max="90" value="90"></label><div class="story-bars"><small>原来：150 分钟</small><div aria-hidden="true"><i style="width:40%"></i><b style="width:60%"></b></div><small>现在 · 实色：整理 / 灰色：等待与复核</small><div aria-hidden="true"><i id="story-work-bar" style="width:6.6667%"></i><b id="story-wait-bar" style="width:60%"></b></div></div><output id="story-result" aria-live="polite">总用时 100 分钟，节省 50 分钟。</output></div>`;
      $('detail').textContent='本文假设：原来整理需 60 分钟，等待与复核需 90 分钟。试着调整两段时间；缩短等待也需要实际流程改进，独立复核不能为了提速而省掉。';
      ['work','wait'].forEach(key=>$(key).addEventListener('input',()=>{
        pauseForInteraction();
        const a=Number($('work').value),b=Number($('wait').value);
        $('work-value').textContent=a; $('wait-value').textContent=b;
        $('work-bar').style.width=`${a/150*100}%`; $('wait-bar').style.width=`${b/150*100}%`;
        $('result').value=`总用时 ${a+b} 分钟，节省 ${150-a-b} 分钟。`;
      }));
    } else {
      $('visual').innerHTML=svgNodes(s);
      root.querySelectorAll('[data-node]').forEach(node=>{
        const click=()=>{pauseForInteraction();selectNode(Number(node.dataset.node));};
        node.addEventListener('click',click);
        node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();click();}});
      });
      selectNode(0);
    }
  }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>render(i));
    t.addEventListener('keydown',e=>{
      let next;
      if(e.key==='ArrowRight') next=(i+1)%5;
      if(e.key==='ArrowLeft') next=(i+4)%5;
      if(e.key==='Home') next=0;
      if(e.key==='End') next=4;
      if(next!==undefined){e.preventDefault();render(next);tabs[next].focus();}
    });
  });
  $('prev').addEventListener('click',()=>render(Math.max(0,current-1)));
  $('next').addEventListener('click',()=>render(Math.min(4,current+1)));
  $('speak').addEventListener('click',async()=>{
    if(!audio.paused){audio.pause();return;}
    manual=false; const version=generation;
    try {await audio.play();}
    catch {if(version===generation)$('caption').textContent='旁白暂时无法播放，可以继续点图探索。';}
  });
  audio.addEventListener('play',()=>{root.classList.add('is-speaking');$('speak').textContent='暂停讲解';});
  audio.addEventListener('pause',()=>{root.classList.remove('is-speaking');$('speak').textContent=audio.currentTime>0&&!audio.ended?'继续讲解':'听本幕讲解';});
  audio.addEventListener('ended',()=>{$('speak').textContent='重听本幕';});
  audio.addEventListener('timeupdate',()=>{
    const s=scenes[current],half=timing[current]||audio.duration/2;
    $('caption').textContent=s.captions[audio.currentTime>=half?1:0];
    if(!manual&&s.nodes) {
      const n=audio.currentTime>=half?s.nodes.length-1:Math.min(s.nodes.length-2,Math.floor(audio.currentTime/Math.max(1,half)*(s.nodes.length-1)));
      if(n!==selected)selectNode(n);
    }
  });
  render(0);
})();
