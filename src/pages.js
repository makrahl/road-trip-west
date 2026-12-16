/* =========================================================
   Pages: home, journal, word catcher, games, settings, boot
   ========================================================= */
const PAGES={};
function go(page,...args){ NAV++; PAGES[page](...args); window.scrollTo(0,0); updateHud(); }

function rankBox(){ const r=rankOf(S.miles),n=nextRank(S.miles); const pct=n?Math.round((S.miles-r.m)/(n.m-r.m)*100):100;
  return h('div',{class:'rankbox'},h('span',{class:'re'},r.e),h('div',{class:'kicker'},'Your rank'),h('b',{},r.n),h('div',{class:'small'},S.miles.toLocaleString('en-GB')+' miles'+(n?' · '+(n.m-S.miles)+' to “'+n.n+'”':' · top rank!')),
    h('div',{class:'prog'},h('div',{style:'width:'+pct+'%'}))); }

/* ---------- home ---------- */
const ROUTE_PTS=[[770,80],[590,80],[410,80],[230,80],[230,250],[410,250],[590,250],[770,250]];
function routeSVG(){ const ns='http://www.w3.org/2000/svg'; const cur=STATIONS.findIndex(s=>!stS(s.id).done);
  let g='<path d="M940,70 C880,60 830,80 770,80 S650,70 590,80 S470,90 410,80 S290,70 230,80 S60,120 80,170 S150,250 230,250 S350,240 410,250 S530,260 590,250 S710,240 770,250 S880,270 930,320" fill="none" stroke="#8d7a66" stroke-width="30" stroke-linecap="round"/>'+
    '<path d="M940,70 C880,60 830,80 770,80 S650,70 590,80 S470,90 410,80 S290,70 230,80 S60,120 80,170 S150,250 230,250 S350,240 410,250 S530,260 590,250 S710,240 770,250 S880,270 930,320" fill="none" stroke="#fff6e0" stroke-width="3" stroke-dasharray="14 12"/>';
  g+='<g><circle cx="940" cy="70" r="26" fill="#fff" stroke="#8d7a66" stroke-width="3"/><text x="940" y="80" text-anchor="middle" font-size="26">🗽</text><text x="940" y="124" text-anchor="middle" font-size="17" font-weight="700" fill="#5a4a3a">New York</text></g>';
  g+='<g><circle cx="930" cy="320" r="26" fill="#fff" stroke="#8d7a66" stroke-width="3"/><text x="930" y="330" text-anchor="middle" font-size="26">🏁</text></g>';
  STATIONS.forEach((s,i)=>{ const p=ROUTE_PTS[i]; const st=stS(s.id); const locked=!isUnlocked(i); const isCur=i===cur;
    const fill=st.done?'#5f8a55':isCur?'#c4532f':locked?'#cfc3b0':'#e3a338';
    g+='<g class="stop'+(locked?' locked':'')+'" data-i="'+i+'">'+(isCur?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="40" fill="none" stroke="#c4532f" stroke-width="3" opacity=".5"><animate attributeName="r" values="34;44;34" dur="1.6s" repeatCount="indefinite"/></circle>':'')+
      '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="33" fill="'+fill+'" stroke="#fff" stroke-width="4"/>'+
      '<text x="'+p[0]+'" y="'+(p[1]+11)+'" text-anchor="middle" font-size="30">'+(locked?'🔒':s.e)+'</text>'+
      '<circle cx="'+(p[0]+26)+'" cy="'+(p[1]-24)+'" r="13" fill="#2a2420"/><text x="'+(p[0]+26)+'" y="'+(p[1]-19)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">'+(st.done?'✓':s.n)+'</text>'+
      '<text x="'+p[0]+'" y="'+(p[1]+56)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#3d3026">'+esc(s.short)+'</text>'+
      (st.done?'<text x="'+p[0]+'" y="'+(p[1]+76)+'" text-anchor="middle" font-size="15" fill="#e3a338">'+'★'.repeat(st.stars||1)+'</text>':'')+'</g>';
    if(isCur) g+='<text class="van" x="'+(p[0]-58)+'" y="'+(p[1]-20)+'" font-size="34">🚐</text>'; });
  const wrap=h('div',{html:'<svg class="route" viewBox="0 0 1000 400" xmlns="'+ns+'">'+g+'</svg>'});
  $$('.stop',wrap).forEach(el=>el.addEventListener('click',()=>{ const i=+el.dataset.i; if(isUnlocked(i)) openStation(STATIONS[i].id); else toast('🔒 Finish station '+i+' first!'); }));
  return wrap; }
PAGES.home=()=>{ const app=$('#app'); app.innerHTML=''; const dn=doneCount(); const ni=STATIONS.findIndex(s=>!stS(s.id).done);
  app.append(h('div',{class:'hero'},h('div',{},h('div',{class:'kicker'},'Road Trip West · Thanksgiving in Wyoming'),h('h1',{},'Hi '+(S.name||'traveller')+'! 👋'),
    h('p',{style:'margin:0'},dn===8?'You have finished the whole trip – amazing! 🏆':dn+' of 8 stations done.')),rankBox()));
  app.append(h('div',{class:'card routecard'},routeSVG()));
  if(ni>=0){ const s=STATIONS[ni]; const st=stS(s.id);
    app.append(h('div',{class:'card nextcard'},h('div',{class:'ne'},s.e),h('div',{class:'grow'},h('div',{class:'kicker'},'Next stop · Station '+s.n),h('h2',{style:'margin:0'},s.t),h('div',{class:'small'},s.sub)),
      h('button',{class:'btn primary big pulse',onclick:()=>openStation(s.id)},st.max>0?'Continue ▶':'Let’s go ▶'))); }
  else app.append(h('div',{class:'card nextcard'},h('div',{class:'ne'},'🏆'),h('div',{class:'grow'},h('h2',{style:'margin:0'},'Trip complete!'),h('div',{class:'small'},'Practise in the Word Catcher, beat your highscores or look at your Travel Journal.')),
    h('button',{class:'btn primary big',onclick:showCertificate},'My certificate')));
  const grid=h('div',{class:'stgrid'});
  STATIONS.forEach((s,i)=>{ const st=stS(s.id); const lk=!isUnlocked(i);
    grid.append(h('button',{class:'stcard'+(lk?' locked':'')+(i===ni?' cur':''),onclick:()=>lk?toast('🔒 Finish station '+i+' first!'):openStation(s.id)},h('span',{class:'se'},lk?'🔒':s.e),
      h('div',{},h('div',{class:'kicker'},'Station '+s.n+' · '+s.sub),h('b',{},s.t),h('div',{class:'small'},st.done?h('span',{class:'stars'},'★'.repeat(st.stars||1)+'☆'.repeat(3-(st.stars||1))):(i===ni?'▶ your next stop':lk?'locked':''))))); });
  app.append(h('h3',{style:'margin-top:22px'},'🗺️ All stations'),grid);
  app.append(h('div',{class:'row',style:'margin-top:18px'},h('button',{class:'btn ghost',onclick:()=>go('words')},'🧺 Word Catcher'),h('button',{class:'btn ghost',onclick:()=>go('games')},'🎮 Games & badges'),
    h('button',{class:'btn ghost',onclick:()=>go('journal')},'📒 Travel Journal'),h('button',{class:'btn ghost',onclick:showHowTo},'❓ How it works')));
};

/* ---------- journal ---------- */
function workItems(){ const T=S.texts; const L=[];
  if(stS('s2').max>=3) L.push({t:'📌 My grammar card: past perfect progressive',html:GRAMMAR_HTML});
  if(T.mapdesc) L.push({t:'🗺️ The three maps – my description',txt:T.mapdesc});
  if(T.mapexpl) L.push({t:'⏳ Why the maps changed – my explanation',txt:T.mapexpl});
  if(['wr1','wr2','wr3','wr4'].some(k=>T[k])) L.push({t:'🏔️ Wind River – my notes',txt:WR_COLS.map(c=>c.l+'\n'+(T[c.k]||'–')).join('\n\n')});
  if(T.language) L.push({t:'🗣️ Why languages and traditions matter',txt:T.language});
  if(T.email) L.push({t:'✉️ My email to Lena',txt:'Subject: '+(T.email_f||'')+'\n\n'+T.email});
  if(T.s7notes) L.push({t:'🦃 Partner notes: Thanksgiving blog entries',txt:T.s7notes});
  if(T.headlines) L.push({t:'🥊 Headline battle',txt:T.headlines});
  if(T.plan_head||T.plan_a1) L.push({t:'🗂️ My blog plan',txt:[['Headline','head'],['First sentence','first'],['Argument 1','a1'],['Example','e1'],['Argument 2','a2'],['Example','e2'],['Argument 3 / other side','a3'],['Last sentence','last']].map(x=>x[0]+': '+(T['plan_'+x[1]]||'–')).join('\n')});
  if(T.blog) L.push({t:'✍️ Nick’s blog entry'+(T.published?' (published 📌)':''),txt:blogText()});
  return L; }
function portfolioText(){ return 'ROAD TRIP WEST – MY PORTFOLIO\nName: '+(S.name||'')+'\nDate: '+today()+'\nMiles: '+S.miles+' · Rank: '+rankOf(S.miles).n+'\n\n'+
  workItems().filter(w=>w.txt).map(w=>'==== '+w.t.replace(/^[^A-Za-z]+/,'')+' ====\n'+w.txt).join('\n\n\n'); }
PAGES.journal=()=>{ const app=$('#app'); app.innerHTML=''; const stars=STATIONS.reduce((a,s)=>a+(stS(s.id).stars||0),0);
  app.append(h('div',{class:'hero'},h('div',{},h('div',{class:'kicker'},'📒 Travel Journal'),h('h1',{},S.name?S.name+'’s journal':'My journal'),
    h('p',{style:'margin:0'},doneCount()+' / 8 stamps · '+stars+' / 24 ★ · '+Object.keys(S.badges).length+' / '+BADGES.length+' badges')),rankBox()));
  const sg=h('div',{class:'stamps'});
  STATIONS.forEach((s,i)=>{ const st=stS(s.id); const rot=((i*37)%15)-7;
    sg.append(st.done?h('div',{class:'stamp',style:'--sc:'+s.col+';transform:rotate('+rot+'deg)'},h('div',{class:'se'},s.e),h('div',{class:'sn'},s.t),h('div',{class:'stars'},'★'.repeat(st.stars||1)+'☆'.repeat(3-(st.stars||1))),
      h('div',{class:'sd'},new Date(st.doneAt).toLocaleDateString('en-GB'))):h('div',{class:'stamp empty'},h('div',{class:'se'},'?'),h('div',{class:'sn'},'Station '+s.n))); });
  app.append(h('div',{class:'card'},h('h3',{},'🏷️ My stamps'),sg));
  const wl=h('div'); const items=workItems();
  if(!items.length) wl.append(h('p',{class:'small'},'Your texts and notes will appear here.'));
  items.forEach(w=>wl.append(h('div',{class:'workitem'},h('span',{},w.t),h('div',{class:'row'},h('button',{class:'btn ghost sm',onclick:()=>{ modal(h('div',{},h('h3',{},w.t),w.html?h('div',{html:w.html}):h('div',{class:'viewtext'},w.txt)),{cls:'wide'}); }},'👀 View'),
    w.txt?h('button',{class:'btn ghost sm',onclick:()=>download(fileSafe(w.t.replace(/^[^A-Za-z]+/,''))+'_'+fileSafe(S.name)+'.txt',w.txt)},'⬇️'):null))));
  app.append(h('div',{class:'card'},h('h3',{},'📂 My work'),wl,items.some(w=>w.txt)?h('button',{class:'btn teal',style:'margin-top:12px',onclick:()=>download('Road-Trip-Portfolio_'+fileSafe(S.name)+'.txt',portfolioText())},'⬇️ Download my whole portfolio'):null));
  if(doneCount()===8) app.append(h('button',{class:'btn primary big',onclick:showCertificate},'🏆 Show my certificate'));
};

/* ---------- word catcher ---------- */
function caughtWords(){ return VOCAB.filter(v=>S.words[v.id]); }
function wordResult(id,ok){ const w=S.words[id]||(S.words[id]={box:1,n:0}); w.n++; if(ok){ w.box=Math.min(5,w.box+1); streakUp(); addMiles(2); sfx('ok'); } else { w.box=1; streakReset(); sfx('no'); } save(); }
function pickWords(n){ const c=caughtWords(); return shuffle(c).sort((a,b)=>(S.words[a.id].box-S.words[b.id].box)).slice(0,n).sort(()=>Math.random()-0.5); }
function bareEn(v){ return v.en.replace(/\s*\([^)]*\)/g,'').replace(/^to\s+/,'').trim(); }
PAGES.words=()=>{ const app=$('#app'); app.innerHTML=''; const c=caughtWords();
  const counts=[1,2,3,4,5].map(b=>c.filter(v=>S.words[v.id].box===b).length); const mx=Math.max(1,...counts);
  app.append(h('div',{class:'hero'},h('div',{},h('div',{class:'kicker'},'🧺 Word Catcher'),h('h1',{},c.length+' / '+VOCAB.length+' words caught'),
    h('p',{style:'margin:0',class:'small'},'Words you get right move up a box. Words you get wrong go back to box 1. Practise for 10 minutes regularly – that works better than one long session!'))));
  app.append(h('div',{class:'card'},h('div',{class:'kicker'},'Your boxes'),h('div',{class:'boxes'},counts.map((n,i)=>h('div',{class:'boxcol'},h('div',{class:'boxbar',style:'height:'+Math.round(n/mx*60)+'px'}),'Box '+(i+1),h('br'),n)))));
  const few=c.length<4;
  if(few) app.append(h('div',{class:'tip'},'🧺 Catch at least 4 words first: tap the highlighted words in the stations. When you finish a station, all its words are added automatically.'));
  const M=[['cards','🃏','Flashcards','Learn & check yourself'],['spell','✍️','Spell it','German → type the English word'],['context','🧩','Words in context','Fill the gap'],['match','⏱️','Match pairs','Beat your best time'],['trail','🏃','Trail Run','60 seconds – highscore!']];
  app.append(h('div',{class:'modes'},M.map(m=>h('button',{class:'mode',disabled:few||(m[0]==='match'&&c.length<6),onclick:()=>go(m[0]==='trail'?'trail':m[0]==='match'?'matchgame':'practice',m[0])},h('span',{class:'me'},m[1]),h('b',{},m[2]),h('span',{},m[3])))));
  const list=h('div',{class:'wlist'});
  STATIONS.forEach(s=>{ const ws=VOCAB.filter(v=>v.st===s.n); if(!ws.length) return; list.append(h('div',{class:'kicker',style:'margin-top:10px;break-after:avoid'},s.e+' Station '+s.n));
    ws.forEach(v=>{ const w=S.words[v.id]; list.append(w?h('div',{class:'wrow'},h('span',{},h('b',{},v.en),' ',h('span',{class:'bdots'},'●'.repeat(w.box)+'○'.repeat(5-w.box))),h('span',{class:'de'},v.de)):h('div',{class:'wrow locked'},h('span',{},'🔒 ???'),h('span',{class:'de'},'not caught yet'))); }); });
  app.append(h('div',{class:'card'},h('h3',{},'📖 My words'),list));
};
function practiceTop(title){ return h('div',{class:'game-top'},h('button',{class:'btn ghost sm',onclick:()=>go('words')},'◀ Word Catcher'),h('div',{class:'g-title'},title)); }
PAGES.practice=mode=>{ const app=$('#app'); app.innerHTML=''; const T={cards:'🃏 Flashcards',spell:'✍️ Spell it',context:'🧩 Words in context'}[mode];
  const list=pickWords(10); let i=0,right=0; const stage=h('div'); app.append(practiceTop(T),stage);
  function end(){ stage.innerHTML=''; stage.append(h('div',{class:'card center'},h('div',{class:'big-e'},right>=list.length*0.8?'🌟':'💪'),h('h2',{},right+' / '+list.length+' correct'),h('p',{},'Practise again tomorrow – a few minutes every day is the secret!'),
    h('div',{class:'row center'},h('button',{class:'btn primary',onclick:()=>go('practice',mode)},'Again'),h('button',{class:'btn ghost',onclick:()=>go('words')},'Back')))); checkBadges(); }
  function next(){ stage.innerHTML=''; if(i>=list.length){ end(); return; } const v=list[i]; stage.append(h('div',{class:'small center'},'Word '+(i+1)+' of '+list.length));
    if(mode==='cards'){ const fc=h('div',{class:'flash-card'},h('div',{class:'fc-in'},h('div',{class:'fc-f'},h('div',{class:'en'},v.en),h('div',{class:'small',style:'margin-top:8px'},v.def),h('div',{class:'hint'},'👆 Tap to turn the card')),
        h('div',{class:'fc-b'},h('div',{class:'de'},v.de),h('div',{class:'ex'},v.gap.replace('___',v.ans)))));
      const row=h('div',{class:'row center hidden'},h('button',{class:'btn green',onclick:()=>{ wordResult(v.id,true); right++; i++; next(); }},'✓ I knew it'),h('button',{class:'btn ghost',onclick:()=>{ wordResult(v.id,false); i++; next(); }},'✗ Not yet'));
      fc.onclick=()=>{ fc.classList.toggle('flip'); row.classList.remove('hidden'); }; stage.append(fc,row); }
    else if(mode==='spell'){ const inp=h('input',{class:'field',style:'text-align:center',autocapitalize:'off',autocomplete:'off',autocorrect:'off',spellcheck:'false',placeholder:'English word …'}); const fb=h('div',{class:'fbline center'});
      const go2=h('button',{class:'btn primary'},'Check'); let done=false;
      const chk=()=>{ if(done){ i++; next(); return; } const a=norm(inp.value); if(!a) return; const ok=[norm(v.en),norm(bareEn(v)),norm('to '+bareEn(v))].includes(a)||(v.id==='plains'&&['plain','plains'].includes(a));
        done=true; wordResult(v.id,ok); if(ok){ right++; fb.textContent='✓ Correct!'; fb.style.color='var(--green)'; inp.classList.add('ok'); } else { fb.innerHTML='✗ Correct answer: <b>'+esc(v.en)+'</b>'; fb.style.color='var(--red)'; }
        go2.textContent='Next ▶'; };
      go2.onclick=chk; inp.addEventListener('keydown',e=>{ if(e.key==='Enter') chk(); });
      stage.append(h('div',{class:'card center'},h('div',{class:'kicker'},'German'),h('h2',{},v.de),h('p',{class:'small'},v.def),inp,fb,go2)); setTimeout(()=>inp.focus(),100); }
    else { const card=h('div',{class:'card center'},h('div',{class:'g-q',style:'padding:10px',html:esc(v.gap).replace('___','<span class="gapline">_____</span>')}));
      const opts=h('div',{class:'g-opts'}); let done=false;
      shuffle([v.ans].concat(v.o)).forEach(o=>{ const b=h('button',{class:'opt',onclick:()=>{ if(done) return; done=true; const ok=o===v.ans; wordResult(v.id,ok); if(ok) right++; b.classList.add(ok?'ok':'bad');
          if(!ok) $$('.opt',opts).forEach(x=>{ if(x.textContent===v.ans) x.classList.add('ok'); }); $('.gapline',card).textContent=v.ans; setTimeout(()=>{ i++; next(); },ok?800:1700); }},o); opts.append(b); });
      stage.append(card,opts); } }
  next(); };
