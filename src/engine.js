'use strict';
/* =========================================================
   Road Trip West – engine (helpers, state, gamification, components)
   ========================================================= */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
function h(tag,attrs,...kids){
  const el=document.createElement(tag);
  if(attrs) for(const k in attrs){ const v=attrs[k]; if(v==null||v===false) continue;
    if(k==='class') el.className=v; else if(k==='html') el.innerHTML=v; else if(k==='style') el.style.cssText=v;
    else if(k.slice(0,2)==='on'&&typeof v==='function') el.addEventListener(k.slice(2),v);
    else el.setAttribute(k,v===true?'':v); }
  kids.flat(Infinity).forEach(c=>{ if(c==null||c===false) return; el.append(c.nodeType?c:document.createTextNode(String(c))); });
  return el;
}
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function norm(s){ return String(s==null?'':s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/^[\s"]+|[\s.!?,;:"]+$/g,'').trim(); }
function wc(s){ const m=String(s||'').match(/[A-Za-zÀ-ÿ0-9]+(?:['’-][A-Za-zÀ-ÿ0-9]+)*/g); return m?m.length:0; }
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function rich(s){ if(s==null) return ''; return String(s)
  .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,t,id)=>`<button type="button" class="w${S.words[id]?' caught':''}" data-v="${id}">${t}</button>`)
  .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\{name\}/g,esc(S.name||'you')); }
function plain(s){ return String(s).replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g,'$1').replace(/\*\*/g,''); }
function shake(el){ if(!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
function today(){ return new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}); }
function fileSafe(s){ return String(s||'student').trim().replace(/[^A-Za-z0-9ÄÖÜäöüß_-]+/g,'_')||'student'; }
function download(name,text){
  const blob=new Blob(['﻿'+text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=h('a',{href:url,download:name,style:'display:none'});
  document.body.append(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); },5000);
  toast('⬇️ Saving '+name);
}
function insertAt(ta,text){
  const v=ta.value; const s=(typeof ta.selectionStart==='number')?ta.selectionStart:v.length; const e=(typeof ta.selectionEnd==='number')?ta.selectionEnd:v.length;
  const before=v.slice(0,s); const pad=(before&&!/\s$/.test(before))?' ':'';
  ta.value=before+pad+text+v.slice(e); const pos=(before+pad+text).length;
  try{ ta.focus(); ta.setSelectionRange(pos,pos); }catch(err){}
  ta.dispatchEvent(new Event('input'));
}
function fmtTime(s){ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }

/* ---------- state ---------- */
const SKEY='roadtrip-west-v1';
function defState(){ return {v:1,name:'',miles:0,streak:0,best:0,st:{},words:{},badges:{},hs:{rodeo:0,trail:0,match:0},texts:{},roles:{},partner:{},flags:{},pred:{},predScore:0,phrases:[],sound:false,seenIntro:false}; }
let S=defState();
try{ const raw=localStorage.getItem(SKEY); if(raw) S=Object.assign(defState(),JSON.parse(raw)); }catch(e){}
function save(){ try{ localStorage.setItem(SKEY,JSON.stringify(S)); }catch(e){} }
function stS(id){ if(!S.st[id]) S.st[id]={step:0,max:0,steps:{},done:false}; return S.st[id]; }
let NAV=0;

/* ---------- ranks, miles, streaks ---------- */
const RANKS=[{m:0,n:'Greenhorn',e:'🌱'},{m:250,n:'Trail Rider',e:'🐎'},{m:700,n:'Scout',e:'🧭'},{m:1300,n:'Pathfinder',e:'🗺️'},{m:2000,n:'Trailblazer',e:'🔥'},{m:2800,n:'Road Trip Legend',e:'🏆'}];
function rankOf(m){ let r=RANKS[0]; RANKS.forEach(x=>{ if(m>=x.m) r=x; }); return r; }
function nextRank(m){ return RANKS.find(x=>x.m>m)||null; }
function addMiles(n,label){
  if(!n) return; const b=rankOf(S.miles); S.miles+=n; save();
  toast('+'+n+' mi'+(label?' · '+label:''),'mi'); updateHud();
  const a=rankOf(S.miles); if(a!==b) rankUp(a);
  checkBadges();
}
function streakUp(){ S.streak++; if(S.streak>S.best) S.best=S.streak; save(); if(S.streak%5===0) addMiles(10,'🔥 '+S.streak+' in a row!'); updateHud(); }
function streakReset(){ if(S.streak){ S.streak=0; save(); updateHud(); } }
function updateHud(){
  const m=$('#hm'); if(!m) return; const ds=String(Math.min(S.miles,99999)).padStart(4,'0');
  if(m.dataset.v!==ds){ m.innerHTML=ds.split('').map(d=>'<i>'+d+'</i>').join(''); if(m.dataset.v) { m.classList.remove('tick'); void m.offsetWidth; m.classList.add('tick'); } m.dataset.v=ds; }
  const r=rankOf(S.miles),n=nextRank(S.miles); const pct=n?Math.round((S.miles-r.m)/(n.m-r.m)*100):100;
  $('#hr').innerHTML='<span class="hr-e">'+r.e+'</span><span class="hr-t"><span class="hr-lv">Lv '+(RANKS.indexOf(r)+1)+'</span><span class="rn">'+r.n+'</span><span class="hr-xp"><span style="width:'+pct+'%"></span></span></span>';
  const st=$('#hs'); st.classList.toggle('hidden',S.streak<3); st.textContent='🔥 ×'+S.streak;
}

/* ---------- sound ---------- */
let AC=null;
function sfx(k){ if(!S.sound) return; try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume();
  const seq={ok:[660,990],no:[200,150],win:[523,659,784,1047],badge:[784,988,1175,1568]}[k]||[440];
  const t0=AC.currentTime;
  seq.forEach((f,i)=>{ const o=AC.createOscillator(),g=AC.createGain(); o.type=k==='no'?'square':'triangle'; o.frequency.value=f; o.connect(g); g.connect(AC.destination);
    const t=t0+i*0.09; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(k==='no'?0.04:0.12,t+0.015); g.gain.exponentialRampToValueAtTime(0.0001,t+0.16); o.start(t); o.stop(t+0.18); });
}catch(e){} }

/* ---------- toasts, modals, confetti ---------- */
function toast(msg,cls){ const box=$('#toasts'); if(!box) return; while(box.children.length>2) box.firstChild.remove();
  const t=h('div',{class:'toast '+(cls||'')},msg); box.append(t); setTimeout(()=>t.classList.add('out'),1700); setTimeout(()=>t.remove(),2200); }
function modal(content,opts){ opts=opts||{}; const ov=h('div',{class:'overlay'}); const box=h('div',{class:'modal '+(opts.cls||'')});
  let closed=false; const close=()=>{ if(closed) return; closed=true; ov.classList.add('closing'); setTimeout(()=>ov.remove(),180); if(opts.onClose) opts.onClose(); };
  if(!opts.noX) box.append(h('button',{class:'mclose','aria-label':'Close',onclick:close},'✕'));
  box.append(content); ov.append(box); if(!opts.sticky) ov.addEventListener('click',e=>{ if(e.target===ov) close(); });
  document.body.append(ov); return close; }
const popQ=[]; let popOpen=false;
function queuePop(fn){ popQ.push(fn); if(!popOpen) nextPop(); }
function nextPop(){ const fn=popQ.shift(); if(!fn){ popOpen=false; return; } popOpen=true; setTimeout(()=>fn(()=>nextPop()),250); }
function rankUp(r){ queuePop(done=>{ sfx('badge'); confetti(); let cl;
  cl=modal(h('div',{class:'center'},h('div',{class:'lvup'},'Level up!'),h('div',{class:'popbadge'},patch(r.e,PARK.forest,120)),h('div',{class:'kicker'},'Level '+(RANKS.indexOf(r)+1)+' · new rank'),h('h2',{class:'disp'},r.n),
    h('p',{},'Keep collecting miles to reach the next rank.'),h('button',{class:'btn primary',onclick:()=>cl()},'Awesome! 🎉')),{onClose:done}); }); }
function confetti(){ const cols=['#C8642A','#E2A14A','#2C5A3F','#F3EBDD','#8C3F1F','#5E7F4F']; const box=h('div',{class:'confetti'});
  for(let i=0;i<70;i++) box.append(h('i',{style:`left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-delay:${Math.random()*0.7}s;animation-duration:${1.8+Math.random()*1.5}s`}));
  document.body.append(box); setTimeout(()=>box.remove(),4000); }

