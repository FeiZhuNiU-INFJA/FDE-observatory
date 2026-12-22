/* Each edition carries its own editorial script and real Doubao timing marks in the page.
   Existing URLs, evidence, section links, and the complete source text remain available. */
(()=>{
 const meta=document.querySelector('#spoken-edition'); if(!meta)return;
 const page=new URL(location.href),base=new URL('.',document.currentScript.src);
 const d=JSON.parse(meta.textContent);
 const textURL=new URL(page);textURL.searchParams.set('view','text');
 if(page.searchParams.get('view')==='text'||(page.hash&&!page.hash.startsWith('#scene-'))){
   const link=document.createElement('a');link.className='spoken-back';link.textContent='▷ 有声解读';link.href=page.pathname;document.body.append(link);return;
 }
 const host=document.createElement('div');host.id='spoken-reader';document.body.prepend(host);document.documentElement.classList.add('spoken-mode');
 const sh=host.attachShadow({mode:'open'}),css=document.createElement('link');css.rel='stylesheet';css.href=new URL('spoken.css',base).href;sh.append(css);
 const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const num=i=>String(i+1).padStart(2,'0'),url=new URL('media/spoken/'+d.file,base);
 const cat={insight:'前沿洞察',oss:'开源拆解',readings:'阅读材料','frontier-deep':'厂商信号','frontier-digest':'厂商信号'}[d.category]||'深度解读';
 const main=document.createElement('main');sh.append(main);
 main.innerHTML=`<header><a href="${new URL('../index.html',base).href}">← FDE 观测站</a><span>${E(cat)}　/　${E(d.date)}</span><button id="theme" aria-label="切换明暗主题">◐</button></header><section class="lead"><small>有声解读　/　FIELD NOTES</small><h1>${E(d.title)}</h1><p>${E(d.scenes[0].lines[1])}</p></section><nav aria-label="选择分镜">${d.scenes.map((s,i)=>`<button data-i="${i}"><small>${num(i)}</small>${E(s.right)}</button>`).join('')}</nav><section class="studio"><div class="tools"><button id="play">▶ 播放全篇</button><span id="clock"></span><input id="scrub" type="range" aria-label="全篇播放位置" min="0" max="100" value="0" step=".05"></div><div class="spread"><div class="words"><small id="act"></small><h2 id="heading"></h2><p id="caption"></p></div><figure id="plate"></figure></div><div class="steps"><span>拆开看</span><button id="one"></button><button id="two"></button></div></section><footer><span>${E((d.tags||[]).slice(0,3).join(' · '))}</span><a href="${E(textURL.href)}">完整文章、原图与出处 ↗</a></footer>`;
 const $=id=>sh.getElementById(id),a=document.createElement('audio');a.preload='metadata';a.src=url.href;sh.append(a);
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 // Recover a relevant section from the intact reading, using the same anchor readers can open.
 const heads=[...document.querySelectorAll('h2[id],h3[id],section[id]')].filter(el=>el.id&&el.textContent.trim());
 function terms(text){
   const out=new Set((text.toLowerCase().match(/[a-z][a-z0-9]{2,}/g)||[]));
   for(const part of text.match(/[\u3400-\u9fff]+/g)||[])for(let j=1;j<part.length;j++)out.add(part.slice(j-1,j+1));
   return out;
 }
 const tokens=d.scenes.map(s=>terms([s.left,s.right,...s.lines].join(' ')));
 const evidence=d.scenes.map((_,i)=>{
   let best=null,score=0;
   for(const el of heads){
     const h=el.matches('section')?el.querySelector('h2,h3'):el;if(!h)continue;
     let following=h.nextElementSibling?.textContent||'';
     if(following.length<40)following+=' '+(h.nextElementSibling?.nextElementSibling?.textContent||'');
     const weigh=(str,weight)=>[...terms(str)].reduce((sum,word)=>sum+(tokens[i].has(word)?weight:0),0);
     const n=weigh(h.textContent,3)+weigh(following.slice(0,360),1);
     if(n>score){best=el;score=n}
   }if(!best||score<5)return null;const u=new URL(textURL);u.hash=best.id;return u.href;
 });
 const note=document.createElement('a');note.className='section-link';note.textContent='回看本节依据 ↗';sh.querySelector('.words').append(note);
 // Keep bespoke diagrams from the long readings available alongside the narrated reconstruction.
 const figs=[...document.querySelectorAll('svg[viewBox],svg[viewbox]')].filter(svg=>svg.querySelectorAll('text').length>=3&&!svg.closest('nav,aside,button'));
 const selectedFigs=tokens.map(words=>{
   let best=null,score=0;for(const svg of figs){
     const t=terms((svg.getAttribute('aria-label')||'')+' '+svg.textContent);
     const hit=[...words].reduce((v,k)=>v+(t.has(k)?1:0),0);if(hit>score){best=svg;score=hit}
   }return score>=4?best:null;
 });
 const figBtn=document.createElement('button');figBtn.textContent='对照原图';sh.querySelector('.steps').append(figBtn);
 const dlg=document.createElement('dialog');dlg.setAttribute('aria-label','对照文章原图');dlg.innerHTML='<form method="dialog"><button>关闭 ×</button></form><div></div><p></p>';sh.append(dlg);
 figBtn.onclick=()=>{const src=selectedFigs[scene];if(!src)return;a.pause();
   const clone=src.cloneNode(true),orig=[src,...src.querySelectorAll('*')],copy=[clone,...clone.querySelectorAll('*')];
   const styles=['color','fill','stroke','stroke-width','stroke-dasharray','opacity','font-family','font-size','font-weight','font-style','text-anchor','dominant-baseline'];
   orig.forEach((el,j)=>{const st=getComputedStyle(el);for(const prop of styles){const v=st.getPropertyValue(prop);if(v)copy[j].style.setProperty(prop,v.replace(/url\(["']?[^#)]*#/g,'url(#'))}});
   clone.removeAttribute('height');clone.removeAttribute('width');clone.style.display='block';dlg.querySelector('div').replaceChildren(clone);dlg.querySelector('p').textContent=src.getAttribute('aria-label')||'本文图文版原图';dlg.showModal()
 };
 dlg.addEventListener('close',()=>figBtn.focus());
 const conceptPairs=[
   [/凭据|授权|权限|金库/,'钥匙','M-10 1a5 5 0 1 1 5-5l13 0v4H5v3H1v-4h-6'],
   [/支付|账单|成本|价格|营收|预算/,'账单','M-9-10h18v20l-3-2-3 2-3-2-3 2-3-2-3 2zM-5-4h10m-10 4h7'],
   [/记忆|档案|日志|笔记|规范|材料|记录/,'档案','M-11-7h8l3 3h11V9h-22zM-7 1h12m-12 4h8'],
   [/代码|编译|仓库|脚本|开发|插件/,'代码','M-5-6l-6 6 6 6m10-12 6 6-6 6m-4-16-3 20'],
   [/模型|内核|芯片|计算|算力/,'计算','M-7-7h14v14H-7zM-11-4h4m-4 8h4m14-8h4m-4 8h4m-15-16v5m8-5v5m-8 14v5m8-5v5'],
   [/团队|用户|协作|岗位|组织|客户/,'角色','M-8-3a4 4 0 1 1 8 0a4 4 0 1 1-8 0m-4 13q1-11 8-11t8 11m-1-15q8 0 8 9'],
   [/回读|测试|验收|验证|评测|证据/,'检验','M-10-8h16v18h-16zM-6 2l3 3 7-8'],
   [/机器人|仿真|动作|控制/,'执行','M-8 9h17m-14 0 4-7-5-7 7-4m-7 4 4 1m7-5 5 3-3 4'],
   [/数据|索引|数据库|检索/,'数据','M-10-6c0-6 20-6 20 0s-20 6-20 0v12c0 6 20 6 20 0V-6m-20 6c0 6 20 6 20 0'],
   [/时间|时长|延迟|等待|队列/,'计时','M0-9a9 9 0 1 1-.1 0m0 2v7l5 3M-4-12h8'],
   [/地图|地理|坐标|未知/,'定位','M0 10q-10-12-8-17q3-7 8-7t8 7Q10-2 0 10m0-13a3 3 0 1 1 .1 0'],
 ];
 const rect=(x,y,w,h,cls='sheet',r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}" rx="${r}"/>`;
 const line=(path,cls='wire')=>`<path d="${path}" class="${cls}"/>`;
 const text=(x,y,s,cls='label')=>`<text x="${x}" y="${y}" class="${cls}">${E(s)}</text>`;
 const mark=`<circle r="15" class="solid"/>${line('M-7 0l5 5 10-12','tick')}`;
 function art(s,i){
  const L=s.left,R=s.right;
  const subject=s.left+' '+s.lines[0], picked=conceptPairs.find(([re])=>re.test(subject));
  const badge=picked?`<path d="${picked[2]}" transform="translate(-24 0)" class="wire"/>`:'';
  const ticket=`${rect(-62,-22,124,44)}${badge}${text(picked?-8:-50,5,L,'small')}`;
  const scene={
   gate:`${line('M30 104H408','route')}${line('M223 51v110')}${rect(210,48,26,12,'ink')}<g id="arm">${line('M223 63h-85','bar')}</g><g id="object">${ticket}</g><g id="seal">${mark}</g>`,
   ledger:`${rect(180,40,207,122,'shadow')}${rect(173,34,207,122)}${text(188,61,R,'small')}${line('M186 72h178m-178 25h178m-178 25h178')}<g id="object">${ticket}</g><g id="seal">${mark}</g>`,
   balance:`<path class="sheet" d="M195 153l20-49 20 49z"/><g id="beam">${line('M82 90h266','bar')}${line('M94 90l-26 40h52l-26-40m242 0-26 40h52l-26-40')}${rect(55,131,78,9,'ink')}${rect(297,131,78,9,'ink')}</g><g id="object">${rect(-18,-13,36,25,'solid')}</g>`,
   fork:`${line('M44 108H180Q211 108 237 80L303 46H397','route')}${line('M180 108Q208 108 237 133L303 150H397','wire')}${rect(311,32,70,27)}${rect(311,139,70,27)}<g id="object">${ticket}</g><g id="seal">${mark}</g>`,
   layers:`${[0,1,2].map((n)=>`<g transform="translate(${130+n*6} ${147-n*26})">${line('M-82 -16l119-26 150 26-125 30z','sheet')}</g>`).join('')}<g id="object">${line('M-68 0l106-24 115 23-110 26z','tile')}</g><g id="seal">${mark}</g>`,
   cycle:`${line('M100 101C100 26 330 26 330 101S100 183 100 101z','route')}${[100,215,330].map((x,n)=>`<circle cx="${x}" cy="${n===1?45:101}" r="11" class="sheet"/>`).join('')}<g id="object">${ticket}</g><g id="seal">${mark}</g>`,
   map:`${[58,128,198,268,338].map(x=>line(`M${x} 41v117`,'fine')).join('')}${[52,82,112,142].map(y=>line(`M40 ${y}h352`,'fine')).join('')}${line('M65 140l69-38 65 11 65-55 92 14','route')}<g id="object"><circle r="16" class="solid"/><circle r="5" class="paper"/></g><g id="seal">${mark}</g>`,
   split:`${rect(40,46,170,107,'shadow')}${rect(34,40,170,107)}${line('M51 62h81m-81 17h129m-129 21h102m-102 20h117')}<g id="object">${rect(-82,-52,164,104)}${line('M-64 -32h82m-82 21h121m-121 20h99m-99 20h110')}</g><g id="seal">${mark}</g>`
  }[s.kind];return `<svg viewBox="0 0 432 205" role="img" aria-label="${E(L+'，'+R)}">${text(16,19,`FIG. ${num(i)}   /   ${s.kind.toUpperCase()}`,'tiny')}${scene}${line('M17 177H414','fine')}${text(18,196,L)}<text x="412" y="196" text-anchor="end" class="label">${E(R)}</text></svg>`;
 }
 const entry=Number(/^#scene-([1-3])$/.exec(page.hash)?.[1]||1)-1;
 let scene=-1,beat=-1,raf=0,manual=entry?d.scenes[entry].at[0]:null,desired=manual,pending=false;
 function sync(){
  const t=manual===null?a.currentTime:manual;let i=0;while(i<d.scenes.length-1&&d.scenes[i+1].at[0]<=t+.012)i++;const s=d.scenes[i],b=t>=s.at[1]-.012?1:0;
  if(scene!==i){scene=i;beat=-1;$('heading').textContent=s.left+' → '+s.right;$('act').textContent=`第 ${num(i)} 幕 / ${num(d.scenes.length-1)}`;$('plate').innerHTML=art(s,i);$('one').textContent=s.left;$('two').textContent=s.right;note.hidden=!evidence[i];figBtn.hidden=!selectedFigs[i];if(evidence[i])note.href=evidence[i];sh.querySelectorAll('nav button').forEach((el,n)=>el.setAttribute('aria-current',n===i));}
  if(beat!==b){beat=b;$('caption').textContent=s.lines[b];$('one').setAttribute('aria-pressed',b===0);$('two').setAttribute('aria-pressed',b===1)}
  const q=Math.max(0,Math.min(1,(t-s.at[1])/1.1));const f=motion.matches||manual!==null?b:q*q*(3-2*q);const drift=motion.matches?0:Math.min(1,Math.max(0,(t-s.at[0])/1.3))*6;
  let x=65+275*f,y=100-drift*Math.sin(f*Math.PI);switch(s.kind){
   case 'ledger':x=82+193*f;y=116-8*f;break;case 'balance': x=94+242*f;y=110-49*Math.sin(Math.PI*f);$('beam').setAttribute('transform',`rotate(${6-12*f} 215 94)`);break;
   case 'gate':$('arm').setAttribute('transform',`rotate(${84*Math.min(1,2*f)} 223 63)`);break;
   case 'fork':y=108-62*f;break;case 'layers':x=108+38*f;y=40+33*f;break;case 'cycle':x=215-115*Math.cos(f*Math.PI*1.5);y=101-54*Math.sin(f*Math.PI*1.5);break;
   case 'map':x=65+291*f;y=140-70*f-20*Math.sin(f*Math.PI*3);break;case 'split':x=153+150*f;y=100;break;
  }
  $('object').setAttribute('transform',`translate(${x} ${y})`);const seal=$('seal');if(seal){seal.setAttribute('transform','translate(376 144)');seal.setAttribute('opacity',String(f))}
  $('clock').textContent=`${Math.floor(t)} / ${Math.ceil(a.duration||d.scenes[2].at[1])} 秒`;if(Number.isFinite(a.duration)){$('scrub').max=a.duration;$('scrub').value=t}
 }
 function loop(){sync();if(!a.paused&&!a.ended)raf=requestAnimationFrame(loop)}
 function seek(t,play){a.pause();manual=t;sync();desired=t;
  if(a.readyState>0){try{a.currentTime=t}catch{}}
  if(play)start();
 }
 // Local preview servers may not implement byte ranges. A fully loaded blob makes chapter jumps seekable.
 async function start(){
  if(pending)return;pending=true;
  try{if(location.protocol!=='file:'&&!a.dataset.ready&&(!a.seekable.length||a.seekable.end(0)<(a.duration||0)-.2)){
   const r=await fetch(url);if(!r.ok)throw Error();const blob=await r.blob();a.src=URL.createObjectURL(blob);a.dataset.ready='1';await new Promise((ok,no)=>{a.addEventListener('loadedmetadata',ok,{once:true});a.addEventListener('error',no,{once:true})});
  }if(desired!==null)a.currentTime=desired;desired=null;manual=null;await a.play()}catch{$('play').textContent='重新播放'}finally{pending=false}
 }
 $('play').onclick=()=>{if(!a.paused){a.pause();return}if(a.ended)desired=0;start()};
 sh.querySelectorAll('nav button').forEach((el,i)=>el.onclick=()=>seek(d.scenes[i].at[0],!a.paused));
 [$('one'),$('two')].forEach((el,b)=>el.onclick=()=>seek(d.scenes[scene].at[b],false));
 $('scrub').oninput=()=>seek(+$('scrub').value,false);
 a.onplaying=()=>{cancelAnimationFrame(raf);$('play').textContent='Ⅱ 暂停';loop()};a.onpause=()=>{cancelAnimationFrame(raf);$('play').textContent='▶ 继续播放';sync()};a.onended=()=>{$('play').textContent='↻ 从头播放';sync()};a.ontimeupdate=sync;a.onloadedmetadata=sync;
 $('theme').onclick=()=>{const h=document.documentElement,next=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=next;try{localStorage.setItem('site-theme',next)}catch{}};
 sync();
})();