PAGES.matchgame=()=>{ const app=$('#app'); app.innerHTML=''; const my=NAV; const ws=pickWords(6); let left=ws.length,t0=Date.now(),pen=0,selL=null,selR=null;
  const tdisp=h('b',{},'0.0 s'); app.append(practiceTop('⏱️ Match pairs'),h('div',{class:'row'},'⏱️ ',tdisp,h('span',{class:'small'},'· Best: '+(S.hs.match?S.hs.match.toFixed(1)+' s':'–')+' · wrong pair = +2 s')));
  const iv=setInterval(()=>{ if(NAV!==my){ clearInterval(iv); return; } tdisp.textContent=((Date.now()-t0)/1000+pen).toFixed(1)+' s'; },100);
  const L=h('div',{class:'mcol'}),R=h('div',{class:'mcol'});
  shuffle(ws).forEach(v=>{ const b=h('button',{class:'mitem'},v.en); b._id=v.id; b.onclick=()=>{ if(b.classList.contains('done')) return; if(selL) selL.classList.remove('sel'); selL=b; b.classList.add('sel'); tryP(); }; L.append(b); });
  shuffle(ws).forEach(v=>{ const b=h('button',{class:'mitem'},v.de); b._id=v.id; b.onclick=()=>{ if(b.classList.contains('done')) return; if(selR) selR.classList.remove('sel'); selR=b; b.classList.add('sel'); tryP(); }; R.append(b); });
  function tryP(){ if(!selL||!selR) return; const a=selL,b=selR; selL=selR=null; a.classList.remove('sel'); b.classList.remove('sel');
    if(a._id===b._id){ sfx('ok'); a.classList.add('done'); b.classList.add('done'); a.style.background=b.style.background='#e3efd9'; S.words[a._id].box=Math.min(5,S.words[a._id].box+1); save();
      if(--left===0){ clearInterval(iv); const t=(Date.now()-t0)/1000+pen; const best=!S.hs.match||t<S.hs.match; if(best) S.hs.match=t; save(); addMiles(15,'Pairs matched'); if(best) confetti();
        app.append(h('div',{class:'card center'},h('h2',{},(best?'🏆 New best time: ':'Your time: ')+t.toFixed(1)+' s'),h('div',{class:'row center'},h('button',{class:'btn primary',onclick:()=>go('matchgame')},'Play again'),h('button',{class:'btn ghost',onclick:()=>go('words')},'Back')))); } }
    else { sfx('no'); pen+=2; shake(a); shake(b); } }
  app.append(h('div',{class:'mgrid',style:'margin-top:12px'},L,R)); };