/* ---------- badges ---------- */
function doneCount(){ return STATIONS.filter(s=>stS(s.id).done).length; }
function caughtCount(){ return VOCAB.filter(v=>S.words[v.id]).length; }
function checkBadges(){ BADGES.forEach(b=>{ let ok=false; try{ ok=b.f(); }catch(e){}
  if(!S.badges[b.id]&&ok){ S.badges[b.id]=Date.now(); save();
    queuePop(done=>{ sfx('badge'); let cl; cl=modal(h('div',{class:'center'},h('div',{class:'popbadge'},patch(b.e,PARK.rust,120)),h('div',{class:'kicker'},'Badge unlocked'),h('h2',{class:'disp'},b.n),h('p',{},b.d),h('button',{class:'btn primary',onclick:()=>cl()},'Cool! 😎')),{onClose:done}); }); } }); }

/* ---------- words ---------- */
function wordPop(id){ const v=VMAP[id]; if(!v) return; const caught=!!S.words[id];
  const body=h('div',{class:'wordpop'},h('div',{class:'kicker'},'Word'),h('h2',{},v.en),h('p',{class:'def'},v.def));
  const close=modal(body,{cls:'sheet'});
  if(caught) body.append(h('div',{class:'caughtnote'},'✓ Already in your Word Catcher 🧺'));
  else body.append(h('button',{class:'btn primary',onclick:()=>{ catchWord(id); close(); }},'🧺 Catch this word (+5 mi)')); }
function catchWord(id,silent){ if(S.words[id]) return false; S.words[id]={box:1,n:0}; save();
  $$('button.w[data-v="'+id+'"]').forEach(b=>b.classList.add('caught'));
  if(!silent){ sfx('ok'); addMiles(5,'Word caught 🧺'); } else checkBadges(); return true; }
document.addEventListener('click',e=>{ const w=e.target.closest&&e.target.closest('button.w'); if(w){ e.preventDefault(); e.stopPropagation(); wordPop(w.dataset.v); } },true);

/* ---------- shared UI bits ---------- */
function phraseGrid(phr){ return h('div',{class:'phrgrid'},phr.map(g=>h('div',{class:'phr'},h('b',{},g.h),h('ul',{},g.p.map(p=>h('li',{},p)))))); }
function roleChooser(key,names,cb){ return h('div',{class:'card rolepick'},h('h3',{},'🤝 Who is Partner A, who is Partner B?'),h('p',{},'Decide with your partner first. Then tap your role.'),
  h('div',{class:'row center'},['A','B'].map(x=>h('button',{class:'btn role r'+x,onclick:()=>{ S.roles[key]=x; save(); cb(); }},'I’m Partner '+x+(names?' – '+names[x]:''))))); }
function timerEl(mins){ let left=mins*60,iv=null; const my=NAV; const disp=h('span',{class:'tdisp'},fmtTime(left));
  const b=h('button',{class:'btn ghost sm',onclick:()=>{ if(iv){ clearInterval(iv); iv=null; b.textContent='▶ Continue'; return; }
    iv=setInterval(()=>{ if(NAV!==my){ clearInterval(iv); return; } left--; disp.textContent=fmtTime(left); if(left<=0){ clearInterval(iv); iv=null; disp.textContent='⏰ Time’s up!'; sfx('win'); } },1000); b.textContent='⏸ Pause'; }},'▶ Start timer');
  return h('div',{class:'timer'},'⏱️ ',disp,b); }
function blogCard(b){ const card=h('div',{class:'blog'});
  card.append(h('div',{class:'blog-top'},h('div',{class:'blog-av',style:'background:'+b.col},b.name[0]),h('div',{},h('div',{class:'blog-name'},b.name+' ('+b.age+')'),h('div',{class:'blog-meta'},b.meta))));
  card.append(h('h3',{class:'blog-h'},b.title)); b.paras.forEach(p=>card.append(h('p',{html:rich(p.replace(/\{\{|\}\}/g,''))}))); return card; }

/* =========================================================
   Station runner
   ========================================================= */
function isUnlocked(i){ return i===0||stS(STATIONS[i-1].id).done; }
function makeApi(id,idx,onDone){ const st=stS(id); const revisit=!!(st.steps[idx]&&st.steps[idx].done); const tally={c:0,t:0}; let finished=false;
  return { revisit,id,idx,
    item(ok,first){ first=first!==false; if(first){ tally.t++; if(ok) tally.c++; }
      if(ok){ sfx('ok'); if(!revisit){ addMiles(first?10:3); streakUp(); } } else { sfx('no'); if(!revisit) streakReset(); } },
    miss(){ sfx('no'); if(!revisit) streakReset(); },
    bonus(n,l){ if(!revisit) addMiles(n,l); },
    done(){ if(finished) return; finished=true; if(!revisit){ st.steps[idx]={done:true,c:tally.c,t:tally.t}; save(); } onDone(); } }; }

function openStation(id,idx){
  const si=STATIONS.findIndex(s=>s.id===id); const D=STATIONS[si];
  if(!isUnlocked(si)){ toast('🔒 Finish the station before this one first!'); return; }
  NAV++; const st=stS(id);
  if(idx==null) idx=st.done?0:Math.min(st.step||0,D.steps.length-1);
  st.step=idx; if(idx>st.max) st.max=idx; save();
  const app=$('#app'); app.innerHTML=''; const step=D.steps[idx];
  app.append(h('div',{class:'st-head'},h('button',{class:'btn ghost sm',onclick:()=>go('home')},'◀ Map'),
    h('div',{class:'st-title'},patch(D.e,D.col,54),h('div',{},h('div',{class:'kicker'},'Station '+D.n+' / 8 · '+D.sub),h('h2',{class:'disp'},D.t)))));
  const dots=h('div',{class:'dots'});
  D.steps.forEach((s,i)=>{ const ok=st.steps[i]&&st.steps[i].done; const reach=i<=st.max||st.done;
    dots.append(h('button',{class:'dot'+(i===idx?' cur':'')+(ok?' ok':''),disabled:!reach,title:s.title||'',onclick:()=>openStation(id,i)},String(i+1))); });
  app.append(dots,h('div',{class:'step-title'},'Step '+(idx+1)+' of '+D.steps.length+(step.title?' · '+step.title:'')));
  const body=h('div',{class:'stepbody'}); app.append(body);
  const last=idx===D.steps.length-1;
  const back=h('button',{class:'btn ghost',onclick:()=>idx>0?openStation(id,idx-1):go('home')},'◀ Back');
  const next=h('button',{class:'btn primary'},last?'Finish station 🏁':'Next ▶');
  app.append(h('div',{class:'stepnav'},back,next));
  const already=!!(st.steps[idx]&&st.steps[idx].done); next.disabled=!already;
  next.onclick=()=>{ if(next.disabled) return; if(last) finishStation(id); else openStation(id,idx+1); };
  const api=makeApi(id,idx,()=>{ if(next.disabled){ next.disabled=false; next.classList.add('pulse'); } });
  if(already&&!['story','info','read'].includes(step.type)) body.append(h('div',{class:'practice-note'},'🔁 Practice mode – you have finished this step already (no extra miles).'));
  if(step.intro) body.append(h('div',{class:'task',html:rich(step.intro)}));
  try{ C[step.type](step,body,api); }catch(e){ console.error(e); body.append(h('div',{class:'card'},'Oops – something went wrong here. Tap Next to continue.')); api.done(); }
  window.scrollTo(0,0); updateHud();
}
function finishStation(id){
  const D=STATIONS.find(s=>s.id===id); const st=stS(id); const first=!st.done; let newWords=0;
  if(first){ let c=0,t=0; Object.keys(st.steps).forEach(k=>{ c+=st.steps[k].c||0; t+=st.steps[k].t||0; });
    const acc=t?c/t:1; st.acc=acc; st.stars=acc>=0.9?3:acc>=0.7?2:1; st.done=true; st.doneAt=Date.now();
    VOCAB.filter(v=>v.st===D.n).forEach(v=>{ if(catchWord(v.id,true)) newWords++; }); save(); }
  go('home');
  queuePop(done=>{ sfx('win'); if(first) confetti(); const nx=STATIONS[D.n]; let cl;
    cl=modal(h('div',{class:'center'},
      h('div',{class:'stamp',style:'--sc:'+D.col+';width:170px;margin:0 auto;transform:rotate(-6deg)'},h('div',{class:'se'},D.e),h('div',{class:'sn'},D.t),h('div',{class:'sd'},today())),
      h('h2',{style:'margin-top:14px'},first?'Station complete!':'Well done!'),
      h('div',{class:'stars',style:'font-size:34px'},'★'.repeat(st.stars||1)+'☆'.repeat(3-(st.stars||1))),
      h('p',{},first?('You answered '+Math.round((st.acc||1)*100)+'% correctly on the first try. +50 miles!'):'You practised this station again.'),
      newWords?h('p',{},'🧺 '+newWords+' new words went into your Word Catcher.'):null,
      first&&nx?h('p',{},h('b',{},'🔓 Next stop unlocked: '+nx.e+' '+nx.t)):null,
      first&&D.unlockNote?h('p',{html:D.unlockNote}):null,
      h('button',{class:'btn primary big',onclick:()=>cl()},first&&!nx?'See my certificate 🏆':'Back to the map 🗺️')),{onClose:()=>{ done(); if(first&&!nx) setTimeout(showCertificate,400); }});
  });
  if(first) addMiles(50,'Station complete!');
}

