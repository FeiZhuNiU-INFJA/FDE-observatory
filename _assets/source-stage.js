/* Hand-directed exhibits. Data names the objects and beat-to-state mapping in each article. */
window.SourceStage=(()=>{
 const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),txt=(x,y,t,size=15,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:var(--ink);font:600 ${size}px system-ui">${e(t)}</text>`;
 const glyph={
 message:'M-22-17h44v28H-5l-12 9v-9h-5z M-14-8h26m-26 7h18',doc:'M-17-23h23l11 11v35h-34z M6-23v12h11m-26 7h17m-17 8h17m-17 8h11',
 paper:'M-21-16h35v36h-35z M-16-21h35v35 M-14-6h20m-20 9h16',seal:'M-18 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0 M-9 0l6 7L11-9',
 person:'M-8-12a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M-18 20v-5q0-17 18-17t18 17v5z',people:'M-8-11a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M-16 18q0-20 15-20t15 20z M15-14q15 2 5 15m-1 3q8 3 8 13',
 tool:'M-17 17l18-19q-3-15 13-18l-6 10 7 4 8-6q-1 15-15 16l-19 18z', monitor:'M-23-17h46v30h-46z M-13 6l7-9 6 4 9-12 5 2 M0 13v7m-12 0h24',
 clock:'M-19 0a19 19 0 1 0 38 0a19 19 0 1 0-38 0 M0-13v14l10 6',db:'M-19-15c0-10 38-10 38 0s-38 10-38 0v30c0 10 38 10 38 0v-30 M-19 0c0 9 38 9 38 0',
 code:'M-10-13l-13 13 13 13m20-26 13 13-13 13m-6-32-8 38',chip:'M-16-16h32v32h-32z M-8-23v7m8-7v7m8-7v7m-16 32v7m8-7v7m8-7v7m-31-31h7m-7 8h7m-7 8h7m32-16h7m-7 8h7m-7 8h7 M-6-6H6V6H-6z',
 lock:'M-16-4h32v24h-32z M-10-4v-7q0-12 10-12t10 12v7 M0 4v9',gate:'M-18 21v-42m36 42v-42m-36 8h36m-36 10h36m-36 10h36',
 fork:'M-22 0h13q10 0 16-12l14-4m-30 16q10 0 16 12l14 4',screen:'M-23-17h46v31h-46z M-8 21H8m-8-6v6',board:'M-22-16h44v30h-44z M-13 7v-8m9 8v-14m9 14V-4m9 11v-18 M0 14v7',
 map:'M-23-14l15-5 15 5 16-5v33l-16 5-15-5-15 5z M-8-19v33m15-28v33',plug:'M-12-19v11m14-11v11m-21 0h29v8q0 13-14 13v10',
 stack:'M-25-10l25-12 25 12L0 2z M-25-1L0 11 25-1m-50 10L0 21 25 9',lens:'M-18-6a13 13 0 1 0 26 0a13 13 0 1 0-26 0 M5 4l17 17',
 wallet:'M-22-12h41v29h-41z M-22-12l32-9 4 9 M19-3H6v12h13',mail:'M-23-15h46v30h-46z M-23-15L0 2l23-17',undo:'M-22-2l10-11v9q31-7 31 24-7-15-31-12v9z',
 pen:'M-19 19l4-13L12-21l10 10L-5 16z M-15 6l10 10',bell:'M-17 8q5-5 5-14 1-13 12-13t12 13q0 9 5 14l4 4h-42z M-6 16q6 9 12 0',
 arm:'M-20 20h29m-18-3 8-14-12-13 17-9 8 6-7 9 M-4-2l8-5',tag:'M-21-17H1l21 21-17 17-26-25z M-13-10h3v3h-3z',book:'M0-13q-10-8-23-4v34q13-4 23 3 10-7 23-3v-34q-13-4-23 4v33'
 };
 const ico=(x,y,type,op=1,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" opacity="${op}"><path d="${glyph[type]||glyph.doc}" fill="var(--paper)" stroke="var(--tone)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 const path=(d,op=1,dash='')=>`<path d="${d}" fill="none" stroke="var(--tone)" stroke-width="2" opacity="${op}" ${dash?'stroke-dasharray="5 4"':''}/>`;
 function render(stage,j,p){
  const [mode,...items]=stage,parts=items.map(x=>x.split(':')),n=parts.length,f=Math.max(0,Math.min(1,p)),on=i=>i<j?1:i===j?f:0;
  let body='',W=520,H=170;
  if(mode==='claim'){
   const win=on(2);body=txt(15,19,'两个认领请求 / 同一工单',13,'start')+ico(55,60,'person')+txt(55,96,'A')+ico(55,119,'person',on(1))+txt(55,158,'B')+
    path(`M87 60L${87+120*on(0)} ${60+20*on(0)}`)+path(`M87 119L${87+120*on(1)} ${119-37*on(1)}`,on(1))+ico(247,81,'doc')+txt(247,128,'工单 #42')+
    path(`M280 78L${280+90*win} ${78-31*win}`,win)+path(`M280 86L${280+90*win} ${86+29*win}`,win,true)+`<g opacity="${win}">${txt(435,54,'A 拿到记录')}${txt(435,125,'B 未获认领')}${txt(262,156,'条件更新只成功一次',13)}</g>`;
  }else if(mode==='coordinates'){
   const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--paper)" stroke="var(--tone)"/>`;
   const dot=(x,y,op)=>`<g opacity="${op}">${path(`M${x-8} ${y}h16m-8-8v16`)}<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="var(--tone)"/></g>`;
   body=box(26,57,136,72)+box(255,27,238,126)+txt(94,151,'发给模型的截图',13)+txt(374,18,'真实屏幕',13)+dot(26+136*.7,57+72*.4,on(1))+dot(255+238*.7,27+126*.4,on(2))+path(`M174 90h${64*on(2)}`,on(2))+txt(206,117,'映回',13);
  }else if(mode==='memory'){
   body=txt(19,20,'新建副本',13,'start')+ico(88,63,'db')+txt(88,102,'A · 保留原状')+path('M123 63H325',on(1))+ico(371,63,'db',on(1))+`<g opacity="${on(1)}">${txt(371,102,'B · 新记忆库')}</g>`+path('M12 116H505',.25);
   body+=`<g opacity="${on(2)}">${txt(18,145,'原地更新',13,'start')}${ico(186,144,'db',1,.68)}${ico(203+12*f,130,'pen',1,.48)}${txt(345,150,'分析器 → 整理器 → 仍是 A')}</g>`;
   if(j===1)body+=ico(115+225*f,60,'paper',Math.sin(Math.PI*f),.48);
  }else if(['survey','stainless','experiment'].includes(mode)){
   let bars=parts,cap=mode==='experiment'?1:100;body=txt(17,22,mode==='stainless'?'Stainless 企业文档 · 25 道问题':mode==='experiment'?'该实验条件下的质量得分':'问卷：受访者比例',14,'start');
   bars.forEach(([l,val],i)=>{if(mode==='experiment'&&i===0)return;
    const y=46+35*i,v=Number(val),vis=mode==='stainless'?i===0?1:j>=1?1:0:on(i);
    body+=txt(14,y+11,l,13,'start')+`<rect x="174" y="${y}" width="258" height="10" fill="var(--hair)" opacity=".35"/><rect x="174" y="${y}" width="${258*v/cap*vis}" height="10" fill="var(--tone)"/>`;
    if(vis>.1)body+=txt(500,y+10,val+(cap===100?'%':''),14,'end');
   });if(mode==='stainless'&&j===2)body+=txt(260,164,'61 − 48 不能解释成单独加入 Dreaming 的收益',13);
  }else if(mode==='codesign'){
   ['硅片','推理内核','模型形状'].forEach((label,i)=>{const x=63+i*103;body+=ico(x,63,['chip','code','fork'][i])+txt(x,110,label,14)});
   if(j>=1)body+=path('M302 61h58',on(1))+txt(422,70,'100×',32)+txt(422,98,'演讲中的协同比喻',13);
   if(j===2)body+=path('M25 126H495',.3)+txt(260,154,'另一口径：同等质量，token 成本约下降 60× / 年',16);
  }else if(mode==='transfer'){
   body=ico(85,70,'wallet')+txt(85,118,'转出账户')+ico(425,70,'wallet')+txt(425,118,'转入账户')+path('M125 72H390',.45,true)+txt(260,44,'余额 < 转账金额',18);
   if(j)body+=ico(260,75,'lock',f)+txt(260,153,'转账未发生　·　两个账户均保持原状态');
  }else{
   const compare=mode==='compare'||mode==='sample',stack=mode==='stack',fan=mode==='fan',cycle=mode==='cycle';
   const xs=parts.map((_,i)=>n===1?260:75+(370*i)/(n-1));
   parts.forEach(([label,g],i)=>{const x=xs[i],y=(stack?67-i*7:fan?73-(i%2)*18:71),v=on(i),o=.17+.83*v;
    if(i){const x0=xs[i-1]+28,x1=x-28;body+=compare?path(`M${(x+x0-28)/2} 24v92`,.2):path(`M${x0} ${y}H${x0+(x1-x0)*v}`,o);}
    body+=ico(x,y+(1-v)*6,g,o,1.04)+`<g opacity="${o}">${txt(x,117,label,label.length>14?11:14)}</g>`;
   });
   if(!compare&&j>0){const x=xs[j-1]+(xs[j]-xs[j-1])*f;body+=`<circle cx="${x}" cy="41" r="4" fill="var(--tone)"/>`}
   if(cycle&&j===n-1)body+=path(`M${xs[n-1]} 129q0 21-28 21H105q-30 0-30-21`,f,true);
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(parts.map(x=>x[0]).join('；'))}">${body}</svg>`;
 }
 return render;
})();