PAGES.trail=()=>{ const app=$('#app'); app.innerHTML=''; const my=NAV; const pool=caughtWords(); let score=0,left=60,iv=null,lock=false;
  const stats=h('div',{class:'g-stats'}); const bar=h('div',{class:'tbar'},h('div',{class:'tbar-in'})); const q=h('div',{class:'g-q card'}); const opts=h('div',{class:'g-opts'});
  app.append(practiceTop('🏃 Trail Run'),stats,bar,q,opts);
  const intro=h('div',{class:'card center'},h('div',{class:'big-e'},'🏃'),h('h2',{},'Trail Run'),h('p',{},'60 seconds. Find the right English word as fast as you can. Every correct answer = 1 point.'),h('p',{class:'small'},'Your best: '+S.hs.trail),
    h('button',{class:'btn primary big',onclick:()=>{ intro.remove(); start(); }},'Start! 🏁')); app.append(intro); bar.classList.add('hidden');
  function start(){ bar.classList.remove('hidden'); iv=setInterval(()=>{ if(NAV!==my){ clearInterval(iv); return; } left-=0.1; $('.tbar-in',bar).style.width=Math.max(0,left/60*100)+'%'; if(left<=0){ clearInterval(iv); over(); } },100); next(); }
  function next(){ lock=false; stats.innerHTML='Score <b>'+score+'</b> · Best '+S.hs.trail; const v=pool[Math.floor(Math.random()*pool.length)]; const de=Math.random()<0.5;
    q.innerHTML=''; q.append(h('div',{class:'kicker'},de?'German':'Definition'),h('div',{},de?v.de:v.def));
    const others=shuffle(VOCAB.filter(x=>x.id!==v.id&&x.en!==v.en)).slice(0,3); opts.innerHTML='';
    shuffle([v].concat(others)).forEach(o=>{ const b=h('button',{class:'opt'},o.en); b.onclick=()=>{ if(lock||left<=0) return; lock=true; const ok=o.id===v.id; if(S.words[v.id]){ const w=S.words[v.id]; w.box=ok?Math.min(5,w.box+1):1; save(); }
        if(ok){ score++; sfx('ok'); b.classList.add('ok'); setTimeout(next,300); } else { sfx('no'); b.classList.add('bad'); $$('.opt',opts).forEach(x=>{ if(x.textContent===v.en) x.classList.add('ok'); }); setTimeout(next,1100); } }; opts.append(b); }); }
  function over(){ if(NAV!==my) return; const best=score>S.hs.trail; if(best) S.hs.trail=score; save(); if(score) addMiles(score*2,'Trail Run'); checkBadges(); if(best&&score) confetti();
    q.innerHTML=''; opts.innerHTML=''; bar.classList.add('hidden'); stats.innerHTML='';
    app.append(h('div',{class:'card center'},h('div',{class:'big-e'},best?'🏆':'🏃'),h('h2',{},best?'New highscore!':'Time’s up!'),h('div',{class:'bigscore'},score),h('p',{},'Your best: '+S.hs.trail),
      h('div',{class:'row center'},h('button',{class:'btn primary',onclick:()=>go('trail')},'Run again'),h('button',{class:'btn ghost',onclick:()=>go('words')},'Back')))); }
};