/* =========================================================
   Components
   ========================================================= */
const C={};
C.story=(s,el,api)=>{
  if(s.scene) el.append(h('div',{class:'scene'},h('div',{class:'scene-emoji'},s.scene.e),h('div',{html:rich(s.scene.t)})));
  const chat=h('div',{class:'chat'});
  s.lines.forEach((l,i)=>{ const d='animation-delay:'+(i*0.18)+'s';
    if(l.who==='nar'){ chat.append(h('div',{class:'narr',style:d,html:rich(l.t)})); return; }
    if(l.who==='phone'){ chat.append(h('div',{class:'phone brow',style:d},h('div',{},h('div',{class:'ph-h'},l.from),...l.msgs.map(m=>h('div',{class:'msg'},m))))); return; }
    const c=CH[l.who]; chat.append(h('div',{class:'brow'+(l.who==='you'?' me':''),style:d},h('div',{class:'av',style:'background:'+c.c},c.e),
      h('div',{class:'bub'},h('div',{class:'who',style:'color:'+c.c},l.who==='you'?(S.name||'You'):c.n),h('div',{html:rich(l.t)})))); });
  el.append(chat);
  if(s.task) el.append(h('div',{class:'card mission',html:'<div class="mission-h">🎯 Your mission</div>'+rich(s.task)}));
  api.done();
};
C.info=(s,el,api)=>{ el.append(h('div',{class:s.cls||'card prose',html:rich(typeof s.html==='function'?s.html():s.html)})); api.done(); };
C.read=(s,el,api)=>{
  if(s.tip) el.append(h('div',{class:'tip',html:rich(s.tip)}));
  const inner=h('div',{class:'webbody'}); if(s.banner) inner.append(h('div',{class:'webbanner'},s.banner));
  inner.append(h('h2',{class:'webh'},s.h)); s.paras.forEach(p=>inner.append(h('p',{html:rich(p)})));
  el.append(h('div',{class:'webpage'},h('div',{class:'webbar'},h('span',{class:'wdots'},'● ● ●'),h('span',{class:'wurl'},'🔒 '+s.site)),inner));
  api.done();
};
C.mc=(s,el,api)=>{ let left=s.qs.length;
  s.qs.forEach((q,qi)=>{ const card=h('div',{class:'card q'}); card.append(h('div',{class:'qtext'},h('span',{class:'qn'},String(qi+1)),h('span',{html:' '+rich(q.q)})));
    const box=h('div',{class:'opts'}); let first=true,solved=false;
    shuffle(q.o.map((t,i)=>({t,i}))).forEach(o=>{ const b=h('button',{class:'opt',type:'button',onclick:()=>{ if(solved||b.disabled) return; const ok=o.i===(q.a||0); api.item(ok,first); first=false;
        if(ok){ solved=true; b.classList.add('ok'); $$('.opt',box).forEach(x=>x.disabled=true); if(q.fb) card.append(h('div',{class:'fb ok',html:'✓ '+rich(q.fb)})); if(--left===0) api.done(); }
        else { b.classList.add('bad'); b.disabled=true; shake(b); } }},o.t); box.append(b); });
    card.append(box); el.append(card); });
};
C.tf=(s,el,api)=>{ let left=s.items.length;
  s.items.forEach((it,i)=>{ const card=h('div',{class:'card q'}); card.append(h('div',{class:'qtext'},h('span',{class:'qn'},String(i+1)),' '+it.s));
    const row=h('div',{class:'row'}); let first=true,solved=false;
    [[true,'✔ True'],[false,'✘ False']].forEach(([v,l])=>{ const b=h('button',{class:'opt sm',type:'button',onclick:()=>{ if(solved||b.disabled) return; const ok=v===it.a; api.item(ok,first); first=false;
        if(ok){ solved=true; b.classList.add('ok'); $$('.opt',row).forEach(x=>x.disabled=true); if(it.fb) card.append(h('div',{class:'fb ok',html:'✓ '+rich(it.fb)})); if(--left===0) api.done(); }
        else { b.classList.add('bad'); b.disabled=true; shake(b); } }},l); row.append(b); });
    card.append(row); el.append(card); });
};
C.match=(s,el,api)=>{ const L=h('div',{class:'mcol'}),R=h('div',{class:'mcol'}); let selL=null,selR=null,left=s.pairs.length;
  const colors=['#fde2c8','#d6ecf3','#e3efd9','#f1e0f5','#fff1bf','#f9d9d9','#dfe6fb','#d9f2ec','#f5e6d3']; let ci=0;
  const ls=s.pairs.map((p,i)=>{ const b=h('button',{class:'mitem',type:'button'},p[0]); b._i=i; b._first=true;
    b.onclick=()=>{ if(b.classList.contains('done')) return; if(selL) selL.classList.remove('sel'); selL=b; b.classList.add('sel'); tryPair(); }; return b; });
  const rights=s.pairs.map((p,i)=>({t:p[1],i})).concat((s.extra||[]).map(t=>({t,i:-1})));
  const rs=shuffle(rights).map(r=>{ const b=h('button',{class:'mitem',type:'button'},r.t); b._i=r.i;
    b.onclick=()=>{ if(b.classList.contains('done')) return; if(selR) selR.classList.remove('sel'); selR=b; b.classList.add('sel'); tryPair(); }; return b; });
  (s.shuffleLeft?shuffle(ls):ls).forEach(b=>L.append(b)); rs.forEach(b=>R.append(b));
  function tryPair(){ if(!selL||!selR) return; const a=selL,b=selR; selL=selR=null; const ok=a._i===b._i; api.item(ok,a._first); a._first=false;
    if(ok){ const c=colors[ci++%colors.length]; [a,b].forEach(x=>{ x.classList.remove('sel'); x.classList.add('done'); x.style.background=c; }); if(--left===0) api.done(); }
    else [a,b].forEach(x=>{ x.classList.remove('sel'); shake(x); }); }
  el.append(h('div',{class:'pool-label'},'Tap a card on the left, then its partner on the right.'),h('div',{class:'mgrid'},L,R));
};
C.sort=(s,el,api)=>{ const items=s.itemsFn?s.itemsFn():s.items; const pool=h('div',{class:'pool'}); const cats=h('div',{class:'cats'}); let sel=null; let left=items.filter(i=>!i.pre).length; const catEls={};
  s.cats.forEach(c=>{ const box=h('div',{class:'cat',style:c.col?'--cc:'+c.col:''},h('div',{class:'cat-h'},c.l),h('div',{class:'cat-items'}));
    box.addEventListener('click',()=>{ if(!sel){ box.classList.remove('hint'); void box.offsetWidth; box.classList.add('hint'); toast('Tap a card first ☝️'); return; } place(sel,c.id,box); });
    catEls[c.id]=box; cats.append(box); });
  shuffle(items).forEach(it=>{ const chip=h('button',{class:'sortchip',type:'button'},it.t); chip._it=it; chip._first=true;
    if(it.pre){ chip.classList.add('placed','pre'); chip.disabled=true; $('.cat-items',catEls[it.c]).append(chip); return; }
    chip.onclick=e=>{ e.stopPropagation(); if(chip.classList.contains('placed')) return; $$('.sortchip.sel',el).forEach(x=>x.classList.remove('sel')); sel=chip; chip.classList.add('sel'); };
    pool.append(chip); });
  function place(chip,cid,box){ const ok=chip._it.c===cid; api.item(ok,chip._first); chip._first=false;
    if(ok){ chip.classList.remove('sel'); chip.classList.add('placed'); $('.cat-items',box).append(chip); sel=null; if(--left===0){ pool.append(h('div',{class:'pool-done'},'✓ All sorted!')); api.done(); } }
    else shake(chip); }
  el.append(h('div',{class:'pool-label'},'Tap a card, then tap the right box.'),pool,cats); if(left===0) api.done();
};
C.gaps=(s,el,api)=>{ const card=h('div',{class:'card gaptext'}); const gaps=[];
  s.text.split(/(\{[^}]+\})/).forEach(p=>{ const m=p.match(/^\{([^}]+)\}$/);
    if(m){ const ans=m[1].split('|'); const inp=h('input',{class:'gap',type:'text',autocapitalize:'off',autocomplete:'off',autocorrect:'off',spellcheck:'false',size:Math.max(7,ans[0].length+2)}); gaps.push({inp,ans,tried:false,ok:false}); card.append(inp); }
    else if(p) card.insertAdjacentHTML('beforeend',rich(p).replace(/\n/g,'<br>')); });
  const fb=h('div',{class:'fbline'}); const btn=h('button',{class:'btn primary'},'Check ✓'); const show=h('button',{class:'btn ghost hidden'},'💡 Show answers'); let checks=0,fin=false;
  btn.onclick=()=>{ let empty=false; gaps.forEach(g=>{ if(g.ok) return; const v=norm(g.inp.value); if(!v){ empty=true; return; }
      const ok=g.ans.some(a=>norm(a)===v); api.item(ok,!g.tried); g.tried=true;
      if(ok){ g.ok=true; g.inp.classList.remove('bad'); g.inp.classList.add('ok'); g.inp.readOnly=true; } else { g.inp.classList.add('bad'); shake(g.inp); } });
    checks++; if(gaps.every(g=>g.ok)) finish(); else { fb.textContent=empty?'Fill in all the gaps, then check again.':'Not quite – look at the red gaps again.'; if(checks>=2) show.classList.remove('hidden'); } };
  show.onclick=()=>{ gaps.forEach(g=>{ if(g.ok) return; if(!g.tried) api.item(false,true); g.tried=true; g.ok=true; g.inp.value=g.ans[0]; g.inp.classList.remove('bad'); g.inp.classList.add('shown'); g.inp.readOnly=true; }); finish(); };
  gaps.forEach((g,i)=>g.inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); const n=gaps.slice(i+1).find(x=>!x.ok); if(n) n.inp.focus(); else btn.click(); } }));
  function finish(){ if(fin) return; fin=true; btn.classList.add('hidden'); show.classList.add('hidden'); fb.textContent='✓ Done! Great work.'; fb.style.color='var(--green)'; api.done(); }
  el.append(card,h('div',{class:'row'},btn,show),fb);
};
C.chips=(s,el,api)=>{ let left=0;
  s.items.forEach((it,i)=>{ const row=h('div',{class:'card chiprow'}); row.append(h('span',{class:'qn'},String(i+1))); const line=h('div',{class:'chipline'});
    it.split(/(\(\([^)]*\)\))/).forEach(seg=>{ const m=seg.match(/^\(\(([^)]*)\)\)$/); if(!m){ if(seg) line.insertAdjacentHTML('beforeend',rich(seg)); return; }
      left++; const opts=m[1].split('|').map(x=>({t:x.replace(/\*$/,''),ok:/\*$/.test(x)})); const grp=h('span',{class:'cgrp'}); let first=true,solved=false;
      shuffle(opts).forEach(o=>{ const b=h('button',{class:'cbtn',type:'button',onclick:()=>{ if(solved||b.disabled) return; api.item(o.ok,first); first=false;
          if(o.ok){ solved=true; $$('.cbtn',grp).forEach(x=>{ if(x!==b) x.remove(); }); b.classList.add('ok'); if(--left===0) api.done(); }
          else { b.classList.add('bad'); b.disabled=true; shake(b); } }},o.t); grp.append(b); });
      line.append(grp); });
    row.append(line); el.append(row); });
  if(left===0) api.done();
};
C.tapfind=(s,el,api)=>{ const total=[]; let found=0,misses=0,fin=false; const counter=h('div',{class:'counter'}); el.append(counter);
  const show=h('button',{class:'btn ghost hidden'},'💡 Show me the rest');
  const tokens=str=>str.split(/(\s+)/).filter(w=>w!=='').map(w=>/^\s+$/.test(w)?document.createTextNode(w):h('span',{class:'tok'},w));
  s.texts.forEach(tx=>{ const card=h('div',{class:'card tapcard'}); if(tx.title) card.append(h('div',{class:'tap-title'},tx.title));
    plain(tx.text).split(/\n\n/).forEach(par=>{ const p=h('p'); par.split(/(\{\{[^}]+\}\})/).forEach(seg=>{ const m=seg.match(/^\{\{([^}]+)\}\}$/);
        if(m){ const t=h('span',{class:'tgt'}); tokens(m[1]).forEach(x=>t.append(x)); total.push({el:t,text:m[1]}); p.append(t); } else tokens(seg).forEach(x=>p.append(x)); });
      card.append(p); });
    el.append(card); });
  const upd=()=>{ counter.textContent=(s.label||'Found')+': '+found+' / '+total.length; }; upd();
  el.addEventListener('click',e=>{ const tok=e.target.closest&&e.target.closest('.tok'); if(!tok||fin) return; const tgt=tok.closest('.tgt');
    if(tgt){ if(tgt.classList.contains('found')||tgt.classList.contains('shown')) return; tgt.classList.add('found'); found++; api.item(true,true);
      const o=total.find(x=>x.el===tgt); if(s.onFound) s.onFound(o.text); upd(); if(found===total.length) finish(); }
    else { tok.classList.add('miss'); setTimeout(()=>tok.classList.remove('miss'),500); misses++; api.miss(); if(misses>=3) show.classList.remove('hidden'); } });
  show.onclick=()=>{ total.forEach(o=>{ if(!o.el.classList.contains('found')){ o.el.classList.add('shown'); api.item(false,true); if(s.onFound) s.onFound(o.text); } }); finish(); };
  function finish(){ if(fin) return; fin=true; show.classList.add('hidden'); counter.textContent='✓ All found!'; if(s.after) el.append(h('div',{class:'card fb ok',html:rich(s.after)})); api.done(); }
  el.append(show);
};
C.build=(s,el,api)=>{ let left=s.items.length;
  s.items.forEach((it,i)=>{ const card=h('div',{class:'card q'}); card.append(h('div',{class:'qtext'},h('span',{class:'qn'},String(i+1)),h('span',{html:' '+rich(it.p)})));
    const line=h('div',{class:'buildline'}); const pool=h('div',{class:'tiles'}); let first=true,solved=false;
    shuffle(it.a.split(' ')).forEach(t=>{ const b=h('button',{class:'tile',type:'button',onclick:()=>{ if(solved) return; line.classList.remove('bad');
        if(b.parentNode===pool) line.append(b); else pool.append(b); if(pool.children.length===0) check(); }},t); pool.append(b); });
    function check(){ const ans=$$('.tile',line).map(x=>x.textContent).join(' '); const ok=[it.a].concat(it.alt||[]).some(a=>norm(a)===norm(ans)); api.item(ok,first); first=false;
      if(ok){ solved=true; line.classList.add('ok'); pool.remove(); if(--left===0) api.done(); } else { line.classList.add('bad'); shake(line); toast('Not quite – tap words to move them back.','bad'); } }
    card.append(line,pool); el.append(card); });
};
C.order=(s,el,api)=>{ const items=s.items.map((t,i)=>({t,i})); const pool=h('div',{class:'opool'}); const list=h('ol',{class:'olist'}); let tries=0;
  const slots=items.map(()=>{ const li=h('li',{class:'oslot'}); list.append(li); return li; });
  shuffle(items).forEach(it=>{ const b=h('button',{class:'ocard',type:'button',html:esc(it.t).replace(/\n/g,'<br>')}); b._i=it.i;
    b.onclick=()=>{ if(b.classList.contains('locked')) return; if(b.parentNode===pool){ const empty=slots.find(x=>!x.firstChild); if(empty) empty.append(b); } else pool.append(b);
      if(slots.every(x=>x.firstChild)) check(); }; pool.append(b); });
  function check(){ let all=true; slots.forEach((li,pos)=>{ const b=li.firstChild; const ok=b._i===pos; if(tries===0) api.item(ok,true); if(ok) b.classList.add('locked'); else all=false; }); tries++;
    if(all){ if(s.labels) slots.forEach((li,pos)=>li.firstChild.prepend(h('span',{class:'olabel'},s.labels[pos]))); if(s.after) el.append(h('div',{class:'card fb ok',html:rich(s.after)})); api.done(); }
    else { sfx('no'); toast('Green = correct. Try again with the others!','bad'); slots.forEach(li=>{ const b=li.firstChild; if(!b.classList.contains('locked')){ shake(b); setTimeout(()=>pool.append(b),600); } }); } }
  el.append(h('div',{class:'pool-label'},'Tap the parts in the right order. Tap a part again to take it back.'),list,pool);
};
const RATE_L={good:'👍 Good',ok:'👌 OK',bad:'👎 Not so good'};
C.rate=(s,el,api)=>{ let left=0;
  s.groups.forEach(g=>{ el.append(h('h3',{class:'sub'},g.title)); g.items.forEach(it=>{ left++; const card=h('div',{class:'card rate'}); card.append(h('div',{class:'rate-t'},'“'+it.t+'”'));
      const row=h('div',{class:'row'}); const fb=h('div',{class:'fb hidden'}); let done=false;
      Object.keys(RATE_L).forEach(k=>{ const b=h('button',{class:'opt sm',type:'button','data-k':k,onclick:()=>{ if(done) return; done=true; const ok=k===it.a; api.item(ok,true);
          b.classList.add(ok?'ok':'bad'); if(!ok) $('[data-k="'+it.a+'"]',row).classList.add('ok'); fb.classList.remove('hidden');
          fb.innerHTML=(ok?'✓ We agree! ':'Our view: <b>'+RATE_L[it.a]+'</b> – ')+it.why; if(--left===0) api.done(); }},RATE_L[k]); row.append(b); });
      card.append(row,fb); el.append(card); }); });
};
C.write=(s,el,api)=>{ const T=S.texts;
  if(s.mapView) el.append(mapViewer({compact:true}).el);
  if(s.show){ const html=s.show(); if(html) el.append(h('div',{class:'card ref',html:html})); }
  const card=h('div',{class:'card writer'}); el.append(card); let fld=null;
  if(s.field){ card.append(h('label',{class:'flabel'},s.field.l)); fld=h('input',{class:'field',type:'text',placeholder:s.field.ph||'',autocomplete:'off',autocorrect:'off',spellcheck:'false'});
    fld.value=T[s.key+'_f']||''; fld.addEventListener('input',()=>{ T[s.key+'_f']=fld.value; save(); upd(); }); card.append(fld); }
  card.append(h('label',{class:'flabel'},s.label||'Your text'));
  const ta=h('textarea',{rows:s.rows||9,placeholder:s.ph||'Start writing here …',autocomplete:'off',autocorrect:'off',spellcheck:'false'}); ta.value=T[s.key]||''; card.append(ta);
  const bar=h('div',{class:'meter-bar'}); const cnt=h('div',{class:'count'}); card.append(h('div',{class:'meter'},bar),cnt);
  if(s.chips){ const cb=h('div',{class:'chipgroups'}); (typeof s.chips==='function'?s.chips():s.chips).forEach(g=>{ cb.append(h('div',{class:'chipg'},h('div',{class:'chipg-h'},g.h),
      h('div',{class:'chips'},g.p.map(p=>h('button',{class:'chip',type:'button',onclick:()=>insertAt(ta,p.replace(/\s*…\s*$/,'').trim()+' ')},p))))); });
    card.append(h('div',{class:'chips-label'},'🧰 Useful phrases – tap to add them to your text'),cb); }
  const cl=h('ul',{class:'checklist'}); if(s.checks) card.append(h('div',{class:'chips-label'},'✅ Checklist'),cl);
  const btn=h('button',{class:'btn primary'},s.doneLabel||'Save & finish ✓'); const row=h('div',{class:'row'},btn);
  if(s.dl) row.append(h('button',{class:'btn ghost',onclick:()=>{ const d=s.dl(); download(d.file,d.text); }},'⬇️ Download as file'));
  const hint=h('div',{class:'hint'}); card.append(row,hint);
  function upd(){ const n=wc(ta.value); cnt.textContent=n+' words'+(s.target?' · aim for '+s.target:''); const mx=s.max||Math.round(s.min*1.6);
    bar.style.width=Math.min(100,n/mx*100)+'%'; bar.classList.toggle('ok',n>=s.min);
    if(s.checks){ cl.innerHTML=''; s.checks.forEach(c=>{ const ok=!!c.f(ta.value,fld?fld.value:'',n); cl.append(h('li',{class:ok?'ok':''},(ok?'✅ ':'⬜ ')+c.l+(c.bonus?' (bonus +'+c.bonus+' mi)':''))); }); }
    const needF=s.field&&s.field.req&&!fld.value.trim(); btn.disabled=n<s.min||needF;
    hint.textContent=n<s.min?'Write at least '+s.min+' words to finish.':(needF?'Don’t forget: '+s.field.l.toLowerCase()+'.':''); }
  ta.addEventListener('input',()=>{ T[s.key]=ta.value; save(); upd(); });
  btn.onclick=()=>{ if(btn.disabled) return; T[s.key+'_done']=1; const flag=s.flag||('w_'+s.key);
    if(!api.revisit&&!S.flags[flag]){ S.flags[flag]=1; api.bonus(s.miles||40,'Text finished ✍️'); }
    (s.checks||[]).forEach(c=>{ if(c.bonus&&c.id&&!S.flags[c.id]&&c.f(ta.value,fld?fld.value:'',wc(ta.value))){ S.flags[c.id]=1; addMiles(c.bonus,'Bonus!'); } });
    save(); if(s.onDone) s.onDone(); checkBadges(); toast('💾 Saved!'); api.done(); };
  upd();
};
C.partner=(s,el,api)=>{ const T=S.texts; const card=h('div',{class:'card partner'}); el.append(card);
  card.append(h('div',{class:'partner-h'},'🤝 Partner stop'),h('h3',{},s.h)); if(s.text) card.append(h('div',{class:'prose',html:rich(s.text)}));
  const roleBox=h('div'),stepsBox=h('div'),notesBox=h('div',{class:'notes'}); card.append(roleBox,stepsBox);
  if(s.phr) card.append(h('div',{class:'chips-label'},'💬 Phrases you can use'),phraseGrid(s.phr));
  card.append(notesBox); if(s.timer) card.append(timerEl(s.timer));
  const btn=h('button',{class:'btn green big'},s.doneLabel||'✓ We’re done'); const hint=h('div',{class:'hint'}); card.append(h('div',{class:'row'},btn),hint);
  const role=()=>s.roleKey?S.roles[s.roleKey]:null;
  function draw(){ roleBox.innerHTML=''; stepsBox.innerHTML=''; notesBox.innerHTML='';
    if(s.roleKey&&!role()){ roleBox.append(roleChooser(s.roleKey,s.roleNames,draw)); chk(); return; }
    if(s.roleKey){ const r=role(); roleBox.append(h('div',{class:'rolecard r'+r},h('div',{class:'role-badge'},'You are Partner '+r),h('div',{html:rich(s.roles[r])}),
      h('button',{class:'linkbtn',onclick:()=>{ delete S.roles[s.roleKey]; save(); draw(); }},'change role'))); }
    if(s.steps) stepsBox.append(h('ol',{class:'psteps'},s.steps.map(x=>h('li',{html:rich(x)}))));
    const notes=typeof s.notes==='function'?s.notes(role()):(s.notes||[]);
    notes.forEach(n=>{ const ta=h('textarea',{rows:n.rows||3,placeholder:n.ph||'Write keywords …',autocorrect:'off',spellcheck:'false'}); ta.value=T[n.k]||'';
      ta.addEventListener('input',()=>{ T[n.k]=ta.value; save(); chk(); }); notesBox.append(h('label',{html:n.l}),ta); });
    chk(); }
  function chk(){ const notes=typeof s.notes==='function'?s.notes(role()):(s.notes||[]); const needRole=s.roleKey&&!role(); const empty=notes.some(n=>wc(T[n.k])<2);
    btn.disabled=needRole||empty; hint.textContent=needRole?'Choose your role first.':(empty?'Write down a few keywords first.':''); }
  btn.onclick=()=>{ if(btn.disabled) return; if(!S.partner[s.pid]){ S.partner[s.pid]=1; save(); api.bonus(30,'Teamwork 🤝'); } checkBadges(); api.done(); toast('🤝 Great teamwork!'); };
  draw();
};
C.teacher=(s,el,api)=>{ const card=h('div',{class:'card teacher'}); el.append(card);
  card.append(h('div',{class:'teacher-h'},'🎬 Teacher stop'),h('h3',{},'Video time: “'+s.video+'”'),
    h('ol',{},h('li',{},'Go to your teacher (or raise your hand).'),h('li',{},'Your teacher plays the video for you.'),h('li',{},'Come back and tap the green button.')));
  const roleBox=h('div'); card.append(roleBox);
  if(s.tips) card.append(h('div',{class:'tips'},h('b',{},'👂 While you watch:'),h('ul',{},s.tips.map(t=>h('li',{html:rich(t)})))));
  const btn=h('button',{class:'btn green big'},'✅ I have watched the video');
  card.append(h('div',{class:'row'},btn,h('button',{class:'btn ghost',onclick:()=>go('words')},'🧺 Waiting? Practise words')));
  function draw(){ roleBox.innerHTML=''; if(!s.roleKey) return; const r=S.roles[s.roleKey];
    if(!r){ roleBox.append(roleChooser(s.roleKey,s.roleNames,draw)); btn.disabled=true; return; }
    btn.disabled=false; roleBox.append(h('div',{class:'rolecard r'+r},h('div',{class:'role-badge'},'You are Partner '+r),h('div',{html:rich(s.roles[r])}),
      h('button',{class:'linkbtn',onclick:()=>{ delete S.roles[s.roleKey]; save(); draw(); }},'change role'))); }
  draw(); btn.onclick=()=>{ if(btn.disabled) return; api.done(); toast('🎬 Great – now let’s use what you saw!'); };
};
C.roleRead=(s,el,api)=>{ const box=h('div'); el.append(box);
  function draw(){ box.innerHTML=''; const r=S.roles[s.roleKey]; if(!r){ box.append(roleChooser(s.roleKey,s.roleNames,draw)); return; }
    const w=s.other?(r==='A'?'B':'A'):r; const b=BLOGS[w];
    box.append(h('div',{class:'rolestrip r'+r},'You are Partner '+r+' · '+(s.other?'Now read your partner’s text: ':'Read ')+b.name+'’s blog entry',
      h('button',{class:'linkbtn',onclick:()=>{ delete S.roles[s.roleKey]; save(); draw(); }},'change role')));
    if(s.note) box.append(h('div',{class:'tip',html:rich(s.note)})); box.append(blogCard(b)); api.done(); }
  draw();
};
C.rolenotes=(s,el,api)=>{ const T=S.texts; const r=S.roles[s.roleKey];
  if(!r){ el.append(roleChooser(s.roleKey,s.roleNames,()=>openStation(api.id,api.idx))); return; }
  const grid=h('div',{class:'notegrid'}); const tas=[]; const btn=h('button',{class:'btn primary'},'Save my notes ✓');
  s.cols.forEach(c=>{ const mine=c.role===r; const col=h('div',{class:'notecol '+(mine?'mine':'other')},h('h4',{},c.l),h('div',{class:'ex'},'e.g. '+c.ex));
    if(mine){ const ta=h('textarea',{rows:5,placeholder:'Your notes …',autocorrect:'off',spellcheck:'false'}); ta.value=T[c.k]||''; ta.addEventListener('input',()=>{ T[c.k]=ta.value; save(); chk(); }); tas.push(ta); col.append(ta); }
    else col.append(h('div',{class:'small'},'👂 Your partner listens for this.'));
    grid.append(col); });
  el.append(grid,h('div',{class:'row',style:'margin-top:12px'},btn));
  function chk(){ btn.disabled=tas.some(t=>wc(t.value)<3); } chk();
  btn.onclick=()=>{ if(btn.disabled) return; if(!api.revisit&&!S.flags.wrnotes){ S.flags.wrnotes=1; api.bonus(20,'Good listening 👂'); } save(); api.done(); };
};
C.segtap=(s,el,api)=>{ const q=h('div',{class:'segq'}); const b=s.blog; const card=h('div',{class:'blog'}); let qi=0,first=true;
  card.append(h('div',{class:'blog-top'},h('div',{class:'blog-av',style:'background:'+b.col},b.name[0]),h('div',{},h('div',{class:'blog-name'},b.name+' ('+b.age+')'),h('div',{class:'blog-meta'},b.meta))));
  const paras={};
  s.segs.forEach(sg=>{ const e=h(sg.k==='head'?'h3':'span',{class:'segt'+(sg.k==='head'?' blog-h':'')},sg.t); e._k=sg.k;
    e.onclick=()=>{ if(qi>=s.qs.length||e.classList.contains('found')) return; const Q=s.qs[qi]; const ok=Q.ok.includes(e._k); api.item(ok,first); first=false;
      if(ok){ e.classList.add('found'); e.dataset.label=Q.lab; qi++; first=true; showQ(); } else { shake(e); toast('Not this part – try again!','bad'); } };
    if(sg.k==='head') card.append(e); else { if(!paras[sg.p]){ paras[sg.p]=h('p'); card.append(paras[sg.p]); } paras[sg.p].append(e,' '); } });
  function showQ(){ if(qi>=s.qs.length){ q.textContent='✓ You found all the checklist points!'; q.style.background='var(--green)'; api.done(); return; } q.textContent=s.qs[qi].q; }
  el.append(q,card); showQ();
};
C.multi=(s,el,api)=>{ const T=S.texts; const sel=new Set(T[s.key+'_sel']||[]);
  const c1=h('div',{class:'card'},h('h3',{},s.q1),h('div',{class:'small'},'Choose at least '+s.min+'.')); const box=h('div',{class:'multi'});
  s.opts.forEach(o=>{ const b=h('button',{class:'mchip'+(sel.has(o)?' on':''),type:'button',onclick:()=>{ if(sel.has(o)) sel.delete(o); else sel.add(o); b.classList.toggle('on'); T[s.key+'_sel']=Array.from(sel); save(); chk(); }},o); box.append(b); });
  c1.append(box); const c2=h('div',{class:'card'},h('h3',{},s.q2)); const ob=h('div',{class:'opts'});
  s.pos.forEach(p=>{ const b=h('button',{class:'opt'+(T[s.key+'_pos']===p?' on':''),type:'button',onclick:()=>{ T[s.key+'_pos']=p; save(); $$('.opt',ob).forEach(x=>x.classList.remove('on')); b.classList.add('on'); chk(); }},p); ob.append(b); });
  c2.append(ob); const fb=h('div',{class:'card fb ok hidden',html:rich(s.fb)}); el.append(c1,c2,fb);
  function chk(){ if(sel.size>=s.min&&T[s.key+'_pos']){ fb.classList.remove('hidden'); if(!api.revisit&&!S.flags[s.key]){ S.flags[s.key]=1; api.bonus(20,'Nice thinking 💡'); } api.done(); } }
  chk();
};
C.planner=(s,el,api)=>{ const T=S.texts; let focused=null; const sugg=(T.nick_sel||[]);
  if(sugg.length) el.append(h('div',{class:'card ref'},h('h4',{},'💡 Arguments Nick agrees with (tap one to add it to the field you are working on)'),
    h('div',{class:'chips'},sugg.map(x=>h('button',{class:'chip',type:'button',onclick:()=>{ if(!focused){ toast('Tap into a field first ✍️'); return; } insertAt(focused,x+' '); }},x)))));
  el.append(h('div',{class:'tip',html:'💡 <b>Tip:</b> Put your strongest argument <b>last</b> – readers remember it best. Give an example for every argument.'}));
  const card=h('div',{class:'card writer'}); el.append(card);
  s.fields.forEach(f=>{ card.append(h('label',{class:'flabel'},f.l)); const ta=h('textarea',{rows:f.rows||2,placeholder:f.ph||'',autocorrect:'off',spellcheck:'false'}); ta.value=T['plan_'+f.k]||'';
    ta.addEventListener('focus',()=>{ focused=ta; }); ta.addEventListener('input',()=>{ T['plan_'+f.k]=ta.value; save(); chk(); }); card.append(ta); });
  const btn=h('button',{class:'btn primary'},'Save my plan ✓'); const hint=h('div',{class:'hint'}); card.append(h('div',{class:'row',style:'margin-top:10px'},btn),hint);
  function chk(){ const miss=s.fields.filter(f=>f.req&&!String(T['plan_'+f.k]||'').trim()); btn.disabled=miss.length>0; hint.textContent=miss.length?'Still missing: '+miss.map(f=>f.l.replace(/^[^A-Za-z]+/,'')).join(', '):''; }
  btn.onclick=()=>{ if(btn.disabled) return; if(!api.revisit&&!S.flags.plan){ S.flags.plan=1; api.bonus(30,'Plan ready 🗂️'); } save(); api.done(); toast('🗂️ Plan saved!'); };
  chk();
};
C.predict=(s,el,api)=>{ const card=h('div',{class:'card partner'}); el.append(card);
  card.append(h('div',{class:'partner-h'},'🤝 Partner stop'),h('h3',{},'Why has the Native American territory changed?'),
    h('p',{html:'Talk about each idea with your partner. Use the phrases. Then decide <b>together</b>: possible reason – or probably not? <i>(You will find out later who was right!)</i>'}),phraseGrid(s.phr),timerEl(5));
  PRED_CARDS.forEach((c,i)=>{ const row=h('div',{class:'card pred'},h('div',{class:'pred-t'},(i+1)+'. '+c.t)); const y=h('button',{class:'opt sm',type:'button'},'✔ Possible reason'); const n=h('button',{class:'opt sm',type:'button'},'✘ Probably not');
    const set=v=>{ S.pred[i]=v; save(); y.classList.toggle('on',v===true); n.classList.toggle('on',v===false); chk(); };
    y.onclick=()=>set(true); n.onclick=()=>set(false); if(S.pred[i]===true) y.classList.add('on'); if(S.pred[i]===false) n.classList.add('on');
    row.append(h('div',{class:'row'},y,n)); el.append(row); });
  const btn=h('button',{class:'btn green big'},'✓ We agree – save our ideas'); el.append(btn);
  function chk(){ btn.disabled=PRED_CARDS.some((c,i)=>S.pred[i]===undefined); } chk();
  btn.onclick=()=>{ if(btn.disabled) return; if(!S.partner.s3){ S.partner.s3=1; save(); api.bonus(30,'Teamwork 🤝'); } checkBadges(); toast('🔮 Saved! You will find out soon.'); api.done(); };
};
C.predictCheck=(s,el,api)=>{ const btn=h('button',{class:'btn primary big'},'🔮 Reveal the answers');
  el.append(h('div',{class:'card'},h('p',{},'Remember the ideas you discussed in Uncle Joe’s map room? Now you know much more. Were you right?'),btn));
  btn.onclick=()=>{ btn.remove(); let sc=0;
    PRED_CARDS.forEach((c,i)=>{ const g=S.pred[i]; const ok=g===c.truth; if(ok) sc++; api.item(ok,true);
      el.append(h('div',{class:'card pred '+(ok?'okb':'badb')},h('div',{class:'pred-t'},(c.truth?'✔ ':'✘ ')+c.t),
        h('div',{class:'small'},'Your idea: '+(g===undefined?'–':g?'possible reason':'probably not')+' · '+(ok?'✅ right!':'❌ not quite')),h('div',{class:'fb',html:c.ex}))); });
    if(!api.revisit) S.predScore=Math.max(S.predScore||0,sc); save(); checkBadges();
    el.append(h('div',{class:'card center'},h('h3',{},'You were right about '+sc+' of '+PRED_CARDS.length+' ideas!'+(sc>=5?' 🔮':'')))); api.done(); };
};
C.timeline=(s,el,api)=>{ const lane=s.lane; const pool=h('div',{class:'tl-pool'}); const tl=h('div',{class:'tlv'}); const rows={}; let sel=null,left=0;
  tl.append(h('div',{class:'tlv-head'},h('div',{class:'blue'},'🔵 European settlers'),h('div',{class:'center'},'⏳'),h('div',{class:'green'},'🟢 Native Americans')));
  TL_M.forEach(m=>{ const r=h('div',{class:'tlv-row'},h('div',{class:'tlv-slot blue'}),h('div',{class:'tlv-date'},h('span',{},m.l)),h('div',{class:'tlv-slot green'}));
    r.onclick=()=>{ if(sel) place(sel,m.id); else toast('Tap an event card first ☝️'); }; rows[m.id]=r; tl.append(r); });
  TL_E.forEach(ev=>{ const c=h('button',{class:'tl-card '+ev.lane,type:'button'},ev.t); c._ev=ev; c._first=true;
    if(ev.lane!==lane||ev.pre){ if(ev.pre||(s.show||[]).includes(ev.lane)){ c.classList.add('locked'); c.disabled=true; $('.tlv-slot.'+ev.lane,rows[ev.ok[0]]).append(c); } return; }
    left++; c.onclick=e=>{ e.stopPropagation(); if(c.classList.contains('locked')) return; if(sel) sel.classList.remove('sel'); sel=c; c.classList.add('sel'); }; pool.append(c); });
  function place(c,mid){ const ok=c._ev.ok.includes(mid); api.item(ok,c._first); c._first=false;
    if(ok){ c.classList.remove('sel'); c.classList.add('locked'); c.disabled=true; $('.tlv-slot.'+c._ev.lane,rows[mid]).append(c); sel=null;
      if(--left===0){ pool.append(h('div',{class:'pool-done'},'✓ Timeline complete!')); api.done(); } }
    else { shake(c); toast('Not that date – try again!','bad'); } }
  el.append(h('div',{class:'tl-poolwrap'},h('div',{class:'pool-label'},'Tap a card, then tap the right date on the timeline.'),pool),tl); if(left===0) api.done();
};
C.peer=(s,el,api)=>{ const T=S.texts; const box=h('div'); el.append(box);
  const CR=[['head','The headline is catchy.'],['first','The first sentence gives Nick’s opinion right away.'],['args','The arguments are convincing and have examples.'],['order','The ideas are in a logical order, with linking words.'],['last','The last sentence is memorable.'],['lang','The language is lively and (mostly) correct.']];
  function draw(){ box.innerHTML='';
    if(T.fb&&T.fb.done){ box.append(feedbackView(T.fb)); box.append(h('div',{class:'tip'},'📖 Read your feedback carefully. In the next step you can make your blog entry even better.'));
      box.append(h('button',{class:'linkbtn',onclick:()=>{ if(confirm('Do you want to get new feedback? The old feedback will be deleted.')){ delete T.fb; save(); draw(); } }},'Get new feedback')); api.done(); return; }
    if(!T.peerMode){ box.append(h('div',{class:'card partner center'},h('div',{class:'partner-h'},'🤝 Partner stop'),h('h2',{},'Swap iPads! 🔄'),
        h('p',{},'Give your iPad to your partner. Your partner reads your blog entry and gives you feedback. You do the same on your partner’s iPad.'),
        h('button',{class:'btn role big',onclick:()=>{ T.peerMode=1; T.blog_draft=T.blog; T.blog_draft_f=T.blog_f; save(); draw(); }},'I’m the partner – start the feedback')));
      return; }
    const fb=T.fbDraft||(T.fbDraft={stars:{}});
    box.append(h('div',{class:'rolestrip rA'},'👋 Hi partner! Read the blog entry. Then give honest and friendly feedback.'));
    box.append(h('div',{class:'blog'},h('h3',{class:'blog-h'},T.blog_f||'(no headline)'),h('div',{style:'white-space:pre-wrap'},T.blog||'')));
    const cc=h('div',{class:'card'},h('h3',{},'⭐ How well does the blog entry do this?'),h('div',{class:'small'},'1 star = not yet · 2 stars = OK · 3 stars = great'));
    CR.forEach(([k,l])=>{ const ss=h('div',{class:'starsel'}); [1,2,3].forEach(n=>{ const b=h('button',{type:'button',class:(fb.stars[k]||0)>=n?'on':'',onclick:()=>{ fb.stars[k]=n; save(); $$('button',ss).forEach((x,j)=>x.classList.toggle('on',j<n)); chk(); }},'★'); ss.append(b); });
      cc.append(h('div',{class:'crit'},h('span',{},l),ss)); });
    box.append(cc);
    const tc=h('div',{class:'card notes'},h('h3',{},'✍️ Two stars and a wish'));
    const F=[['s1','⭐ Star 1 – something that is really good:','I really like … because …'],['s2','⭐ Star 2 – another good thing:','Your argument about … is convincing.'],['w','🌠 A wish – what could be better?','Maybe you could …']];
    F.forEach(([k,l,ph])=>{ const ta=h('textarea',{rows:2,placeholder:ph,autocorrect:'off',spellcheck:'false'}); ta.value=fb[k]||''; ta.addEventListener('input',()=>{ fb[k]=ta.value; save(); chk(); }); tc.append(h('label',{},l),ta); });
    tc.append(phraseGrid([{h:'Praise',p:['I really like your headline because …','Your first sentence makes me curious.','Your argument about … is convincing.','Great example: …']},{h:'Wishes',p:['Maybe you could add an example for …','You could use a linking word like “in addition” or “however”.','Your last sentence could be stronger – what about …?','Check the spelling of …']}]));
    const btn=h('button',{class:'btn green big'},'✓ Finish feedback & give the iPad back'); const hint=h('div',{class:'hint'}); tc.append(btn,hint); box.append(tc);
    function chk(){ const ok=CR.every(([k])=>fb.stars[k])&&wc(fb.s1)>=3&&wc(fb.w)>=3; btn.disabled=!ok; hint.textContent=ok?'':'Give stars for every point and write at least one star and one wish.'; }
    btn.onclick=()=>{ if(btn.disabled) return; fb.done=true; T.fb=fb; delete T.fbDraft; delete T.peerMode; if(!S.partner.s8peer){ S.partner.s8peer=1; api.bonus(30,'Teamwork 🤝'); } save(); checkBadges();
      toast('Thanks, partner! Now give the iPad back. 🔄'); draw(); window.scrollTo(0,0); };
    chk(); }
  draw();
};
function feedbackView(fb){ const L={head:'Headline',first:'First sentence',args:'Arguments',order:'Logical order & linking words',last:'Last sentence',lang:'Language'};
  return h('div',{class:'card fbview'},h('h3',{},'💌 Feedback from your partner'),Object.keys(L).map(k=>h('div',{class:'crit'},h('span',{},L[k]),h('span',{class:'stars'},'★'.repeat(fb.stars[k]||0)+'☆'.repeat(3-(fb.stars[k]||0))))),
    h('p',{},h('b',{},'⭐ '),fb.s1||''),fb.s2?h('p',{},h('b',{},'⭐ '),fb.s2):null,h('p',{},h('b',{},'🌠 Wish: '),fb.w||'')); }
