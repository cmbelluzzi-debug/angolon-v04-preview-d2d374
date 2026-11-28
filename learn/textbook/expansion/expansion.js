/* V5.2 Expansion Pack integration: spec-demo placeholder, Practice Library, Library additions, TITAN knowledge page.
   Data: expansion/practice-library.js, resources.js, titan-knowledge.js. Loaded after components, before app.js. */
(function(){
  const {h} = AP; const isHU = () => AP.lang()==='hu';
  const app = () => document.getElementById('app');
  AP.routes = AP.routes || {};

  /* Interactive demos for the 14 new lessons are NOT built yet: show an honest label + classroom fallback. */
  AP.register('spec-demo', (el, props) => {
    el.append(h('div',{class:'demo-unfinished'},
      h('span',{class:'draft-tag'}, isHU() ? 'Demó – még nincs kész' : 'Demo, unfinished'),
      h('p',{}, h('b',{}, isHU() ? 'Osztálytermi változat: ' : 'Classroom version: '), props.fallback || 'Run this activity on paper or a whiteboard.'),
      props.spec ? h('details',{}, h('summary',{}, isHU() ? 'Tervezett interaktív demó (fejlesztőknek)' : 'Planned interactive demo (for developers)'), h('p',{class:'meta'}, props.spec)) : null));
  });

  /* Practice Library: 150 activities with level / type / interest filters */
  AP.routes.practice = function(){
    const P = window.AP_PRACTICE || {items:[]}; const root = app(); root.innerHTML='';
    root.append(h('p',{}, h('a',{href:'#/games'},'← '+AP.t('nav.games','Games & Activities'))));
    root.append(h('h1',{}, '🧩 '+AP.t('practice.title','Practice Library')));
    root.append(h('p',{class:'meta'}, isHU() ? 'AngolOn Plus napi gyakorlótár: 5–15 perces feladatok A1–C1+ szinten. Az utasítás angolul van, a magyar sor csak segít.' : 'AngolOn Plus daily practice: 5–15 minute activities from A1 to C1+. Habit over Duty: same time, every day.'));
    root.append(h('span',{class:'draft-tag'}, isHU() ? 'Vázlat: gépi előkészítés, tanári ellenőrzésre vár' : 'Draft: machine-drafted, teacher review pending'));
    const uniq = k => [...new Set(P.items.map(i=>i[k]))];
    const mk = (k, label) => h('select',{'aria-label':label,'data-k':k}, h('option',{value:''}, label), uniq(k).map(v=>h('option',{value:v},v)));
    const sL = mk('level', isHU()?'Minden szint':'All levels'), sT = mk('type', isHU()?'Minden típus':'All types'), sI = mk('interest', isHU()?'Minden érdeklődés':'All interests');
    const count = h('p',{class:'meta',id:'pl-count'}); const grid = h('div',{class:'pl-grid',id:'pl-grid'});
    const render = () => { grid.innerHTML=''; const f = P.items.filter(i => (!sL.value||i.level===sL.value) && (!sT.value||i.type===sT.value) && (!sI.value||i.interest===sI.value));
      count.textContent = f.length + ' / ' + P.items.length + (isHU()?' feladat':' activities');
      f.forEach(i => grid.append(h('div',{class:'pl-item','data-id':i.id},
        h('div',{class:'meta'}, i.id+' · '+i.level+' · '+i.type+' · '+i.interest+' · '+i.minutes+' min'),
        h('h3',{}, i.title), h('p',{}, i.instruction_en),
        isHU() && i.instruction_hu ? AP.huLine(i.instruction_hu) : null,
        i.answer_key && i.answer_key.words ? h('details',{}, h('summary',{}, isHU()?'Megoldás / szavak':'Answer key / words'), h('p',{}, i.answer_key.words.map(w=>w.en+' = '+w.hu).join(' · '))) : null))); };
    [sL,sT,sI].forEach(s=>s.onchange=render);
    root.append(h('div',{class:'pl-filters'}, sL, sT, sI), count, grid); render();
  };

  /* TITAN knowledge (expanded, bilingual, scripted — not a live AI) */
  AP.routes['titan-knowledge'] = function(){
    const K = window.TITAN_KNOWLEDGE || {}; const L = isHU() ? 'hu' : 'en'; const root = app(); root.innerHTML='';
    root.append(h('p',{}, h('a',{href:'#/downloads'},'← '+AP.t('nav.library','Downloads'))));
    root.append(h('h1',{}, '🤖 '+AP.t('titan.knowledge','TITAN knowledge')));
    if (K.rules) root.append(h('p',{class:'note'}, K.rules[L]));
    if (K.about) root.append(h('div',{class:'tk-section'}, K.about[L]));
    if (K.methodology) root.append(h('h2',{}, K.methodology.name||'Method'), h('div',{class:'tk-section'}, K.methodology[L]));
    if (K.hungarian_support) root.append(h('div',{class:'tk-section'}, K.hungarian_support[L]));
    root.append(h('h2',{}, isHU()?'Az oldal részei':'Website sections'));
    (K.sections||[]).forEach(s => root.append(h('div',{class:'tk-section'}, h('b',{}, s['name_'+L]||s.name_en), ': ', s[L])));
    root.append(h('h2',{}, isHU()?'Szintajánlások':'Level recommendations'));
    Object.entries(K.level_recommendations||{}).forEach(([k,v]) => root.append(h('div',{class:'tk-section'}, h('b',{},k), ': ', v[L]||'', v.suggested_lessons? ' → '+v.suggested_lessons.join(', '):'')));
    root.append(h('h2',{}, (isHU()?'Leckék':'Lessons')+' ('+(K.lessons||[]).length+')'));
    (K.lessons||[]).forEach(l => root.append(h('div',{class:'tk-section'}, h('a',{href:'#/lesson/'+l.id}, l.id+' — '+(isHU()&&l.title_hu? l.title_hu : l.title_en)), l.status? h('div',{class:'draft-tag'}, 'Draft'):null, h('div',{class:'meta'}, isHU()? (l.goal_hu||'') : (l.goal_en||l.subtitle_en||'')))));
    if (K.unconfirmed) root.append(h('p',{class:'note'}, (isHU()?'Nincs megerősítve: ':'Not confirmed: ')+K.unconfirmed.join(', ')));
  };

  /* Library additions: printables, 8 new 3D models (untested), links to Practice + TITAN knowledge */
  AP.libraryExtra = function(root){
    const R = window.AP_EXPANSION_RES; if (!R) return;
    const box = h('div',{class:'section',id:'expansion-library'});
    box.append(h('h2',{}, '📦 '+(isHU()?'Bővítőcsomag (V5.2)':'Expansion Pack (V5.2)')));
    box.append(h('p',{}, h('a',{class:'btn',href:'#/practice'}, '🧩 '+AP.t('practice.title','Practice Library')+' (150)'), ' ', h('a',{class:'btn alt',href:'#/titan-knowledge'}, '🤖 '+AP.t('titan.knowledge','TITAN knowledge'))));
    box.append(h('h3',{}, '🖨 '+(isHU()?'Nyomtatható anyagok':'Printable resources')));
    box.append(h('p',{}, h('a',{class:'btn small',href:R.pdf,target:'_blank',rel:'noopener'}, '⬇ PDF — '+(isHU()?'nyomtatható vizuális anyagok (15 oldal)':'printable visual assets (15 pages)'))));
    box.append(h('div',{class:'exp-svg-grid'}, R.svg.map(s => h('a',{href:s,target:'_blank',rel:'noopener'}, h('img',{src:s,alt:'',loading:'lazy'}), s.split('/').pop().replace(/^C_|\.svg$/g,'').replace(/_/g,' ')))));
    box.append(h('h3',{}, '🧱 '+(isHU()?'8 új 3D modell':'8 new 3D models')));
    box.append(h('p',{}, h('span',{class:'untested-tag'}, isHU()?'Nem tesztelt modellek, nincs próbanyomtatás':'Untested models, not print-verified'), ' ', h('span',{class:'meta'}, isHU()?'Az STL fájlok durva, automatikus exportok. Nyomtatás előtt ellenőrizd a szeletelőben.':'STL files are rough automatic exports. Check them in your slicer before printing.')));
    box.append(h('table',{class:'exp-models'}, R.models.map(m => h('tr',{}, h('td',{}, h('b',{}, m.id.replace(/^C_/,'').replace(/_/g,' ')), h('br'), h('span',{class:'untested-tag'}, 'Untested model, not print-verified')), h('td',{}, h('a',{class:'btn small alt',href:m.scad,download:''}, '⬇ .scad'), ' ', h('a',{class:'btn small alt',href:m.stl,download:''}, '⬇ .stl'))))));
    root.insertBefore(box, root.children[1] || null); /* shown right under the Library title so it is easy to find on phones */
  };
})();