/* ---------- games & badges ---------- */
PAGES.games=()=>{ const app=$('#app'); app.innerHTML=''; const rodeoOpen=stS('s2').done; const few=caughtWords().length<4;
  app.append(h('div',{class:'hero'},h('div',{},h('div',{class:'kicker'},'🎮 Games & badges'),h('h1',{},'Beat your highscores!')),rankBox()));
  app.append(h('div',{class:'gamecards'},
    h('div',{class:'gamecard'},h('div',{class:'ge'},rodeoOpen?'🐂':'🔒'),h('h3',{},'Grammar Rodeo'),h('p',{class:'small'},'Simple past or past perfect progressive? Stay on the bull! 3 lives, faster and faster.'),h('p',{},'🏆 Best: ',h('b',{},S.hs.rodeo)),
      h('button',{class:'btn primary',disabled:!rodeoOpen,onclick:()=>go('rodeo')},rodeoOpen?'Play':'Finish station 2 first')),
    h('div',{class:'gamecard'},h('div',{class:'ge'},'🏃'),h('h3',{},'Trail Run'),h('p',{class:'small'},'60 seconds of vocabulary. How far can you run?'),h('p',{},'🏆 Best: ',h('b',{},S.hs.trail)),
      h('button',{class:'btn primary',disabled:few,onclick:()=>go('trail')},few?'Catch 4 words first':'Play')),
    h('div',{class:'gamecard'},h('div',{class:'ge'},'⏱️'),h('h3',{},'Match pairs'),h('p',{class:'small'},'Match 6 English and German words as fast as you can.'),h('p',{},'🏆 Best: ',h('b',{},S.hs.match?S.hs.match.toFixed(1)+' s':'–')),
      h('button',{class:'btn primary',disabled:caughtWords().length<6,onclick:()=>go('matchgame')},caughtWords().length<6?'Catch 6 words first':'Play'))));
  app.append(h('h3',{style:'margin-top:24px'},'🏅 Badges ('+Object.keys(S.badges).length+' / '+BADGES.length+')'),
    h('div',{class:'badges'},BADGES.map(b=>h('div',{class:'bdg'+(S.badges[b.id]?'':' off')},h('span',{class:'be'},b.e),h('b',{},b.n),h('span',{},b.d)))));
  app.append(h('h3',{style:'margin-top:24px'},'🛣️ Ranks'),h('div',{class:'card'},RANKS.map(r=>h('div',{class:'crit'},h('span',{},r.e+' '+r.n),h('span',{class:'small'},r.m+' miles'+(S.miles>=r.m?' ✓':''))))));
};
PAGES.rodeo=()=>{ const app=$('#app'); app.innerHTML=''; const my=NAV; let lives=3,score=0,q=null,iv=null,tLeft=0,tMax=0,pool=shuffle(RODEO),pi=0,lock=false;
  const stats=h('div',{class:'g-stats'}); const bar=h('div',{class:'tbar'},h('div',{class:'tbar-in'})); const qEl=h('div',{class:'g-q card'}); const opts=h('div',{class:'g-opts'});
  app.append(h('div',{class:'game-top'},h('button',{class:'btn ghost sm',onclick:()=>go('games')},'◀ Games'),h('div',{class:'g-title'},'🐂 Grammar Rodeo'),stats));
  const intro=h('div',{class:'card center'},h('div',{class:'big-e'},'🤠🐂'),h('h2',{},'Grammar Rodeo'),h('p',{},'Simple past or past perfect progressive? Tap the right form before time runs out. You have 3 lives – and it gets faster and faster!'),
    h('p',{class:'small'},'Your best: '+S.hs.rodeo),h('button',{class:'btn primary big',onclick:()=>{ intro.remove(); app.append(bar,qEl,opts); next(); }},'Ride! 🐂'));
  app.append(intro);
  function st(){ stats.innerHTML='❤️'.repeat(lives)+'🤍'.repeat(3-lives)+' · Score <b>'+score+'</b>'; }
  function next(){ if(NAV!==my) return; lock=false; if(pi>=pool.length){ pool=shuffle(RODEO); pi=0; } q=pool[pi++];
    qEl.innerHTML=esc(q.s).replace('___','<span class="gapline">_____</span>'); opts.innerHTML='';
    shuffle([[q.a,true],[q.b,false]]).forEach(([t,ok])=>{ const b=h('button',{class:'opt'},t); b.onclick=()=>answer(ok,b,false); opts.append(b); });
    tMax=Math.max(3.5,9-score*0.25); tLeft=tMax; clearInterval(iv);
    iv=setInterval(()=>{ if(NAV!==my){ clearInterval(iv); return; } tLeft-=0.1; $('.tbar-in',bar).style.width=Math.max(0,tLeft/tMax*100)+'%'; if(tLeft<=0){ clearInterval(iv); answer(false,null,true); } },100); st(); }
  function answer(ok,b,timeout){ if(lock) return; lock=true; clearInterval(iv); const gl=$('.gapline',qEl);
    if(ok){ score++; sfx('ok'); b.classList.add('ok'); gl.textContent=q.a; st(); setTimeout(next,550); }
    else { lives--; sfx('no'); if(b) b.classList.add('bad'); $$('.opt',opts).forEach(x=>{ if(x.textContent===q.a) x.classList.add('ok'); }); gl.textContent=q.a;
      qEl.append(h('div',{class:'fb'},timeout?'⏰ Too slow! ':'✘ Oops! ','Correct: ',h('b',{},q.a))); st(); if(lives<=0) setTimeout(over,1500); else setTimeout(next,1700); } }
  function over(){ if(NAV!==my) return; const best=score>S.hs.rodeo; if(best) S.hs.rodeo=score; save(); if(score) addMiles(score*3,'Rodeo'); checkBadges(); if(best&&score) confetti();
    bar.remove(); qEl.remove(); opts.remove(); stats.innerHTML='';
    app.append(h('div',{class:'card center'},h('div',{class:'big-e'},best?'🏆':'🐂'),h('h2',{},best?'New highscore!':'Game over'),h('p',{},'You stayed on the bull for'),h('div',{class:'bigscore'},score),h('p',{},'answers. Your best: '+S.hs.rodeo),
      h('div',{class:'row center'},h('button',{class:'btn primary',onclick:()=>go('rodeo')},'Ride again'),h('button',{class:'btn ghost',onclick:()=>go('games')},'Back')))); }
};