C.publish=(s,el,api)=>{ const T=S.texts; const board=h('div',{class:'board'});
  BOARD_PINS.forEach(p=>board.append(h('div',{class:'pin',style:'transform:rotate('+p.r+'deg)'},h('div',{class:'small'},p.by),h('h4',{},p.t),h('div',{class:'small'},p.x))));
  const mine=h('div',{class:'pin mine'},h('div',{class:'small'},'by Nick · written with '+(S.name||'you')+' · '+today()),h('h4',{style:'font-size:22px'},T.blog_f||'(headline)'),h('div',{class:'ptext'},T.blog||''));
  const pub=h('button',{class:'btn primary big'},T.published?'📌 Published!':'📌 Publish on the pinboard');
  const dl=h('button',{class:'btn ghost'},'⬇️ Download my blog entry'); dl.onclick=()=>download('Blog-entry_'+fileSafe(S.name)+'.txt',blogText());
  el.append(h('div',{class:'card center'},h('h2',{},'Native American Heritage Month – Class Pinboard'),h('p',{},'This week’s topic: ',h('b',{},'Celebrate Thanksgiving?')),h('div',{class:'row center'},pub,dl)),board);
  if(T.published) board.prepend(mine);
  pub.onclick=()=>{ if(T.published){ toast('Already on the pinboard 📌'); return; } T.published=Date.now(); save(); board.prepend(mine); mine.style.animation='pop .5s'; pub.textContent='📌 Published!'; confetti(); sfx('win');
    api.bonus(100,'Blog published! 🎉'); checkBadges(); api.done(); };
  if(T.published) api.done();
};
function blogText(){ const T=S.texts; return 'NICK’S BLOG ENTRY – “Celebrate Thanksgiving?”\nWritten by: '+(S.name||'')+'\nDate: '+today()+'\n\n'+(T.blog_f||'')+'\n\n'+(T.blog||'')+'\n\n('+wc(T.blog)+' words)\n'+
  (T.fb&&T.fb.done?'\n----- Peer feedback -----\nStar 1: '+(T.fb.s1||'')+'\nStar 2: '+(T.fb.s2||'')+'\nWish: '+(T.fb.w||'')+'\n':'')+
  (T.blog_draft&&T.blog_draft!==T.blog?'\n----- First draft (before feedback) -----\n'+(T.blog_draft_f||'')+'\n\n'+T.blog_draft+'\n':''); }

