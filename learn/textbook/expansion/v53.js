/* V5.3 Authentic English Learning Expansion: Learning Library hub, Language Lab, Sound Lab, Vocabulary collections,
   Daily English Five, Conversation games. Data: expansion/v53-data.js (window.AP_V53). Reuses AP.audio (MP3 or labelled
   browser-voice fallback), AP.huLine, and the existing 'vocab-practice' and 'speak-timer' components. */
(function(){
  const {h} = AP; const HU = () => AP.lang()==='hu'; const tr = (en, hu) => HU() ? hu : en;
  const D = () => window.AP_V53 || {lab:[],sound:[],vocab:[],games:{}};
  const app = () => document.getElementById('app');
  const hu = txt => HU() && txt ? AP.huLine(txt) : null;
  AP.routes = AP.routes || {};
  const WORDS_APP = '../../words/app/index.html';
  const wordsBox = links => (links && links.length) ? h('div',{class:'v53-wordsbox'},
      h('b',{}, '🔤 '+tr('Already taught in AngolOn Words (Mini Lessons):','Már szerepel az AngolOn Words minileckéi között:')), ' ', links.map(l=>'„'+l.title+'”').join(', '),
      h('p',{class:'meta'}, tr('Do that 60-second Mini Lesson first. This page does not repeat it: it reinforces the topic with new scenarios and different activities.','Előbb csináld meg azt az egyperces minileckét. Ez az oldal nem ismétli meg, hanem új helyzetekkel és más feladatokkal erősíti a témát.')),
      h('a',{class:'btn small alt',href:WORDS_APP}, tr('Open AngolOn Words → Mini Lessons','AngolOn Words megnyitása → Minileckék'))) : null;
  const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random()*a.length)];
  const norm = s => String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/can't/g,'can not').replace(/won't/g,'will not').replace(/cannot/g,'can not')
    .replace(/n't/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\bit's\b/g,'it is')
    .replace(/[.!?,;:"]/g,' ').replace(/\s+/g,' ').trim();
  const deacc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const say = (text, title, src) => AP.audio.play(src||null, text, title||text);
  const back = (href, label) => h('p',{}, h('a',{href}, '← '+label));
  const draftNote = () => h('p',{class:'note'}, h('span',{class:'draft-tag'}, tr('Draft V5.3 · original content · Hungarian help needs native review','Vázlat V5.3 · saját tartalom · a magyar segítséget anyanyelvi lektornak át kell néznie')));
  const voiceNote = () => h('p',{class:'meta'}, tr('Audio: prepared recordings only (no robotic browser voice). Where a clip is not ready you see "Audio coming soon". There is no automatic pronunciation scoring.','Hang: csak előre elkészített felvételek (nincs robothang). Ahol még nincs kész hangfájl, a „Hang hamarosan” felirat látható. Automatikus kiejtésértékelés nincs.'));
  const fb = () => h('div',{class:'note v53-fb','aria-live':'polite'});
  const good = (el, msg) => { el.innerHTML = '<span class="good">✓ '+AP.esc(msg||tr('Correct!','Helyes!'))+'</span>'; };
  const bad = (el, msg) => { el.innerHTML = '<span class="badc">✗</span> '+AP.esc(msg||tr('Try again.','Próbáld újra.')); };

  /* ---------- Learning Library hub ---------- */
  AP.routes.hub = function(){
    const d = D(); const root = app(); root.innerHTML='';
    root.append(back('#/', AP.t('nav.home','Home')));
    root.append(h('h1',{}, '🧭 '+tr('Learning Library','Tanulási könyvtár')));
    root.append(h('p',{class:'meta'}, tr('Everything that is ready to use, in one place. English is the learning language; switch to HU for Hungarian help.','Minden kész anyag egy helyen. A tanulás nyelve az angol; HU módban magyar segítséget kapsz.')));
    const card = (icon, title, sub, href) => h('a',{class:'card link v53-card',href}, h('div',{style:'font-size:2rem'},icon), h('h3',{},title), h('div',{class:'meta'},sub));
    const nW = d.vocab.reduce((a,s)=>a+s.words.length,0);
    root.append(h('h2',{class:'v54-h'}, tr('Labs and daily practice','Laborok és napi gyakorlás')));
    root.append(h('div',{class:'grid'},
      card('🔬', tr('Language Lab','Nyelvi labor'), d.lab.length+tr(' topics: confusing words and grammar, 5 activity types each',' téma: összekevert szavak és nyelvtan, mindegyikben 5 feladattípus'), '#/lab'),
      card('🔊', tr('Sound Lab · Pre-A1','Hanglabor · Pre-A1'), d.sound.length+tr(' sets: alphabet, W/V, pan/pen, numbers, colors, time…',' csomag: ábécé, W/V, pan/pen, számok, színek, idő…'), '#/sound'),
      card('5️⃣', tr('Daily English Five','Napi angol ötös'), tr('5 new words a day, listening, reading, recall, speaking, writing, review','Napi 5 új szó, hallás, olvasás, felidézés, beszéd, írás, ismétlés'), '#/daily5'),
      card('📚', tr('Vocabulary collections','Szókincs-gyűjtemények'), d.vocab.length+tr(' sets · ',' csomag · ')+nW+tr(' words · AngolOn Words format',' szó · AngolOn Words formátum'), '#/vocab-sets'),
      card('🔤', tr('AngolOn Words · Mini Lessons','AngolOn Words · Minileckék'), (d.words_minilessons||[]).length+tr(' existing 30–90 second lessons in the vocabulary app. The labs reinforce them.',' meglévő 30–90 másodperces lecke a szótanuló appban. A laborok ezeket erősítik.'), WORDS_APP),
      card('🤖', AP.t('titan.knowledge','TITAN knowledge'), tr('What TITAN knows about the site, EN and HU','Amit TITAN tud az oldalról, angolul és magyarul'), '#/titan-knowledge')));
    root.append(h('p',{class:'v54-also'}, tr('Also: ','Még: '), h('a',{href:'#/'}, AP.t('nav.home','Textbook')), ' · ', h('a',{href:'#/games'}, AP.t('nav.games','Games & Activities')), ' · ', h('a',{href:'#/downloads'}, AP.t('nav.library','Downloads'))));
    if (d.words_minilessons) root.append(h('details',{class:'section'}, h('summary',{}, tr('What the AngolOn Words Mini Lessons already cover','Amit az AngolOn Words minileckéi már lefednek')), h('ul',{}, d.words_minilessons.map(m=>h('li',{}, m.title)))));
    root.append(h('h2',{}, tr('Planned, not built yet','Tervezett, még nem elkészült')));
    root.append(h('p',{class:'note'}, tr('These parts of the specification are not published as activities yet (no buttons, so nothing pretends to work):','A specifikáció ezen részei még nincsenek feladatként közzétéve (nincs gomb, így semmi nem tesz úgy, mintha működne):')));
    root.append(h('ul',{class:'v53-planned'}, ['English in Action role-plays (restaurant, hotel, airport, job interview, meetings, customer service…)','Interest collections beyond the existing lessons (horses, terrarium, farming, pottery, music, maps, biographies…)','Reading Library: graded adaptations of the original stories and the Bobül universe, mini-books','Exam Preparation: original B1/B2/C1 and IELTS-style practice (existing level tests are unchanged)','More games: Guess Who?, Who Am I?, Twenty Questions, Describe It Draw It, Guess That Movie, Sell Me This, Pretend Store, Collaborative Story, Creature Designer, Vocabulary Adventure, Classroom Inventory Challenge'].map(x=>h('li',{},x))));
  };

  /* ---------- Language Lab ---------- */
  AP.routes.lab = function(id){
    if (id) return labTopic(decodeURIComponent(id));
    const d = D(); const root = app(); root.innerHTML='';
    root.append(back('#/hub', tr('Learning Library','Tanulási könyvtár')));
    root.append(h('h1',{}, '🔬 '+tr('Language Lab','Nyelvi labor')));
    root.append(h('p',{class:'meta'}, tr('Confusing word pairs and grammar points that real learners find difficult. Each topic: explanation, multiple choice, typed correction, sentence building and practice in context. All examples are anonymized or fictional.','Gyakran összekevert szavak és nyelvtani pontok, amelyekkel a tanulók valóban küzdenek. Minden témában: magyarázat, feleletválasztás, javítás gépeléssel, mondatépítés és gyakorlás szövegkörnyezetben. Minden példa anonim vagy kitalált.')));
    root.append(draftNote());
    const sel = h('select',{'aria-label':'Level'}, h('option',{value:''},tr('All levels','Minden szint')), ['A1','A2','B1','B2'].map(l=>h('option',{value:l},l)));
    const list = h('div',{}); const done = AP.state.get('v53lab',{});
    const render = () => { list.innerHTML='';
      [['contrast',tr('Confusing words','Összekevert szavak')],['grammar',tr('Grammar','Nyelvtan')]].forEach(([g,label]) => {
        const items = d.lab.filter(t=>t.group===g && (!sel.value || t.level===sel.value)); if (!items.length) return;
        list.append(h('h2',{}, label+' ('+items.length+')'), h('div',{class:'v53-topics'}, items.map(t => h('a',{class:'v53-topic',href:'#/lab/'+t.id,'data-id':t.id}, h('b',{},t.title), h('span',{class:'meta'}, ' '+t.level+(done[t.id]?' · ✅ '+done[t.id]:'')), t.real.length? h('span',{class:'v53-real'}, tr('real learner example','valódi tanulói példa')):null, t.words_links? h('span',{class:'v53-real v53-reinf'}, tr('reinforces AngolOn Words','az AngolOn Words-öt erősíti')):null)))); }); };
    sel.onchange = render; root.append(h('div',{class:'pl-filters'}, sel), list); render();
  };
  function labTopic(id){
    const d = D(); const t = d.lab.find(x=>x.id===id); const root = app(); root.innerHTML='';
    root.append(back('#/lab', tr('Language Lab','Nyelvi labor')));
    if (!t) { root.append(h('p',{}, 'Topic not found: '+id)); return; }
    let score = 0, total = 0; const scoreEl = h('div',{class:'v53-score'});
    const upd = () => { scoreEl.textContent = tr('Score: ','Pontszám: ')+score+' / '+total; const s=AP.state.get('v53lab',{}); s[t.id]=score+'/'+total; AP.state.set('v53lab',s); };
    const mark = ok => { total++; if (ok) score++; upd(); };
    root.append(h('div',{class:'meta'}, t.level+' · '+(t.group==='contrast'?tr('Confusing words','Összekevert szavak'):tr('Grammar','Nyelvtan'))), h('h1',{}, t.title));
    if (t.words_links) root.append(wordsBox(t.words_links));
    const s1 = h('div',{class:'section'}, h('h2',{}, AP.playBtn(null, t.explain, t.title), ' 1. '+tr('Explanation','Magyarázat')), h('div',{class:'body'}, t.explain), hu(t.hu));
    if (t.real.length) s1.append(h('div',{class:'v53-realbox'}, h('b',{}, tr('Real learner difficulty (anonymized):','Valódi tanulói nehézség (anonim):')), t.real.map(r => h('div',{}, h('s',{class:'badc'}, r[0]), ' → ', h('b',{class:'good'}, r[1])))));
    root.append(s1);
    // 2 multiple choice
    const s2 = h('div',{class:'section'}, h('h2',{}, '2. '+tr('Choose the right word','Válaszd ki a helyes szót')), hu('Válaszd ki a mondatba illő szót. A mondat angol, gondolkodj angolul.'));
    t.mc.forEach((q,qi) => { const f = fb(); let answered=false; s2.append(h('div',{class:'v53-q','data-q':'mc'+qi}, h('p',{}, q[0]), h('div',{class:'row'}, q[1].map((o,oi) => h('button',{class:'opt',onclick:(e)=>{ if(answered) return; answered=true; const ok = oi===q[2]; e.currentTarget.classList.add(ok?'right':'wrong'); ok? good(f) : bad(f, tr('Answer: ','Megoldás: ')+q[1][q[2]]); mark(ok); }}, o))), f)); });
    root.append(s2);
    // 3 typed correction
    const s3 = h('div',{class:'section'}, h('h2',{}, '3. '+tr('Correct the mistake','Javítsd ki a hibát')), hu('Írd be a mondatot helyesen. Az összevonások (I\'m / I am) és az írásjelek nem számítanak.'));
    t.fix.forEach((x,xi) => { const f = fb(); const inp = h('input',{type:'text',class:'v53-input','aria-label':'Correction',autocomplete:'off',autocapitalize:'off',spellcheck:'false'}); let tries=0, closed=false;
      const check = () => { if (closed) return; const ok = x[1].some(a => norm(a)===norm(inp.value)); tries++;
        if (ok) { good(f); closed=true; mark(true); } else if (tries>=2) { bad(f, tr('One good answer: ','Egy jó megoldás: ')+x[1][0]); closed=true; mark(false); } else bad(f, tr('Not yet. Look again and try once more.','Még nem. Nézd meg újra, és próbáld még egyszer.')); };
      inp.addEventListener('keydown', e => { if (e.key==='Enter') check(); });
      s3.append(h('div',{class:'v53-q','data-q':'fix'+xi}, h('p',{}, h('s',{}, x[0])), inp, ' ', h('button',{class:'btn small',onclick:check}, tr('Check','Ellenőrzés')), f)); });
    root.append(s3);
    // 4 sentence building
    const s4 = h('div',{class:'section'}, h('h2',{}, '4. '+tr('Build the sentence','Építsd fel a mondatot')), hu('Koppints a szavakra a helyes sorrendben. Ha tévedtél, koppints a mondatban a szóra, és visszakerül.'));
    t.build.forEach((target,bi) => { const words = target.replace(/[.!?]$/,'').split(' '); const end = (target.match(/[.!?]$/)||[''])[0];
      let pool = shuffle(words); if (pool.join(' ')===words.join(' ') && words.length>1) pool = pool.slice(1).concat(pool[0]);
      const ans = []; const line = h('div',{class:'v53-line',role:'group','aria-label':tr('Your sentence','A te mondatod')}); const bank = h('div',{class:'v53-bank',role:'group','aria-label':tr('Word bank','Szavak')}); const f = fb(); let closed=false;
      /* V5.5: tap-to-order. Chips use their own visible style (.v55-chip). The old shared .chip class is white-on-transparent (made for the dark header) and was invisible on the light lesson page. */
      const mk = (w, inLine, i) => h('button',{type:'button',class:'v55-chip'+(inLine?' in-line':''),'aria-label':(inLine?tr('Remove word: ','Szó eltávolítása: '):tr('Add word: ','Szó hozzáadása: '))+w,onclick:()=>{ if(closed) return; if(inLine) pool.push(ans.splice(i,1)[0]); else ans.push(pool.splice(i,1)[0]); draw(); }}, w);
      const hint = h('span',{class:'v55-hint'});
      const draw = () => { line.innerHTML=''; bank.innerHTML='';
        ans.forEach((w,i)=> line.append(mk(w,true,i)));
        pool.forEach((w,i)=> bank.append(mk(w,false,i)));
        if (!ans.length) line.append(h('span',{class:'v55-ph'}, tr('Tap the words in order','Koppints a szavakra sorrendben')));
        hint.textContent = pool.length ? pool.length+tr(' words left',' szó van hátra') : tr('All words used. Press Check.','Minden szó felhasználva. Nyomd meg az Ellenőrzést.'); };
      draw();
      s4.append(h('div',{class:'v53-q','data-q':'build'+bi}, line, bank, hint, h('div',{}, h('button',{type:'button',class:'btn small',onclick:()=>{ if(closed) return; if (pool.length) { bad(f, tr('Use all the words: ','Használd az összes szót: ')+pool.length+tr(' left.',' maradt.')); return; } const ok = norm(ans.join(' ')+end)===norm(target); closed=true; ok? good(f, target) : bad(f, tr('Correct order: ','Helyes sorrend: ')+target); mark(ok); }}, tr('Check','Ellenőrzés')), ' ', h('button',{type:'button',class:'btn small alt','aria-label':tr('Reset','Újra'),onclick:()=>{ pool = shuffle(words); if (pool.join(' ')===words.join(' ') && words.length>1) pool = pool.slice(1).concat(pool[0]); ans.length=0; closed=false; f.innerHTML=''; draw(); }}, '↺ '+tr('Reset','Újra'))), f)); });
    root.append(s4);
    // 5 context
    const s5 = h('div',{class:'section'}, h('h2',{}, '5. '+tr('Practice in context','Gyakorlás szövegkörnyezetben')), hu('Válaszd ki a legördülő listából a mondatba illő változatot.'));
    t.ctx.forEach((c,ci) => { const f = fb(); const sel = h('select',{'aria-label':'Choose'}, h('option',{value:''},'…'), c[1].map((o,oi)=>h('option',{value:String(oi)},o))); let closed=false;
      sel.onchange = () => { if (closed || sel.value==='') return; closed=true; const ok = +sel.value===c[2]; ok? good(f) : bad(f, tr('Answer: ','Megoldás: ')+c[1][c[2]]); mark(ok); sel.disabled=true; };
      s5.append(h('div',{class:'v53-q','data-q':'ctx'+ci}, h('p',{}, c[0], ' ', sel, ' ', c[3]), f)); });
    root.append(s5, scoreEl); upd();
    const i = d.lab.indexOf(t); const nx = d.lab[(i+1)%d.lab.length];
    root.append(h('div',{class:'navrow'}, h('a',{class:'btn alt',href:'#/lab'}, '← '+tr('All topics','Összes téma')), h('a',{class:'btn',href:'#/lab/'+nx.id}, nx.title+' →')));
  }

  /* ---------- Sound Lab ---------- */
  AP.routes.sound = function(id){
    const d = D(); const root = app(); root.innerHTML='';
    if (id) return soundSet(decodeURIComponent(id));
    root.append(back('#/hub', tr('Learning Library','Tanulási könyvtár')));
    root.append(h('h1',{}, '🔊 '+tr('Sound Lab · Pre-A1 foundations','Hanglabor · Pre-A1 alapok')));
    root.append(h('p',{class:'meta'}, tr('Tap, listen, choose and repeat. Pictures and colors help children who cannot read yet.','Koppints, hallgasd, válassz és ismételd. A képek és a színek segítenek azoknak a gyerekeknek, akik még nem tudnak olvasni.')), voiceNote(), draftNote());
    root.append(h('div',{class:'v53-topics'}, d.sound.map(s => h('a',{class:'v53-topic',href:'#/sound/'+s.id,'data-id':s.id}, h('b',{}, s.title), h('span',{class:'meta'}, ' '+s.items.length)))));
  };
  function tile(it, kind, onclick){
    const vis = kind==='color' ? h('span',{class:'v53-swatch',style:'background:'+it.v}) : (it.v ? h('span',{class:'v53-emoji','aria-hidden':'true'}, it.v) : null);
    return h('button',{class:'v53-tile',onclick}, vis, h('span',{class:'v53-tt'}, it.t));
  }
  function soundSet(id){
    const d = D(); const s = d.sound.find(x=>x.id===id); const root = app();
    root.append(back('#/sound', tr('Sound Lab','Hanglabor')));
    if (!s) { root.append(h('p',{}, 'Not found: '+id)); return; }
    root.append(...[h('h1',{}, s.title), wordsBox(s.words_links), hu(s.hu), voiceNote()].filter(x=>x!=null)); if (s.note) root.append(h('p',{class:'note'}, s.note));
    /* V5.6: phonics = letter-name clip + example-word clip (isolated letter SOUNDS cannot be produced cleanly by this TTS and need a human recording) */
    const play = it => { if (s.id==='phonics') { const m=window.ANGOLON_AUDIO||{}, L=it.s.split(',')[0].trim().toUpperCase(), w=it.s.split(',').pop().trim(); const a=m[AngolonAudio.fnv('en|'+L)], b=m[AngolonAudio.fnv('en|'+w)]; return AP.audio.playSeq([a,b].filter(Boolean), it.t); } say(it.s, it.t, it.a); };
    root.append(h('div',{class:'section'}, h('h2',{}, '👂 '+tr('Tap and listen','Koppints és hallgasd')), h('div',{class:'v53-tiles'}, s.items.map(it => tile(it, s.kind, ()=>play(it))))));
    if (s.kind==='repeat') {
      const box = h('div',{class:'section'}, h('h2',{}, '🔁 '+tr('Repeat after me','Ismételd utánam')), h('p',{class:'note'}, tr('Listen, say it aloud, then tick it yourself. Nobody records or scores your voice.','Hallgasd meg, mondd ki hangosan, majd pipáld ki magad. A hangodat senki nem rögzíti és nem értékeli.')));
      s.items.forEach(it => { const cb = h('button',{class:'btn small alt',onclick:(e)=>{ e.currentTarget.textContent='✓ '+tr('I said it','Kimondtam'); e.currentTarget.classList.add('on'); }}, tr('I said it','Kimondtam'));
        box.append(h('div',{class:'row v53-rep'}, AP.playBtn(it.a||null, it.s, it.t), h('span',{style:'font-size:1.6rem'}, it.v||''), h('b',{}, it.t), cb)); });
      root.append(box); return;
    }
    if (s.kind==='spell') {
      const box = h('div',{class:'section'}, h('h2',{}, '✍️ '+tr('Listen and write','Hallgasd és írd le')));
      let cur = pick(s.items); const inp = h('input',{type:'text',class:'v53-input','aria-label':'Answer',autocomplete:'off',autocapitalize:'off',spellcheck:'false'}); const f = fb();
      const check = () => { const ok = inp.value.trim().toLowerCase().replace(/\s/g,'')===cur.t.toLowerCase(); ok? good(f, cur.t) : bad(f, tr('It was: ','Ez volt: ')+cur.t); };
      inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
      box.append(h('div',{class:'row'}, h('button',{class:'btn',onclick:()=>say(cur.s,'?')}, '▶ '+tr('Play','Lejátszás')), inp, h('button',{class:'btn small',onclick:check}, tr('Check','Ellenőrzés')), h('button',{class:'btn small alt',onclick:()=>{ cur = pick(s.items); inp.value=''; f.innerHTML=''; say(cur.s,'?'); }}, tr('Next','Következő'))), f);
      root.append(box); return;
    }
    // listening challenge
    const box = h('div',{class:'section v53-challenge'}, h('h2',{}, '🎯 '+tr('Listening challenge','Hallás utáni feladat')), hu(s.kind==='rhyme' ? 'Hallgasd meg a szót, és válaszd ki, mi rímel rá.' : 'Hallgasd meg, és koppints arra, amit hallottál.'));
    const area = h('div',{}); const f = fb(); let n=0, ok=0; const sc = h('div',{class:'v53-score'});
    const round = () => { area.innerHTML=''; f.innerHTML=''; let target, opts, prompt;
      if (s.kind==='rhyme') { const g = pick(s.groups); const a = s.items[g[0]], b = s.items[g[1]]; prompt = a; target = b; const others = shuffle(s.items.filter(x=>x!==a && x!==b)).slice(0,2); opts = shuffle([b, ...others]); }
      else if (s.groups) { const g = pick(s.groups); opts = g.map(i=>s.items[i]); target = pick(opts); prompt = target; }
      else { target = pick(s.items); opts = shuffle([target, ...shuffle(s.items.filter(x=>x!==target)).slice(0,3)]); prompt = target; }
      area.append(h('div',{class:'row'}, h('button',{class:'btn',onclick:()=>play(prompt)}, '▶ '+tr('Listen','Hallgasd')), s.kind==='rhyme'? h('b',{}, prompt.v+' '+prompt.t+' → ?') : null));
      let done=false;
      area.append(h('div',{class:'v53-tiles'}, opts.map(o => tile(o, s.kind, (e)=>{ if(done) return; done=true; n++; if (o===target){ ok++; e.currentTarget.classList.add('right'); good(f, target.t); } else { e.currentTarget.classList.add('wrong'); bad(f, tr('It was: ','Ez volt: ')+target.t); } sc.textContent = ok+' / '+n; }))));
      area.append(h('button',{class:'btn small alt',onclick:()=>{ round(); setTimeout(()=>play(s.kind==='rhyme'?null:null),0); }}, tr('Next','Következő')+' →'));
      setTimeout(()=>play(prompt), 150); };
    box.append(area, f, sc); root.append(box); round();
  }

  /* ---------- Vocabulary collections ---------- */
  const wordsLink = (name, words) => h('a',{class:'btn',href:'../../words/app/index.html#import='+encodeURIComponent(words.map(v=>v.en+' = '+v.hu).join('\n'))+'&name='+encodeURIComponent(name)}, '🔤 '+AP.t('words.openin','Add these words to Angolon Words'));
  AP.routes['vocab-sets'] = function(id){
    const d = D(); const root = app(); root.innerHTML='';
    if (!id) {
      root.append(back('#/hub', tr('Learning Library','Tanulási könyvtár')), h('h1',{}, '📚 '+tr('Vocabulary collections','Szókincs-gyűjtemények')), draftNote());
      root.append(h('div',{class:'v53-topics'}, d.vocab.map(s => h('a',{class:'v53-topic',href:'#/vocab-sets/'+s.id,'data-id':s.id}, h('b',{}, HU()? s.title_hu : s.title), h('span',{class:'meta'}, ' '+s.words.length+tr(' words',' szó'))))));
      return;
    }
    const s = d.vocab.find(x=>x.id===id); root.append(back('#/vocab-sets', tr('Vocabulary collections','Szókincs-gyűjtemények')));
    if (!s) { root.append(h('p',{},'Not found')); return; }
    root.append(h('h1',{}, s.title), HU()? AP.huLine(s.title_hu) : null);
    root.append(h('div',{class:'row'}, wordsLink('AngolOn '+s.title, s.words), h('button',{class:'btn alt',onclick:()=>AP.download('angolon_'+s.id+'.txt', s.words.map(v=>v.en+' = '+v.hu).join('\n'))}, '⬇ '+AP.t('words.export','Export for Angolon Words (English = Hungarian)')), h('button',{class:'btn alt',onclick:(e)=>{ const txt=s.words.map(v=>v.en+' = '+v.hu).join('\n'); (navigator.clipboard? navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{e.target.textContent='✓ '+tr('Copied','Másolva');}).catch(()=>{e.target.textContent=tr('Copy not allowed here: use Export','A másolás itt nem engedélyezett: használd az Exportot');}); }}, '📋 '+tr('Copy (English = Hungarian)','Másolás (angol = magyar)'))));
    const w = h('div',{class:'widget'}); root.append(w); AP.mount('vocab-practice', w, {vocab:s.words.map(v=>Object.assign({},v)), title:s.title});
    root.append(h('div',{class:'v53-table-wrap'}, h('table',{class:'v53-table'}, h('tr',{}, h('th',{},''), h('th',{},'English'), h('th',{},'Magyar'), h('th',{},tr('Meaning and example','Jelentés és példa')), h('th',{},'CEFR')),
      s.words.map(v => h('tr',{}, h('td',{}, AP.playBtn(v.audio||null, v.en, v.en)), h('td',{}, h('b',{},v.en), h('div',{class:'meta'}, v.register)), h('td',{}, v.hu), h('td',{}, v.definition, h('div',{}, h('i',{}, v.example))), h('td',{}, v.cefr))))));
  };

  /* ---------- Daily English Five ---------- */
  AP.routes.daily5 = function(){
    const d = D(); const root = app(); root.innerHTML='';
    const st = AP.state.get('d5',{known:{},hard:{}});
    root.append(back('#/hub', tr('Learning Library','Tanulási könyvtár')), h('h1',{}, '5️⃣ '+tr('Daily English Five','Napi angol ötös')));
    root.append(h('p',{class:'meta'}, tr('Habit over Duty: 10–15 minutes, same time every day. Five words in context, then listening, reading, recall in both directions, speaking, writing and review.','Szokás, nem kötelesség: 10–15 perc, minden nap ugyanakkor. Öt szó szövegkörnyezetben, majd hallás, olvasás, felidézés mindkét irányban, beszéd, írás és ismétlés.')));
    root.append(h('p',{class:'note'}, tr('Your progress is saved only in this browser on this device. There is no account or sync.','A haladásod csak ebben a böngészőben, ezen az eszközön mentődik. Nincs fiók és nincs szinkronizálás.')));
    const setSel = h('select',{'aria-label':'Interest'}, d.vocab.map(s=>h('option',{value:s.id}, HU()? s.title_hu : s.title)));
    const lvSel = h('select',{'aria-label':'Level'}, h('option',{value:''},tr('Any level','Bármilyen szint')), ['A1','A2','B1','B2','C1','C2'].map(l=>h('option',{value:l},tr('up to ','legfeljebb ')+l)));
    const out = h('div',{});
    const ORDER=['A1','A2','B1','B2','C1','C2'];
    const start = () => { out.innerHTML=''; const s = d.vocab.find(x=>x.id===setSel.value);
      let pool = s.words.filter(w => !lvSel.value || ORDER.indexOf(w.cefr) <= ORDER.indexOf(lvSel.value)); if (pool.length<5) pool = s.words;
      const fresh = pool.filter(w => !(st.known[w.en]>=2)); const today = shuffle(fresh.length>=5? fresh : pool).slice(0,5);
      const hard = Object.keys(st.hard).map(en => d.vocab.flatMap(x=>x.words).find(w=>w.en===en)).filter(Boolean).filter(w=>!today.includes(w)).slice(0,5);
      const steps = [
        ['1. '+tr('New words','Új szavak'), box => { box.append(hu('Hallgasd meg és olvasd el a szavakat a példamondattal. A magyar csak segítség.')); today.forEach(w => box.append(h('div',{class:'vcard'}, AP.playBtn(w.audio||null, w.en, w.en), h('div',{}, h('b',{},w.en),' = ',h('span',{class:'hu'},w.hu), h('div',{class:'meta'}, w.definition), h('i',{}, w.example), ' ', h('button',{class:'btn small alt',onclick:()=>say(w.example,'Example')}, '▶ '+AP.t('ui.example','example')))))); }],
        ['2. '+tr('Listen','Hallgasd'), box => { box.append(hu('Hallgasd meg a mondatot, és válaszd ki, melyik szó volt benne.')); quizRound(box, today, w => { say(w.example,'?'); return h('button',{class:'btn',onclick:()=>say(w.example,'?')}, '▶ '+tr('Play the sentence','Mondat lejátszása')); }); }],
        ['3. '+tr('Read','Olvasd'), box => { box.append(hu('Olvasd el a mondatot, és válaszd ki a hiányzó szót.')); quizRound(box, today, w => h('p',{}, w.example.replace(new RegExp(w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'_____'))); }],
        ['4. '+tr('Recall','Felidézés'), box => { box.append(hu('Írd be a szót. Először magyarról angolra, aztán angolról magyarra. Ékezet nélkül is elfogadjuk a magyart.')); recall(box, today); }],
        ['5. '+tr('Speak','Beszélj'), box => { box.append(h('p',{}, tr('Talk for 30–60 seconds about your day. Use at least two of today\'s words: ','Beszélj 30–60 másodpercig a napodról. Használj legalább két mai szót: '), h('b',{}, today.map(w=>w.en).join(', '))), h('p',{class:'note'}, tr('No recording, no automatic scoring.','Nincs felvétel és nincs automatikus értékelés.'))); const w = h('div',{class:'widget'}); box.append(w); AP.mount('speak-timer', w, {}); }],
        ['6. '+tr('Write','Írj'), box => { box.append(hu('Írj három mondatot, mindegyikben legyen egy mai szó.')); const ta = h('textarea',{rows:4,class:'v53-input',style:'width:100%','aria-label':'Sentences'}); const f = fb(); box.append(ta, h('button',{class:'btn small',onclick:()=>{ const sents = ta.value.split(/[.!?\n]+/).map(x=>x.trim()).filter(Boolean); const used = today.filter(w => ta.value.toLowerCase().includes(w.en.toLowerCase())); const okS = sents.filter(x=>x.split(/\s+/).length>=4).length; if (okS>=3 && used.length>=2) good(f, tr('Great: ','Szuper: ')+okS+tr(' sentences, words used: ',' mondat, használt szavak: ')+used.map(w=>w.en).join(', ')); else bad(f, tr('Write 3 sentences of 4+ words and use at least 2 of today\'s words. Used so far: ','Írj 3 legalább 4 szavas mondatot, és használj legalább 2 mai szót. Eddig: ')+(used.map(w=>w.en).join(', ')||'–')); }}, tr('Check','Ellenőrzés')), f, h('p',{class:'meta'}, tr('The check only counts sentences and words; a teacher should read the grammar.','Az ellenőrzés csak a mondatokat és a szavakat számolja; a nyelvtant tanárnak kell átnéznie.'))); }],
        ['7. '+tr('Review','Ismétlés'), box => { box.append(hu('Ismételd át a mai és a korábban nehéz szavakat.')); const all = today.concat(hard); box.append(h('p',{class:'meta'}, tr('Difficult words from earlier days: ','Korábban nehéz szavak: ')+(hard.map(w=>w.en).join(', ')||'–'))); const w = h('div',{class:'widget'}); box.append(w); AP.mount('vocab-practice', w, {vocab:all.map(v=>Object.assign({},v)), title:'Daily Five'});
          box.append(h('div',{class:'row'}, h('button',{class:'btn',onclick:(e)=>{ today.forEach(w=>{ st.known[w.en]=(st.known[w.en]||0)+1; }); AP.state.set('d5',st); e.currentTarget.textContent='✓ '+tr('Saved on this device','Mentve ezen az eszközön'); }}, '✓ '+tr('Finish today','Mai nap befejezése')), wordsLink('Daily Five '+new Date().toISOString().slice(0,10), today))); }]];
      const tabs = h('div',{class:'stepper'}); const body = h('div',{class:'section'});
      const show = k => { [...tabs.children].forEach((b,i)=>b.classList.toggle('on',i===k)); body.innerHTML=''; body.append(h('h2',{}, steps[k][0])); steps[k][1](body);
        body.append(h('div',{class:'navrow'}, k>0? h('button',{class:'btn alt',onclick:()=>show(k-1)},'← '+AP.t('nav.prev','Back')):h('span'), k<steps.length-1? h('button',{class:'btn',onclick:()=>show(k+1)}, AP.t('nav.next','Next')+' →'):h('span'))); };
      steps.forEach((s,k)=>tabs.append(h('button',{onclick:()=>show(k)}, s[0])));
      out.append(tabs, body); show(0); };
    function quizRound(box, words, promptFn){ let i=0; const area=h('div',{}); box.append(area);
      const next = () => { area.innerHTML=''; if (i>=words.length) { area.append(h('p',{class:'good'}, '✓ '+tr('Done!','Kész!'))); return; } const w = words[i]; const f = fb(); let done=false;
        area.append(promptFn(w), h('div',{class:'row'}, shuffle(words).map(o => h('button',{class:'opt',onclick:(e)=>{ if(done) return; done=true; if (o===w) { e.currentTarget.classList.add('right'); good(f); } else { e.currentTarget.classList.add('wrong'); bad(f, w.en); st.hard[w.en]=1; AP.state.set('d5',st); } setTimeout(()=>{ i++; next(); }, 900); }}, o.en))), f); };
      next(); }
    function recall(box, words){ const huOk = (w, v) => { const vs = w.hu.split(/[,;/]|\(|\)/).map(x=>x.trim().toLowerCase()).filter(Boolean); const a = v.trim().toLowerCase(); return vs.includes(a) || vs.map(deacc).includes(deacc(a)) || deacc(w.hu.toLowerCase())===deacc(a); };
      words.forEach((w,wi) => { [['hu2en', w.hu, v => norm(v)===norm(w.en), w.en],['en2hu', w.en, v => huOk(w,v), w.hu]].forEach(([dir, prompt, test, ans]) => {
        const inp = h('input',{type:'text',class:'v53-input','aria-label':dir,autocomplete:'off',autocapitalize:'off',spellcheck:'false'}); const f = fb(); let closed=false;
        const check = () => { if (closed) return; closed=true; if (test(inp.value)) good(f); else { bad(f, ans); st.hard[w.en]=1; AP.state.set('d5',st); } };
        inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
        box.append(h('div',{class:'v53-q','data-q':dir+wi}, h('span',{class:'meta'}, dir==='hu2en'?'HU → EN: ':'EN → HU: '), h('b',{}, prompt), ' ', inp, ' ', h('button',{class:'btn small',onclick:check}, tr('Check','Ellenőrzés')), f)); }); }); }
    root.append(h('div',{class:'pl-filters'}, setSel, lvSel, h('button',{class:'btn',onclick:start}, tr('Start today\'s five','Mai öt indítása'))), out); start();
  };

  /* ---------- Conversation games ---------- */
  AP.routes.games = function(g){
    const d = D(); const root = app(); root.innerHTML='';
    root.append(back(g? '#/games':'#/', g? AP.t('nav.games','Games & Activities') : AP.t('nav.home','Textbook')));
    if (!g) { root.append(h('h1',{}, '🎲 '+AP.t('nav.games','Games & Activities')));
      root.append(h('a',{class:'card link v53-card v54-practice',href:'#/practice'}, h('div',{style:'font-size:2rem'},'🧩'), h('h3',{}, AP.t('practice.title','Practice Library')), h('div',{class:'meta'}, tr('150 short activities, A1 to C1+, filter by level, type and interest','150 rövid feladat, A1–C1+, szűrés szint, típus és érdeklődés szerint'))));
      root.append(h('h2',{class:'v54-h'}, tr('Conversation games','Beszélgetős játékok')), draftNote());
      root.append(h('div',{class:'v53-topics'}, [['fix','Fix the Mistake','Javítsd ki!'],['this-or-that','This or That?','Ez vagy az?'],['would-you-rather','Would You Rather?','Mit választanál?']].map(([id,en,hh])=>h('a',{class:'v53-topic',href:'#/games/'+id,'data-id':id}, h('b',{}, tr(en,hh))))));
      root.append(h('p',{class:'note'}, tr('More games from the specification are planned but not built yet; see the Learning Library page.','A specifikáció további játékai tervezettek, de még nem készültek el; lásd a Tanulási könyvtár oldalt.'))); return; }
    if (g==='fix') {
      root.append(h('h1',{}, tr('Fix the Mistake','Javítsd ki!')), hu('Javítsd ki az angol mondatot. Válassz szintet. A mondatok a Nyelvi labor témáiból jönnek.'));
      const lv = h('select',{'aria-label':'Level'}, h('option',{value:''},tr('All levels','Minden szint')), ['A1','A2','B1','B2'].map(l=>h('option',{value:l},l)));
      const area = h('div',{class:'section'}); let n=0, ok=0;
      const next = () => { area.innerHTML=''; const items = d.lab.filter(t=>!lv.value||t.level===lv.value).flatMap(t=>t.fix.map(x=>({x,t}))); const {x,t} = pick(items);
        const inp = h('input',{type:'text',class:'v53-input','aria-label':'Correction',autocomplete:'off',autocapitalize:'off',spellcheck:'false'}); const f = fb(); let closed=false;
        const check = () => { if (closed) return; closed=true; n++; if (x[1].some(a=>norm(a)===norm(inp.value))) { ok++; good(f); } else bad(f, x[1][0]); f.append(h('div',{}, h('a',{href:'#/lab/'+t.id}, tr('Topic: ','Téma: ')+t.title))); sc.textContent = ok+' / '+n; };
        inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
        area.append(h('p',{}, h('s',{}, x[0])), inp, ' ', h('button',{class:'btn small',onclick:check}, tr('Check','Ellenőrzés')), ' ', h('button',{class:'btn small alt',onclick:next}, tr('Next','Következő')+' →'), f); };
      const sc = h('div',{class:'v53-score'}); lv.onchange = next; root.append(h('div',{class:'pl-filters'}, lv), area, sc); next(); return;
    }
    if (g==='this-or-that') {
      const T = d.games.this_or_that; let level = 0;
      root.append(h('h1',{}, tr('This or That?','Ez vagy az?')), h('p',{class:'meta'}, tr('Level 1: choose. Level 2: explain. Level 3: compare. Level 4: defend your opinion. Play in pairs or with your teacher.','1. szint: válassz. 2.: indokold. 3.: hasonlítsd össze. 4.: védd meg a véleményed. Párban vagy tanárral játsszátok.')));
      const lvRow = h('div',{class:'tabs'}); const card = h('div',{class:'section v53-tot'});
      const draw = () => { [...lvRow.children].forEach((b,i)=>b.classList.toggle('on',i===level)); const L = T.levels[level]; const p = pick(T.pairs); card.innerHTML='';
        card.append(h('div',{class:'v53-vs'}, h('button',{class:'v53-tile',onclick:()=>say(p[0])}, p[0]), h('b',{},' or '), h('button',{class:'v53-tile',onclick:()=>say(p[1])}, p[1])), h('p',{}, h('b',{}, tr('Sentence frame: ','Mondatminta: ')), L.frame), hu(L.frame_hu));
        if (level>=2) { const w = h('div',{class:'widget'}); card.append(w); AP.mount('speak-timer', w, {}); }
        card.append(h('button',{class:'btn',onclick:draw}, tr('New pair','Új pár')+' →')); };
      T.levels.forEach((L,i)=>lvRow.append(h('button',{onclick:()=>{level=i;draw();}}, (i+1)+'. '+tr(L.name,L.name_hu))));
      root.append(lvRow, card); draw(); return;
    }
    if (g==='would-you-rather') {
      root.append(h('h1',{}, tr('Would You Rather?','Mit választanál?')), hu('Válassz, majd mondd el angolul, miért: „I would rather ... because ...”.'));
      const card = h('div',{class:'section'}); const draw = () => { const q = pick(d.games.would_you_rather); card.innerHTML=''; card.append(h('h2',{}, AP.playBtn(null,q,'Would you rather'), ' ', q), h('p',{}, h('b',{}, tr('Answer frame: ','Válaszminta: ')), 'I would rather ... because ... . The other option is ... but ...'), h('button',{class:'btn',onclick:draw}, tr('Next question','Következő kérdés')+' →')); };
      root.append(card); draw(); return;
    }
    root.append(h('p',{}, 'Game not found'));
  };

  /* Library page: link to the new hub */
  const prevLib = AP.libraryExtra;
  AP.libraryExtra = function(root){ if (prevLib) prevLib(root); const box = root.querySelector('#expansion-library'); if (box) box.insertBefore(h('p',{}, h('a',{class:'btn warm',href:'#/hub'}, '🧭 '+tr('Learning Library: Language Lab, Sound Lab, vocabulary, Daily Five, games','Tanulási könyvtár: Nyelvi labor, Hanglabor, szókincs, Napi ötös, játékok'))), box.children[1]||null); };
})();