/* ---------- settings, how-to, certificate, welcome ---------- */
function showHowTo(){ let cl; cl=modal(h('div',{},h('h2',{},'❓ How it works'),h('ul',{class:'howto'},
  h('li',{},'🗺️ Travel through ',h('b',{},'8 stations'),'. When you finish a station, the next one opens.'),
  h('li',{},'🛣️ Collect ',h('b',{},'miles'),': +10 for a correct answer on the first try, +3 on the second try. 5 in a row = 🔥 streak bonus!'),
  h('li',{},'🏅 Miles give you a ',h('b',{},'rank'),': from Greenhorn 🌱 to Road Trip Legend 🏆.'),
  h('li',{},'⭐ Get up to ',h('b',{},'3 stars'),' per station – answer correctly on the first try!'),
  h('li',{},'📒 Every station gives you a ',h('b',{},'stamp'),' for your Travel Journal. Your texts are saved there, too.'),
  h('li',{},'🧺 Tap ',h('b',{style:'color:var(--teal-d)'},'highlighted words'),' to catch them. Practise them in the Word Catcher.'),
  h('li',{},'🤝 ',h('b',{},'Partner stops'),': work together with a partner. 🎬 ',h('b',{},'Teacher stops'),': watch a video with your teacher.'),
  h('li',{},'🎮 Unlock ',h('b',{},'games'),', beat your highscores and collect ',h('b',{},'badges'),'.'),
  h('li',{},'💾 Your progress is saved on this iPad. Make a backup in ⚙️ Settings from time to time.')),
  h('button',{class:'btn primary',onclick:()=>cl()},'Got it! 👍'))); }