/* ---------- maps ---------- */
const PJ=(lo,la)=>[(lo+125)*13,(50-la)*17];
function pathOf(pts){ return pts.map((p,i)=>{ const q=PJ(p[0],p[1]); return (i?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1); }).join('')+'Z'; }
let MAPUID=0;
function mapSVG(n){ const id='usc'+(++MAPUID); const us=pathOf(US_OUT); let g='';
  g+='<defs><clipPath id="'+id+'"><path d="'+us+'"/></clipPath></defs>';
  if(n===1) g+='<path d="'+us+'" class="m-nat"/>';
  else{ g+='<path d="'+us+'" class="m-land"/><g clip-path="url(#'+id+')">';
    if(n===2){ M1850.orange.forEach(p=>g+='<path d="'+pathOf(p)+'" class="m-nat"/>'); M1850.white.forEach(p=>g+='<path d="'+pathOf(p)+'" class="m-land"/>');
      M1850.spots.forEach(e=>{ const c=PJ(e[0],e[1]); g+='<ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="'+e[2]*13+'" ry="'+e[3]*17+'" class="m-nat"/>'; }); }
    g+='</g>';
    if(n===3) RES.forEach(r=>{ const c=PJ(r.lo,r.la); g+='<ellipse data-id="'+r.id+'" cx="'+c[0]+'" cy="'+c[1]+'" rx="'+Math.max(4,r.rx*13)+'" ry="'+Math.max(3.5,r.ry*17)+'" class="m-res"/>'; }); }
  LAKES.forEach(p=>g+='<path d="'+pathOf(p)+'" class="m-lake"/>');
  g+='<path d="'+us+'" class="m-out"/>';
  if(n===3){ CITIES.forEach(c=>{ const p=PJ(c.lo,c.la); const cody=c.id==='cody';
      g+='<g class="m-city'+(cody?' m-cody':'')+'" data-id="'+c.id+'">'+(cody?'<text x="'+(p[0]-7)+'" y="'+(p[1]+6)+'" style="font-size:18px;fill:#c4532f;stroke-width:2px">★</text>':'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5"/>')+
        '<text x="'+(p[0]+(c.dx||7))+'" y="'+(p[1]+(c.dy||4))+'">'+c.n+'</text></g>'; });
    g+='<text class="m-lbl" x="'+(PJ(-108.6,42.4)[0])+'" y="'+(PJ(-108.6,42.4)[1]+8)+'" text-anchor="middle">Wind River</text>'; }
  g+='<text x="600" y="425" style="font-size:11px;fill:#9b8873">simplified – not to scale</text>';
  return '<svg viewBox="-6 0 772 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map '+n+'">'+g+'</svg>'; }
