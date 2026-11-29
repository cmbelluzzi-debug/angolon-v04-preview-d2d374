/* Angolon Plus textbook — router and page renderers. Data: window.AP_DATA (data/bundle.js). */
(function(){
  const {h} = AP; const D = () => AP_DATA; const app = () => document.getElementById('app');
  const HU = () => AP.lang()==='hu' && window.AP_HU;
  const huLine = (txt, cls) => (txt && HU()) ? h('p',{class:'hu-help '+(cls||'')}, h('span',{class:'hu-flag'},'HU'), ' ', txt) : null;
  AP.huLine = huLine;
  const lessonById = id => D().lessons[id];
  const PAGES_EXTRA = ['words','quiz','show'];

  function setNav(hash){ document.querySelectorAll('.subnav a, .topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/'+(hash.split('/')[1]||''))); }

  function lessonCard(m){
    const done = (AP.state.get('progress',{})[m.id]||{}).done;
    return h('div',{class:'card link lcard',onclick:()=>location.hash='#/lesson/'+m.id},
      h('img',{src:'assets/illustrations/'+m.hero,alt:'',loading:'lazy',width:960,height:720}),
      h('div',{class:'meta'}, m.id+' · '+m.minutes+' min · '+m.cefr+(done?' · ✅':'')),
      h('h3',{}, m.title), m.draft? h('div',{class:'draft-tag'}, AP.t('draft.tag','New · Draft lesson · demo unfinished')):null, h('div',{class:'meta'}, m.subtitle), h('div',{}, AP.tags(m.pathways)));
  }
  function home(){
    const c = D().curriculum; const root = app(); root.innerHTML='';
    root.append(h('section',{class:'hero'},
      h('div',{}, h('div',{class:'meta',style:'color:#dfe7ff'}, AP.t('home.kicker','Interactive textbook · '+c.lessons.length+' complete lessons')),
        h('h1',{}, AP.t('home.title','Learn English by making real things')),
        h('p',{}, AP.t('home.lead','Bicycles, 3D printing, stories, AI, business and science — every lesson is narrated, interactive and connected to Angolon Words.')),
        h('div',{class:'row'}, h('a',{class:'btn warm',href:'#/lesson/AP-A-01'}, '▶ '+AP.t('home.start','Start here')), h('a',{class:'btn alt',href:'#/lesson/AP-X-01'}, '🎄 '+AP.t('home.xmas','Christmas Workshop')), AP.playBtn('audio/ui/welcome.mp3','Welcome to Angolon Plus. Choose a pathway or a lesson to begin.','Welcome'))),
      h('img',{src:'assets/illustrations/hero_home.svg',alt:''})));
    root.append(h('h2',{}, AP.t('home.pathways','Learning pathways')));
    root.append(h('div',{class:'grid'}, c.pathways.map(p => h('div',{class:'card link',style:'border-top:6px solid '+p.color,onclick:()=>location.hash='#/pathway/'+p.id},
      h('div',{style:'font-size:2rem'},p.icon), h('h3',{}, p.id+' — '+AP.t(p.key,p.title)), h('div',{class:'meta'},AP.t(p.key+'.d',p.desc)),
      h('div',{class:'meta'}, c.lessons.filter(l=>l.pathways.includes(p.id)).length+' '+AP.t('ui.lessons','lessons'))))));
    root.append(h('h2',{}, AP.t('home.lessons','All lessons')));
    root.append(h('div',{class:'grid'}, c.lessons.map(lessonCard)));
  }
  function pathway(id){
    const p = AP.pathway(id); const root = app(); root.innerHTML='';
    root.append(h('p',{}, h('a',{href:'#/'},'← '+AP.t('nav.home','Home'))));
    root.append(h('h1',{style:'color:'+p.color}, p.icon+' '+AP.t(p.key,p.title)), h('p',{class:'meta'}, AP.t(p.key+'.d',p.desc)));
    root.append(h('div',{class:'grid'}, D().curriculum.lessons.filter(l=>l.pathways.includes(id)).map(lessonCard)));
  }
  function sectionView(L, s){
    const box = h('div',{class:'section'});
    box.append(h('h2',{}, AP.playBtn(s.audio, s.narration, L.title+' — '+s.title), s.title));
    if (s.safety) box.append(h('div',{class:'safety'}, h('b',{},'⚠ '+AP.t('ui.safety','Safety')+': '), s.safety));
    if (s.body && !s.levels) { const bd = h('div',{class:'body'}, s.body); box.append(bd); AP.v54Expand && AP.v54Expand(bd); }
    if (s.levels) { const w = h('div',{class:'widget'}); box.append(w); AP.mount('v54-levels', w, {levels:s.levels}); }
    if (HU()) { const LH = (AP_HU.lessons[L.id]||{}); const g = AP_HU.gen; const hs = (LH.s||{})[s.id] || (s.type==='interactive' ? (AP_HU.comp[s.component] || g.interactive) : g[s.type]) || g.text;
      if (s.safety) box.append(huLine(g.safety)); box.append(huLine(hs)); }
    if (s.type==='steps') { const ol = h('ol',{class:'steps'}); s.steps.forEach(st => { const li = h('li',{}, st); li.onclick=()=>li.classList.toggle('done'); ol.append(li); }); box.append(ol, h('p',{class:'note'}, AP.t('steps.tap','Tap a step when it is done.'))); }
    if (s.type==='speak') { box.append(h('ul',{class:'prompts'}, s.prompts.map(p=>h('li',{},'🗣 '+p)))); const w=h('div',{class:'widget'}); AP.mount('speak-timer', w, {}); box.append(w); }
    if (s.type==='interactive') { const w = h('div',{class:'widget'}); box.append(w); AP.mount(s.component, w, s.props||{}, {lesson:L}); }
    if (s.type==='make') { const w = h('div',{class:'widget'}); box.append(w); AP.mount('make-card', w, {model:s.model}, {lesson:L}); }
    return box;
  }
  function wordsPage(L){
    const box = h('div',{class:'section'}); box.append(h('h2',{}, '📚 '+AP.t('lesson.words','Angolon Words for this lesson')), HU()?huLine(AP_HU.gen.words):null);
    box.append(h('p',{class:'note'}, AP.t('lesson.wordsnote','Tap ▶ to hear each word. Import into Angolon Words with the button below (English = Hungarian format).')));
    box.append(h('div',{class:'vocab'}, L.vocab.map(v => h('div',{class:'vcard'}, AP.playBtn(v.audio, v.en, v.en), h('div',{}, h('b',{},v.en),' = ',h('span',{class:'hu'},v.hu), h('div',{class:'meta'},v.definition), v.example? h('div',{}, h('i',{},v.example),' ', h('button',{class:'btn small alt',onclick:()=>AP.audio.play(v.example_audio, v.example, v.example)},'▶ '+AP.t('ui.example','example'))):null)))));
    box.append(h('p',{}, h('a',{class:'btn',href:'../../words/app/index.html#import='+encodeURIComponent(L.vocab.map(v=>v.en+' = '+v.hu).join('\n'))+'&name='+encodeURIComponent(L.id+' '+L.title)}, '🔤 '+AP.t('words.openin','Add these words to Angolon Words')),' ', h('button',{class:'btn alt',onclick:()=>download(L.id+'_angolon_words.txt', L.vocab.map(v=>v.en+' = '+v.hu).join('\n'))}, '⬇ '+AP.t('words.export','Export for Angolon Words (English = Hungarian)'))));
    const w = h('div',{class:'widget'}); box.append(w); AP.mount('vocab-practice', w, {vocab:L.vocab, title:L.title});
    return box;
  }
  function quizPage(L){ const box = h('div',{class:'section'}); box.append(h('h2',{}, '✅ '+AP.t('lesson.quiz','Check your understanding')), HU()?huLine(AP_HU.gen.quiz):null); const w=h('div',{}); box.append(w); AP.mount('quiz', w, {questions:L.quiz, lesson:L.id}); return box; }
  /* V5.5 three-tier recognition (Chris t238u): (1) self-reported completion = checkmark, NO badge; (2) practice badge = automatic quiz score >= 80%;
     (3) teacher-verified badge = only Chris can grant it; the site never shows it as earned (no backend, nothing secure can be done client-side). */
  function recognition(L){
    const T = (k,d) => AP.t(k,d); const cfg = window.ANGOLON_CONFIG||{}; const mail = (cfg.contact||{}).email, fb = (cfg.external||{}).facebook;
    const wrap = h('div',{class:'v55-rec'}); const prog = () => (AP.state.get('progress',{})[L.id]||{});
    wrap.append(h('h3',{}, '🏅 '+T('rec.title','Recognition: three different things')));
    // tier 1
    const t1 = h('div',{class:'v55-tier'}); const st1 = h('p',{class:'meta'});
    const draw1 = () => { const d = prog().done; st1.textContent = d ? '✔ '+T('rec.done.on','Marked as finished on this device')+' ('+prog().date+')' : T('rec.done.off','Not marked yet.'); };
    t1.append(h('h4',{}, '✔ '+T('rec.t1','1. Lesson finished (self-reported)')), h('p',{}, T('rec.t1.text','You tell the site you finished. This gives a checkmark only. It does not give a badge.')),
      h('button',{class:'btn alt',type:'button',onclick:()=>{ const p=AP.state.get('progress',{}); p[L.id]=Object.assign(p[L.id]||{}, {done:true, date:new Date().toISOString().slice(0,10)}); AP.state.set('progress',p); AP.emit&&AP.emit('lesson:complete',{lesson:L.id,self_reported:true}); draw1(); }}, '✓ '+T('lesson.markdone','Mark lesson complete')+' ('+T('rec.selfrep','self-reported')+')'), st1);
    draw1();
    // tier 2
    const t2 = h('div',{class:'v55-tier'}); const pr = prog().practice; const q = prog().best;
    t2.append(h('h4',{}, '🥉 '+T('rec.t2','2. Practice badge (automatic score)')), h('p',{}, T('rec.t2.text','Earned automatically when you score 80% or more in the lesson quiz. Your score stays on this device.')),
      h('p',{class:'v55-practice'+(pr?' on':'')}, pr ? '🏅 '+T('rec.practice.have','Practice badge earned')+' ('+(q?q.right+'/'+q.total:'')+', '+pr+')' : (q ? T('rec.practice.best','Best score so far')+': '+q.right+'/'+q.total+'. '+T('rec.practice.need','Practice badge: score 80% or more in this quiz.') : T('rec.practice.none','Do the quiz on the "Check" page to try for it.'))));
    // tier 3
    const t3 = h('div',{class:'v55-tier v55-verified'});
    const badges = (L.badges||[]).map(id => D().curriculum.badges.find(x=>x.id===id)).filter(Boolean);
    const sentKey = 'sent_'+L.id; const sent = () => (AP.state.get('submitted',{})[L.id]);
    t3.append(h('h4',{}, '🎓 '+T('rec.t3','3. Teacher-verified badge')), h('p',{}, T('rec.t3.text','Practical achievements are checked by Chris. Submit your work or show your skill, and Chris decides. The site cannot award this badge by itself.')));
    badges.forEach(b => { const sub = h('p',{class:'meta v55-status'}); const upd = () => { sub.textContent = sent() ? '⏳ '+T('rec.await','Awaiting teacher approval')+' ('+sent()+')' : '🔒 '+T('rec.notver','Not verified yet'); }; upd();
      const subj = encodeURIComponent('AngolOn badge: '+b.title+' ('+L.id+')'); const body = encodeURIComponent(T('rec.mail.body','Hello Chris, here is my work for the badge. First name only, please: ')+'\n\n');
      const actions = h('div',{class:'row v55-actions'});
      if (mail) actions.append(h('a',{class:'btn small',href:'mailto:'+mail+'?subject='+subj+'&body='+body, onclick:()=>{ const s=AP.state.get('submitted',{}); s[L.id]=new Date().toISOString().slice(0,10); AP.state.set('submitted',s); upd(); }}, '✉ '+T('rec.submit.mail','Submit your work to Chris (email)')));
      if (fb) actions.append(h('a',{class:'btn small alt',href:fb,target:'_blank',rel:'noopener', onclick:()=>{ const s=AP.state.get('submitted',{}); s[L.id]=new Date().toISOString().slice(0,10); AP.state.set('submitted',s); upd(); }}, T('rec.submit.fb','Message Chris on Facebook')));
      t3.append(h('div',{class:'badge locked'}, h('img',{src:b.svg,alt:b.title}), h('div',{}, h('b',{},b.title)), h('div',{class:'meta'}, b.requirement), sub, actions)); });
    t3.append(h('p',{class:'meta'}, T('rec.t3.note','Only for practical badges. Ordinary practice and self-study never need an email.')));
    wrap.append(t1, t2, t3); return wrap;
  }
  function showPage(L){
    const box = h('div',{class:'section'}); box.append(h('h2',{}, '🏆 '+AP.t('lesson.show','Show what you can do')), HU()?huLine(AP_HU.gen.show):null);
    box.append(h('div',{class:'objective'}, h('b',{},AP.t('show.competence','Competence')+': '), L.competence));
    box.append(h('h3',{}, '🗣 '+AP.t('show.speaking','Speaking')), h('ul',{}, L.speaking.map(x=>h('li',{},x))));
    box.append(h('h3',{}, '✏️ '+AP.t('show.practice','Practice')), h('ul',{}, L.exercises.map(x=>h('li',{},x))));
    box.append(h('h3',{}, '🚀 '+AP.t('show.challenge','Challenge')), h('p',{}, L.challenge));
    box.append(recognition(L));
    box.append(h('h3',{}, '➡️ '+AP.t('show.next','Next')), h('ul',{}, L.followup.map(x=>h('li',{},x))));
    return box;
  }
  function teacherView(L){
    const box = h('div',{class:'section'});
    if (HU()) box.append(huLine(AP_HU.gen.teacher));
    box.append(h('h2',{}, '👩‍🏫 '+AP.t('teacher.guide','Teacher guide')), h('ul',{}, L.teacher.map(x=>h('li',{},x))));
    box.append(h('h3',{},AP.t('teacher.student','Student instructions')), h('ol',{}, L.student.map(x=>h('li',{},x))));
    box.append(h('h3',{},AP.t('teacher.prior','Prior knowledge')), h('ul',{}, L.prior.map(x=>h('li',{},x))));
    box.append(h('h3',{},AP.t('teacher.answers','Answer key')), h('ol',{}, L.quiz.map(q=>h('li',{}, q.q+' → ', h('b',{}, q.options[q.answer]), q.explain? ' ('+q.explain+')':''))));
    box.append(h('h3',{},AP.t('teacher.connections','Connections to existing Angolon resources')), h('ul',{}, L.connections.map(x=>h('li',{},x))));
    box.append(h('h3',{},'NAT 2020'), h('ul',{}, L.nat.map(x=>h('li',{},x))), h('p',{class:'note'},AP.t('teacher.nat','Subject-area match only; specific NAT 2020 outcome codes are not yet verified.')));
    if (L.safety) box.append(h('div',{class:'safety'}, h('b',{},'⚠ '), L.safety));
    if (L.sources && L.sources.length) box.append(h('h3',{},'Sources'), h('ul',{}, L.sources.map(x=>h('li',{}, h('a',{href:x,target:'_blank',rel:'noopener'},x)))));
    return box;
  }
  function lesson(id, n){
    AP.emit && AP.emit('lesson:open',{lesson:id,page:+n||0});
    const L = lessonById(id); const root = app(); root.innerHTML='';
    if (!L) { root.append(h('p',{},AP.t('lesson.notfound','Lesson not found')+': '+id)); return; }
    const pages = L.sections.map(s=>({label:s.title, render:()=>sectionView(L,s)})).concat([{label:AP.t('tab.words','Words'),render:()=>wordsPage(L)},{label:AP.t('tab.quiz','Quiz'),render:()=>quizPage(L)},{label:AP.t('tab.show','Show it'),render:()=>showPage(L)}]);
    let i = Math.max(0, Math.min(pages.length-1, parseInt(n||'0',10)||0));
    const mode = AP.state.get('mode','student');
    root.append(h('p',{}, h('a',{href:'#/'},'← '+AP.t('nav.home','Home'))));
    root.append(h('div',{class:'lesson-head'}, h('div',{}, h('div',{class:'meta'}, L.id+' · '+L.age+' · '+L.cefr+' · '+L.minutes+' min'), h('h1',{style:'margin:.1em 0'}, L.title), L.draft? h('div',{class:'draft-tag'}, AP.t('draft.lesson','Draft lesson (Expansion Pack) · teacher review pending · no narration audio yet')):null, h('div',{class:'meta'},L.subtitle), HU() && (AP_HU.lessons[L.id]||{}).t ? huLine(AP_HU.lessons[L.id].t+' · '+AP_HU.lessons[L.id].st) : null, h('div',{}, AP.tags(L.pathways)),
      h('div',{class:'objective',style:'margin-top:10px'}, AP.playBtn(L.audio.intro, L.title+'. '+L.objective, L.title), ' ', h('b',{},AP.t('lesson.goal','Goal')+': '), L.objective, HU() && (AP_HU.lessons[L.id]||{}).o ? huLine(AP_HU.lessons[L.id].o) : null)), h('img',{src:'assets/illustrations/'+L.hero,alt:'',width:960,height:720})));
    const tabs = h('div',{class:'tabs'}, h('button',{class: mode==='student'?'on':'', onclick:()=>{AP.state.set('mode','student'); lesson(id,i);}}, '🎒 '+AP.t('tab.lesson','Lesson')), h('button',{class: mode==='teacher'?'on':'', onclick:()=>{AP.state.set('mode','teacher'); lesson(id,i);}}, '👩‍🏫 '+AP.t('tab.teacher','Teacher')), h('button',{onclick:()=>printView(L)}, '🖨 '+AP.t('tab.print','Print / PDF')));
    root.append(tabs);
    if (mode==='teacher') { root.append(teacherView(L)); return; }
    const step = h('div',{class:'stepper'}, pages.map((p,k)=>h('button',{class:k===i?'on':(k<i?'done':''), onclick:()=>location.hash='#/lesson/'+id+'/'+k}, (k+1)+'. '+p.label)));
    root.append(step, pages[i].render());
    root.append(h('div',{class:'navrow'}, i>0? h('a',{class:'btn alt',href:'#/lesson/'+id+'/'+(i-1)},'← '+AP.t('nav.prev','Back')):h('span'), i<pages.length-1? h('a',{class:'btn',href:'#/lesson/'+id+'/'+(i+1)}, AP.t('nav.next','Next')+' →'):h('span')));
    if (AP.state.get('autoplay',false) && pages[i] && L.sections[i]) setTimeout(()=>AP.audio.play(L.sections[i].audio, L.sections[i].narration, L.sections[i].title), 300);
  }
  function printView(L){
    const w = window.open('', '_blank'); if (!w) { alert('Allow pop-ups to print.'); return; }
    const sec = L.sections.map(s => `<h2>${AP.esc(s.title)}</h2>${s.safety?`<p style="border:2px solid #d33;padding:6px"><b>Safety:</b> ${AP.esc(s.safety)}</p>`:''}<p>${AP.esc(s.body||'')}</p>${s.steps?'<ol>'+s.steps.map(x=>`<li>${AP.esc(x)}</li>`).join('')+'</ol>':''}${s.prompts?'<ul>'+s.prompts.map(x=>`<li>${AP.esc(x)}</li>`).join('')+'</ul>':''}`).join('');
    w.document.write(`<html><head><title>${AP.esc(L.id)} ${AP.esc(L.title)}</title><style>body{font-family:sans-serif;max-width:800px;margin:auto;padding:20px}td,th{border:1px solid #ccc;padding:4px}table{border-collapse:collapse}</style></head><body><p>${AP.esc(L.id)} · ${AP.esc(L.age)} · ${AP.esc(L.cefr)}</p><h1>${AP.esc(L.title)}</h1><p><b>Goal:</b> ${AP.esc(L.objective)}</p>${sec}<h2>Words</h2><table>${L.vocab.map(v=>`<tr><td><b>${AP.esc(v.en)}</b></td><td>${AP.esc(v.hu)}</td><td>${AP.esc(v.example)}</td></tr>`).join('')}</table><h2>Quiz</h2><ol>${L.quiz.map(q=>`<li>${AP.esc(q.q)}<br>${q.options.map(o=>'☐ '+AP.esc(o)).join('&nbsp;&nbsp; ')}</li>`).join('')}</ol><h2>Challenge</h2><p>${AP.esc(L.challenge)}</p></body></html>`);
    w.document.close(); setTimeout(()=>w.print(), 400);
  }
  function words(){
    const root = app(); root.innerHTML=''; root.append(h('h1',{}, '📚 '+AP.t('words.all','Angolon Words — all lesson vocabulary')));
    const sel = h('select',{}, h('option',{value:''},AP.t('home.lessons','All lessons')), D().curriculum.lessons.map(l=>h('option',{value:l.id}, l.id+' '+l.title)));
    const out = h('div',{});
    const render = () => { out.innerHTML=''; const ls = sel.value? [lessonById(sel.value)] : Object.values(D().lessons); const vocab = ls.flatMap(l=>l.vocab);
      out.append(h('div',{class:'row'}, h('button',{class:'btn',onclick:()=>download((sel.value||'all')+'_angolon_words.txt', vocab.map(v=>v.en+' = '+v.hu).join('\n'))}, '⬇ '+AP.t('words.export','Export for Angolon Words (English = Hungarian)'))));
      const w = h('div',{class:'widget'}); out.append(w); AP.mount('vocab-practice', w, {vocab, title:'Practice'});
      out.append(h('table',{}, h('tr',{}, h('th',{},''),h('th',{},'English'),h('th',{},'Magyar'),h('th',{},'Example')), vocab.map(v=>h('tr',{}, h('td',{},AP.playBtn(v.audio,v.en,v.en)), h('td',{},h('b',{},v.en)), h('td',{},v.hu), h('td',{},v.example))))); };
    sel.onchange = render; root.append(sel, out); render();
  }
  function download(name, text){ const a = h('a',{href:URL.createObjectURL(new Blob([text],{type:'text/plain'})),download:name}); document.body.append(a); a.click(); a.remove(); }
  AP.download = download;
  function library(){
    const root = app(); root.innerHTML=''; root.append(h('h1',{},'🎧 '+AP.t('library.title','Library — audio, models and badges')));
    const w = h('div',{}); root.append(w); AP.mount('library', w, {}); if (AP.libraryExtra) AP.libraryExtra(root);
  }
  function portal(){ const root = app(); root.innerHTML=''; const w = h('div',{}); root.append(w); AP.mount('portal-demo', w, {}); }
  function route(){
    const hash = location.hash || '#/'; setNav(hash); AP.audio && AP.audio.stop();
    const [, page, a, b] = hash.split('/');
    if (page==='lesson') lesson(a, b); else if (page==='pathway') pathway(a); else if (page==='words') words(); else if (page==='portal') portal(); else if (page==='library'||page==='downloads') library(); else if (AP.routes && AP.routes[page]) AP.routes[page](a,b); else home();
    window.scrollTo(0,0);
  }
  document.addEventListener('DOMContentLoaded', () => {
    AP.applyI18n();
    const bl = document.getElementById('btn-lang'); if (bl) bl.onclick = () => { AP.setLang(AP.lang()==='en'?'hu':'en'); route(); };
    window.addEventListener('angolon:lang', e => { AP.setLang(e.detail.lang); route(); }); /* unified site language switch */
    document.getElementById('btn-size').onclick = () => document.body.classList.toggle('big');
    window.addEventListener('hashchange', route); route();
  });
})();
