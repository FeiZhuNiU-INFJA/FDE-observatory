/* Scenes are editorial decisions embedded in each page. Never guess a diagram by keyword. */
(()=>{
 const meta=document.getElementById('spoken-edition'),d=JSON.parse(meta.textContent);
 const root=document.currentScript.src,here=new URL(location.href),full=new URL(here);full.searchParams.set('view','text');full.hash='';
 const types={svg:'svg',table:'table',stat:'.hero-stat',lede:'.lede',card:'.card',note:'.callout',li:'li'};
 const norm=s=>(s||'').replace(/\s+/g,' ').trim(),esc=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
 const srcs={};for(const [kind,sel] of Object.entries(types))srcs[kind]=[...document.querySelectorAll(sel)];
 const anchor=b=>'source-'+b.ref.replace(/\./g,'-');
 const evidenceNode=(el,b)=>b.kind==='table'?el.rows[b.hit].cells[b.col]:b.kind==='svg'?el.querySelectorAll('text')[b.hit]:el;
 const source=b=>{
   const el=srcs[b.kind][b.index];if(!el)return null;
   const actual=b.kind==='svg'?[...el.querySelectorAll('text')].slice(0,3).map(x=>norm(x.textContent)):b.kind==='table'?[...el.rows[0].cells].map(x=>norm(x.textContent)):[norm(el.textContent).slice(0,40)];
   if(JSON.stringify(actual)!==JSON.stringify(b.match))return null;
   if(b.kind==='svg'&&norm(el.querySelectorAll('text')[b.hit]?.textContent)!==b.label)return null;
   if(b.kind==='table'&&norm(el.rows[b.hit]?.cells[b.col]?.textContent)!==b.label)return null;
   return el;
 };
 const entry=/^#scene-(\d+)(?:-beat-(\d+))?$/.exec(here.hash);
 const raw=here.searchParams.get('view')==='text'||(here.hash&&!entry);
 if(raw){
  for(const s of d.scenes)for(const b of s.beats){const el=source(b);if(el){const target=evidenceNode(el,b);if(!target.id)target.id=anchor(b)}}
  const link=document.createElement('a');link.className='spoken-back';link.textContent='▷ 有声解读';const back=new URL(here);back.searchParams.delete('view');back.hash='';link.href=back;document.body.append(link);
  if(here.hash.startsWith('#source-')){const b=d.scenes.flatMap(s=>s.beats).find(v=>anchor(v)===here.hash.slice(1));const el=b&&source(b);if(el)evidenceNode(el,b).scrollIntoView({block:'center'})}return;
 }
 const host=document.createElement('div');host.id='spoken-reader';document.body.prepend(host);
 const sh=host.attachShadow({mode:'open'}),style=document.createElement('link');style.rel='stylesheet';style.href=new URL('spoken.css',root);sh.append(style);
 document.documentElement.classList.add('spoken-mode');const shared=new URL('.',root);
 const $=id=>sh.getElementById(id),main=document.createElement('main');sh.append(main);const fmt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
 main.innerHTML=`<header><a href="${new URL('../index.html',shared)}">← FDE 观测站</a><span>${esc(d.date)}</span><button id="theme" aria-label="切换明暗">◐</button></header><section class="lead"><small>原文分镜　/　FIELD NOTES</small><h1>${esc(d.title)}</h1></section><nav style="grid-template-columns:repeat(auto-fit,minmax(min(100%,9em),1fr))" aria-label="选择一幕">${d.scenes.map((s,i)=>`<button data-scene="${i}"><small>${String(i+1).padStart(2,'0')}</small>${esc(s.title)}</button>`).join('')}</nav><section class="studio"><div class="tools"><button id="play">▶ 播放全篇</button><span id="clock"></span><input type="range" min="0" max="100" step=".05" value="0" id="scrub" aria-label="全篇播放位置"></div><div class="film-body"><small id="act"></small><h2 id="heading"></h2><figure id="plate"></figure><p id="caption"></p><a id="evidence">在原文中定位此处 ↗</a></div><div class="steps" id="steps" aria-label="逐步查看本幕"></div></section><footer><span>${esc(d.tags.slice(0,4).join(' · '))}</span><a href="${esc(full.href)}">完整文章与出处 ↗</a></footer>`;
 const audio=document.createElement('audio');audio.src=new URL('media/spoken/'+d.file,shared);audio.preload='metadata';sh.append(audio);
 const film=d.scenes.flatMap((s,i)=>s.beats.map((b,j)=>({...b,scene:i,step:j}))),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let active=-1,asset='',raf,desired=null,freeze=null,loading=false,prev=null,current=null,frame=null,shape=null,phases=[],stageCache='',lens=null;
 const props='fill stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray opacity color font-family font-size font-weight text-anchor dominant-baseline'.split(' ');
 function drawing(src,b,s){
   const copy=src.cloneNode(true),old=[src,...src.querySelectorAll('*')],els=[copy,...copy.querySelectorAll('*')];
   old.forEach((node,j)=>{const st=getComputedStyle(node);for(const k of props){let v=st.getPropertyValue(k);if(v)els[j].style.setProperty(k,v.replace(/url\(["']?[^#)]*#/g,'url(#'))}});
   copy.removeAttribute('width');copy.removeAttribute('height');copy.style.cssText+=';display:block;width:100%;height:auto;max-height:none';copy.setAttribute('role','img');copy.setAttribute('aria-label',src.getAttribute('aria-label')||b.chapter||d.title);
   const ns='http://www.w3.org/2000/svg';shape=document.createElementNS(ns,'rect');shape.classList.add('camera-focus');shape.setAttribute('rx','4');copy.append(shape);$('plate').replaceChildren(copy);frame=copy;
   lens=null;if(matchMedia('(max-width:680px)').matches&&copy.viewBox.baseVal.width>550){copy.id='film-overview';const defs=document.createElementNS(ns,'g');defs.id='film-content';for(const ch of [...copy.children])if(!ch.matches('defs,title,desc,style'))defs.append(ch);copy.append(defs);lens=document.createElementNS(ns,'svg');lens.classList.add('lens');lens.setAttribute('aria-hidden','true');let u=document.createElementNS(ns,'use');u.setAttribute('href','#film-content');lens.append(u);$('plate').append(lens)}
   // Partition this particular diagram around the objects the editor selected. Keep its axes,
   // directions and labels; reveal the actual strokes and boxes around each stop.
   const stops=s.beats.map((beat,i)=>beat.kind==='svg'&&beat.index===b.index?{i,q:target(beat)}:null).filter(Boolean);
   phases=[];if(stops.length<2)return;
   const max=copy.viewBox.baseVal,rad=Math.max(34,Math.min(max.width,max.height)*.36);
   for(const el of copy.querySelectorAll('text,path,polyline,line,circle,rect,ellipse,polygon')){
    if(el===shape||el.closest('defs,marker,pattern,clipPath,mask'))continue;
    const box=el.getBBox();if(box.width>max.width*.8||box.height>max.height*.8)continue;
    const pt=new DOMPoint(box.x+box.width/2,box.y+box.height/2).matrixTransform(copy.getScreenCTM().inverse().multiply(el.getScreenCTM()));
    const nearest=stops.map(({i,q})=>({i,dist:Math.hypot(q[0]+q[2]/2-pt.x,q[1]+q[3]/2-pt.y)})).sort((a,b)=>a.dist-b.dist)[0];
    if(nearest.dist>rad)continue;phases.push({el,i:nearest.i,opacity:Number(el.style.opacity||1)});
   }
 }
 function target(b){
   const label=frame.querySelectorAll('text')[b.hit];if(!label)return null;
   const box=label.getBBox(),rel=frame.getScreenCTM().inverse().multiply(label.getScreenCTM());
   const pts=[[box.x,box.y],[box.x+box.width,box.y],[box.x,box.y+box.height],[box.x+box.width,box.y+box.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(rel));
   const x=Math.min(...pts.map(p=>p.x)),y=Math.min(...pts.map(p=>p.y)),r=Math.max(...pts.map(p=>p.x)),bot=Math.max(...pts.map(p=>p.y));
   return [x-7,y-4,r-x+14,bot-y+8];
 }
 function panel(b,src,s){
   phases=[];if(b.kind==='svg'){drawing(src,b,s);return}
   frame=null;shape=null;const plate=$('plate');plate.replaceChildren();const div=document.createElement('div');div.className='record-film';plate.append(div);
   if(b.kind==='table'){
     const row=src.rows[b.hit],cols=[...src.rows[0].cells].map(x=>norm(x.textContent));div.innerHTML=`<small>原文对照　/　第 ${b.hit} 行</small><h3>${esc(norm(row.cells[0].textContent))}</h3><dl>${[...row.cells].slice(1).map((c,j)=>`<div data-col="${j+1}"><dt>${esc(cols[j+1]||'原表记录')}</dt><dd>${esc(norm(c.textContent))}</dd></div>`).join('')}</dl>`;
   }else{
     const t=norm(src.textContent);div.innerHTML=`<small>${esc(b.chapter||'正文摘录')}</small><blockquote>${esc(t)}</blockquote>`;
   }
 }
 function sync(){
  const t=freeze??audio.currentTime;let k=0;while(k+1<film.length&&film[k+1].at<=t+.01)k++;
  const b=film[k],s=d.scenes[b.scene];
  if(active!==k){
   const old=film[active];active=k;
   if(old?.scene!==b.scene){$('heading').textContent=s.title;$('act').textContent=`第 ${b.scene+1} 幕 / 共 ${d.scenes.length} 幕`;$('steps').innerHTML=s.beats.map((x,j)=>`<button data-step="${j}">${j+1} · ${esc(x.label.length>16?x.label.slice(0,15)+'…':x.label)}</button>`).join('');sh.querySelectorAll('nav button').forEach((n,i)=>n.setAttribute('aria-current',i===b.scene));}
   $('caption').textContent=b.line;sh.querySelectorAll('[data-step]').forEach((n,j)=>n.setAttribute('aria-pressed',j===b.step));
   const src=source(b),key=b.kind+':'+b.index+(b.kind==='table'?':'+b.hit:'');
   const url=new URL(full);if(src)url.hash=evidenceNode(src,b).id||anchor(b);$('evidence').href=url;
   if(!src){$('plate').textContent='这段原文已调整，请打开正文核对。';frame=null;shape=null;asset=''}
   else if(s.stage){frame=null;shape=null;phases=[];asset='stage';stageCache=''}
   else{
     const changed=key!==asset||old?.scene!==b.scene;if(changed){panel(b,src,s);asset=key;}
     if(frame){prev=changed?null:current;current=target(b);if(!prev)prev=current}
     else if(b.kind==='table')sh.querySelectorAll('[data-col]').forEach(n=>{const c=Number(n.dataset.col),seen=s.beats.slice(0,b.step+1).some(x=>x.kind===b.kind&&x.index===b.index&&x.hit===b.hit&&x.col===c);n.classList.toggle('lit',c===b.col);n.classList.toggle('seen',seen||b.col===0);});
   }
  }
  const p=freeze!==null||reduce.matches?1:Math.min(1,Math.max(0,(t-b.at)/.8)),f=p*p*(3-2*p);
  if(s.stage&&asset==='stage'){const id=k+':'+Math.round(f*40);if(stageCache!==id){$('plate').innerHTML=window.SourceStage(s.stage,b.step,f);stageCache=id}}
  if(shape&&current&&prev){const box=current.map((v,i)=>prev[i]+(v-prev[i])*f);['x','y','width','height'].forEach((v,i)=>shape.setAttribute(v,box[i]));if(lens){const [x,y,w,h]=box,size=Math.max(260,w+24),full=frame.viewBox.baseVal,yh=Math.max(68,h+14);lens.setAttribute('viewBox',`${Math.max(full.x,Math.min(x+w/2-size/2,full.x+full.width-size))} ${Math.max(full.y,Math.min(y+h/2-yh/2,full.y+full.height-yh))} ${size} ${yh}`)}if(frame.dataset.reveal!==`${k}/${Math.round(f*30)}`){for(const v of phases)v.el.style.opacity=v.opacity*(v.i<b.step?1:v.i>b.step?.14:.14+.86*f);frame.dataset.reveal=`${k}/${Math.round(f*30)}`;}}
  $('clock').textContent=fmt(t)+(Number.isFinite(audio.duration)?' / '+fmt(audio.duration):'');if(Number.isFinite(audio.duration)){$('scrub').max=audio.duration;$('scrub').value=t}
 }
 function loop(){sync();if(!audio.paused&&!audio.ended)raf=requestAnimationFrame(loop)}
 function seek(t,play){audio.pause();freeze=t;desired=t;if(audio.readyState)audio.currentTime=t;sync();if(play)start()}
 async function start(){
   if(loading)return;loading=true;
   try{if(location.protocol!=='file:'&&!audio.dataset.ready&&(!audio.seekable.length||audio.seekable.end(0)<(audio.duration||0)-.2)){
     const r=await fetch(audio.src);if(!r.ok)throw Error();const blob=await r.blob();audio.src=URL.createObjectURL(blob);audio.dataset.ready='1';await new Promise((ok,no)=>{audio.addEventListener('loadedmetadata',ok,{once:true});audio.addEventListener('error',no,{once:true})});
   }if(desired!==null)audio.currentTime=desired;desired=null;freeze=null;await audio.play()}catch{$('play').textContent='重试播放'}finally{loading=false}
 }
 $('play').onclick=()=>{if(!audio.paused)return audio.pause();if(audio.ended)desired=0;start()};
 sh.querySelector('nav').onclick=e=>{const n=e.target.closest('[data-scene]');if(n)seek(d.scenes[+n.dataset.scene].beats[0].at,!audio.paused)};
 $('steps').onclick=e=>{const n=e.target.closest('[data-step]');if(n)seek(d.scenes[film[active].scene].beats[+n.dataset.step].at,false)};
 $('scrub').oninput=e=>seek(+e.target.value,false);
 audio.onplaying=()=>{cancelAnimationFrame(raf);$('play').textContent='Ⅱ 暂停';loop()};audio.onpause=()=>{cancelAnimationFrame(raf);$('play').textContent='▶ 继续播放';sync()};audio.onended=()=>{$('play').textContent='↻ 从头播放';sync()};audio.ontimeupdate=sync;audio.onloadedmetadata=sync;
 $('theme').onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';asset='';active=-1;sync()};
 const ent=Number(entry?.[1]||1)-1,step=Number(entry?.[2]||1)-1;if(d.scenes[ent])desired=freeze=(d.scenes[ent].beats[step]||d.scenes[ent].beats[0]).at;sync();
})();