function mapViewer(o){ o=o||{}; const el=h('div',{class:'mapview'+(o.compact?' compact':'')}); const tabs=h('div',{class:'maptabs'}); const stage=h('div',{class:'mapstage'}); const cap=h('div',{class:'mapcap'});
  const v={el,onTap:null,onChange:null,cur:1,set,flash};
  MAPS.forEach((m,i)=>tabs.append(h('button',{class:'maptab','data-n':i+1,type:'button',onclick:()=>set(i+1)},h('b',{},'Map '+(i+1)),h('span',{},m.short))));
  function set(n){ v.cur=n; $$('.maptab',tabs).forEach(b=>b.classList.toggle('on',+b.dataset.n===n)); stage.innerHTML=mapSVG(n); cap.innerHTML='<b>Map '+n+':</b> '+MAPS[n-1].cap;
    const svg=$('svg',stage); svg.addEventListener('click',e=>tapAt(svg,e,n)); if(v.onChange) v.onChange(n); }
  function tapAt(svg,e,n){ if(n!==3){ if(v.onTap) v.onTap(null); return; } const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; const p=pt.matrixTransform(svg.getScreenCTM().inverse());
    let best=null,bd=1e9; RES.concat(CITIES).forEach(f=>{ const c=PJ(f.lo,f.la); let d;
      if(f.rx){ const rx=Math.max(4,f.rx*13),ry=Math.max(3.5,f.ry*17); const k=Math.pow((p.x-c[0])/rx,2)+Math.pow((p.y-c[1])/ry,2); d=k<=1?0:Math.hypot(p.x-c[0],p.y-c[1])-Math.min(rx,ry); }
      else d=Math.hypot(p.x-c[0],p.y-c[1]); if(d<bd){ bd=d; best=f; } });
    if(best&&bd<26){ const r=stage.getBoundingClientRect(); const tip=h('div',{class:'maptip',style:'left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px'},best.n||best.name); $$('.maptip',stage).forEach(x=>x.remove()); stage.append(tip); setTimeout(()=>tip.remove(),1800); if(v.onTap) v.onTap(best.id); }
    else if(v.onTap) v.onTap(null); }
  function flash(id){ const t=$('[data-id="'+id+'"]',stage); if(t){ t.classList.remove('flash'); void t.getBoundingClientRect(); t.classList.add('flash'); } }
  el.append(tabs,stage,cap,h('div',{class:'maplegend',html:'<span class="lg nat"></span>Native American territory <span class="lg land"></span>other land'+(o.compact?'':' · Tap a map to switch. On map 3 you can tap the orange areas.')}));
  set(1); return v; }