function showSettings(){ const nameIn=h('input',{class:'field',value:S.name,autocomplete:'off',autocorrect:'off'}); const file=h('input',{type:'file',accept:'.json,.txt,application/json,text/plain',style:'display:none'});
  file.addEventListener('change',()=>{ const f=file.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(String(r.result).replace(/^﻿/,'')); if(!d||typeof d.miles!=='number') throw 0;
      if(confirm('Load this backup? Your current progress on this iPad will be replaced.')){ S=Object.assign(defState(),d); save(); cl(); go('home'); toast('✓ Backup loaded'); } }catch(e){ alert('Sorry – this is not a Road Trip backup file.'); } }; r.readAsText(f); });
  const snd=h('button',{class:'btn ghost',onclick:()=>{ S.sound=!S.sound; save(); snd.textContent=S.sound?'🔊 Sound on':'🔇 Sound off'; if(S.sound) sfx('ok'); }},S.sound?'🔊 Sound on':'🔇 Sound off');
  let cl; cl=modal(h('div',{},h('h2',{},'⚙️ Settings'),h('label',{class:'flabel'},'Your first name'),nameIn,h('button',{class:'btn ghost sm',onclick:()=>{ S.name=nameIn.value.trim().slice(0,30); save(); toast('✓ Saved'); go(CURP()); }},'Save name'),
    h('label',{class:'flabel'},'Sound'),snd,
    h('label',{class:'flabel'},'Backup'),h('p',{class:'small'},'Safari sometimes deletes saved data when a website has not been used for a while. Save a backup file on your iPad now and then – especially before holidays!'),
    h('div',{class:'row'},h('button',{class:'btn teal',onclick:()=>download('RoadTrip-backup_'+fileSafe(S.name)+'_'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(S))},'💾 Save backup'),h('button',{class:'btn ghost',onclick:()=>file.click()},'📂 Load backup'),file),
    h('label',{class:'flabel'},'Help'),h('button',{class:'btn ghost',onclick:()=>{ cl(); showHowTo(); }},'❓ How it works'),
    h('label',{class:'flabel'},'Start again'),h('button',{class:'btn ghost',style:'color:var(--red)',onclick:()=>{ if(confirm('Delete ALL your progress (miles, stamps, texts)?')&&confirm('Are you really sure? This cannot be undone.')){ S=defState(); save(); cl(); boot(); } }},'🗑️ Reset everything'))); }