C.maps=(s,el,api)=>{ const v=mapViewer(); el.append(v.el); const seen=new Set([1]); const status=h('div',{class:'seen'}); const taskBox=h('div'); el.append(status,taskBox); let started=false,qi=0;
  function drawSeen(){ status.innerHTML=seen.size<3?'👀 First look at all three maps: '+[1,2,3].map(n=>seen.has(n)?'✅':'⬜').join(' '):''; }
  v.onChange=n=>{ seen.add(n); drawSeen(); if(seen.size===3&&!started){ started=true; next(); } }; drawSeen();
  function next(){ taskBox.innerHTML=''; if(qi>=s.tasks.length){ taskBox.append(h('div',{class:'card fb ok'},'🗺️ Great map work!')); v.onTap=null; api.done(); return; }
    const t=s.tasks[qi]; const card=h('div',{class:'card q'},h('div',{class:'qtext'},h('span',{class:'qn'},(qi+1)+'/'+s.tasks.length),h('span',{html:' '+t.q}))); let first=true;
    if(t.tap){ if(v.cur!==t.map) v.set(t.map); card.append(h('div',{class:'hint'},'👆 Tap on map '+t.map+' above.'));
      v.onTap=id=>{ if(!id) return; const ok=id===t.tap; api.item(ok,first); first=false;
        if(ok){ v.onTap=null; v.flash(id); card.append(h('div',{class:'fb ok'},'✓ '+(t.fb||'Correct!'))); setTimeout(()=>{ qi++; next(); },1300); } else toast('Not quite – try again!','bad'); }; }
    else { v.onTap=null; const box=h('div',{class:'opts'}); shuffle(t.o.map((x,i)=>({x,i}))).forEach(o=>{ const b=h('button',{class:'opt',type:'button',onclick:()=>{ if(b.disabled) return; const ok=o.i===0; api.item(ok,first); first=false;
          if(ok){ b.classList.add('ok'); $$('.opt',box).forEach(x=>x.disabled=true); if(t.fb) card.append(h('div',{class:'fb ok',html:'✓ '+t.fb})); setTimeout(()=>{ qi++; next(); },1300); }
          else { b.classList.add('bad'); b.disabled=true; shake(b); } }},o.x); box.append(b); }); card.append(box); }
    taskBox.append(card); }
  if(api.revisit){ started=true; next(); }
};