function CURP(){ return 'home'; }
function showCertificate(){ const stars=STATIONS.reduce((a,s)=>a+(stS(s.id).stars||0),0); const r=rankOf(S.miles); let cl;
  cl=modal(h('div',{},h('div',{class:'cert'},h('div',{style:'font-size:50px'},'🚐🏆'),h('div',{class:'kicker'},'Certificate'),h('h1',{},'Road Trip West'),h('p',{},'This is to certify that'),h('h2',{style:'font-size:30px'},S.name||'a great traveller'),
    h('p',{},'has completed all 8 stations of the Thanksgiving trip to Wyoming – from Cody to the Wind River Reservation and the Blog Workshop.'),
    h('p',{},'🛣️ '+S.miles.toLocaleString('en-GB')+' miles · '+r.e+' '+r.n+' · ⭐ '+stars+' / 24 · 🏅 '+Object.keys(S.badges).length+' badges · 🧺 '+caughtCount()+' words'),h('p',{class:'small'},today())),
    h('div',{class:'row center noprint',style:'margin-top:14px'},h('button',{class:'btn primary',onclick:()=>cl()},'Close'))),{cls:'wide'}); confetti(); }
function welcome(){ const app=$('#app'); app.innerHTML=''; const inp=h('input',{placeholder:'Your first name',autocomplete:'off',autocorrect:'off',maxlength:30});
  const btn=h('button',{class:'btn primary big'},'Let’s go! 🚐'); const start=()=>{ const n=inp.value.trim(); if(!n){ shake(inp); inp.focus(); return; } S.name=n; S.seenIntro=true; save(); go('home'); setTimeout(showHowTo,400); };
  btn.onclick=start; inp.addEventListener('keydown',e=>{ if(e.key==='Enter') start(); });
  app.append(h('div',{class:'card welcome'},h('div',{class:'wbig'},'🚐'),h('div',{class:'kicker'},'Unit: Wyoming'),h('h1',{},'Road Trip West'),h('h3',{style:'color:var(--muted);font-weight:600'},'Thanksgiving in Wyoming'),
    h('p',{},'Join Nick and Laura on a trip to Cody, Wyoming. Discover the history of the West, meet Native American voices, learn a new tense – and write a blog entry for the class pinboard.'),
    h('p',{},h('b',{},'What’s your first name?')),inp,h('br'),btn)); }

/* ---------- boot ---------- */
function boot(){ updateHud(); if(!S.name) welcome(); else go('home'); }
document.addEventListener('DOMContentLoaded',()=>{
  $('#logo').onclick=()=>{ if(S.name) go('home'); };
  $$('.navb[data-go]').forEach(b=>b.onclick=()=>{ if(S.name) go(b.dataset.go); });
  $('#gear').onclick=showSettings;
  boot();
});
