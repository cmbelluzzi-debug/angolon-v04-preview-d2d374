/* Basic learning components: pathway-picker, level-check, quiz, vocab-practice, speak-timer, sequence-sorter */
(function(){
const {h} = AP;
AP.register('pathway-picker', (el) => {
  const info = h('div',{class:'note'},'Tap a pathway.');
  el.append(h('div',{class:'row'}, AP_DATA.curriculum.pathways.map(p => h('button',{class:'btn',style:'background:'+p.color,onclick:()=>{
    const ls = AP_DATA.curriculum.lessons.filter(l=>l.pathways.includes(p.id)); info.innerHTML='';
    info.append(h('b',{},p.icon+' '+p.title+': '), p.desc, h('ul',{}, ls.map(l=>h('li',{}, h('a',{href:'#/lesson/'+l.id}, l.id+' '+l.title)))));
    AP.state.set('pathway', p.id); }}, p.icon+' '+p.id))), info);
});
// Quick level check — 8 graded items A1→B2. A guide only; the official level is the existing Angolon level test.
const LEVEL = [
 {lvl:'A1',q:'I ___ a student.',o:['am','is','are'],a:0},
 {lvl:'A1',q:'Choose the opposite of "big".',o:['small','tall','long'],a:0},
 {lvl:'A2',q:'Yesterday we ___ to the museum.',o:['go','went','gone'],a:1},
 {lvl:'A2',q:'This bike is ___ than mine.',o:['fast','faster','fastest'],a:1},
 {lvl:'B1',q:'If it rains, we ___ inside.',o:['will stay','stayed','would stayed'],a:0},
 {lvl:'B1',q:'I have lived here ___ 2019.',o:['for','since','from'],a:1},
 {lvl:'B2',q:'The filament ___ in the nozzle.',o:['is melted','melts it','is melting by'],a:0},
 {lvl:'B2',q:'Had I known, I ___ earlier.',o:['would have come','will come','came'],a:0}];
AP.register('level-check', (el) => {
  let i=0, score={A1:0,A2:0,B1:0,B2:0}; const box=h('div',{});
  const show=()=>{ box.innerHTML=''; if(i>=LEVEL.length){ const lv = score.B2>=1&&score.B1===2?'B2':score.B1>=1&&score.A2===2?'B1':score.A2>=1&&score.A1===2?'A2':'A1';
      box.append(h('h3',{},'Suggested starting level: '+lv), h('p',{class:'note'},'This is a quick guide only. Your teacher uses the full Angolon level assessment for your official level.'), h('button',{class:'btn alt',onclick:()=>{i=0;score={A1:0,A2:0,B1:0,B2:0};show();}},'Try again')); AP.state.set('level_guess',lv); return; }
    const it=LEVEL[i]; box.append(h('div',{class:'meta'},'Question '+(i+1)+' of '+LEVEL.length), h('h3',{},it.q));
    it.o.forEach((o,k)=>box.append(h('button',{class:'opt drag',onclick:()=>{ if(k===it.a) score[it.lvl]++; i++; show(); }}, o))); };
  el.append(box); show();
});
AP.register('quiz', (el, {questions, lesson}) => {
  // Pass 2: complete quiz with feedback after every answer, a final result and "Try again". Questions stay in English;
  // feedback labels follow the site language (EN/HU).
  const T = (k, en) => AP.t(k, en);
  function run(){
    el.innerHTML = '';
    let right=0, answered=0; const box=h('div',{class:'quiz'}); const sc=h('p',{class:'meta quiz-score'}); const end=h('div',{class:'quiz-end'});
    sc.textContent = T('quiz.progress','Answered')+': 0 / '+questions.length;
    questions.forEach((q,qi)=>{ const fb=h('div',{class:'note',role:'status','aria-live':'polite'}); const card=h('div',{class:'card',style:'margin:10px 0'}, h('b',{},(qi+1)+'. '+q.q));
      const row=h('div',{class:'quiz-opts'});
      q.options.forEach((o,k)=>{ const b=h('button',{class:'opt',type:'button'},o); b.onclick=()=>{ if(card.dataset.done) return; card.dataset.done=1; answered++;
        row.querySelectorAll('.opt').forEach(x=>x.disabled=true);
        if(k===q.answer){ b.classList.add('ok'); right++; fb.innerHTML='<span class="good">✓ '+AP.esc(T('quiz.correct','Correct!'))+'</span> '+AP.esc(q.explain||''); AP.audio.play('audio/ui/correct.mp3','Correct! Well done.','Correct'); }
        else { b.classList.add('no'); row.querySelectorAll('.opt')[q.answer].classList.add('ok'); fb.innerHTML='<span class="badc">✗ '+AP.esc(T('quiz.notquite','Not quite.'))+'</span> '+AP.esc(T('quiz.answeris','The answer is'))+' <b>'+AP.esc(q.options[q.answer])+'</b>. '+AP.esc(q.explain||''); AP.audio.play('audio/ui/try_again.mp3','Not quite. Have another try.','Try again'); }
        sc.textContent=T('quiz.progress','Answered')+': '+answered+' / '+questions.length+' · '+T('quiz.score','Score')+': '+right;
        if(answered===questions.length){ finish(); } };
        row.append(b); }); card.append(row, fb); box.append(card); });
    function finish(){
      const pct = Math.round(100*right/questions.length);
      const msg = pct===100 ? T('quiz.end.perfect','Perfect! You know this lesson.') : pct>=70 ? T('quiz.end.good','Well done! Look at the explanations for the ones you missed.') : T('quiz.end.again','Good start. Read the lesson pages again, then try the quiz once more.');
      end.innerHTML=''; end.append(h('div',{class:'card',style:'margin:14px 0;border-left:6px solid #f0b63a'},
        h('h3',{style:'margin:0'}, T('quiz.result','Your result')+': '+right+' / '+questions.length+' ('+pct+'%)'), h('p',{},msg),
        h('button',{class:'btn quiz-retry',type:'button',onclick:run}, '↻ '+T('quiz.retry','Try again'))));
      const earned = pct >= (AP.PRACTICE_THRESHOLD||80);
      if (lesson) { end.firstChild.append(h('p',{class:'v55-practice'+(earned?' on':'')}, earned ? '🏅 '+T('rec.practice.earned','Practice badge earned (automatic score of 80% or more).') : T('rec.practice.need','Practice badge: score 80% or more in this quiz.'))); }
      if(lesson){ const p=AP.state.get('progress',{}); const prev=p[lesson]||{}; const best = (prev.best && prev.best.right/prev.best.total >= right/questions.length) ? prev.best : {right,total:questions.length}; p[lesson]=Object.assign(prev, {quiz:right+'/'+questions.length, best, practice: earned ? (prev.practice||new Date().toISOString().slice(0,10)) : (prev.practice||null)}); AP.state.set('progress',p); AP.emit&&AP.emit('quiz:complete',{lesson,score:right,total:questions.length}); }
    }
    el.append(box, sc, end);
  }
  run();
});
AP.register('vocab-practice', (el, {vocab}) => {
  const modes = h('div',{class:'tabs'}); const area=h('div',{}); let mode='flash';
  const set=m=>{mode=m; [...modes.children].forEach(b=>b.classList.toggle('on',b.dataset.m===m)); render();};
  [['flash','🃏 Flashcards'],['match','🔤 Choose the Hungarian'],['listen','👂 Listen and choose']].forEach(([m,l])=>{const b=h('button',{onclick:()=>set(m)},l); b.dataset.m=m; modes.append(b);});
  let i=0, flipped=false;
  function render(){ area.innerHTML=''; if(!vocab.length) return; const v=vocab[i%vocab.length];
    if(mode==='flash'){ const f=h('div',{class:'face',onclick:()=>{flipped=!flipped;render();}}, flipped? h('div',{}, h('div',{class:'hu'},v.hu), h('div',{class:'meta',style:'font-size:1rem;font-weight:400'},v.definition)) : v.en);
      area.append(h('div',{class:'flash'}, f), h('div',{class:'row',style:'justify-content:center'}, h('button',{class:'btn alt',onclick:()=>{i=(i-1+vocab.length)%vocab.length;flipped=false;render();}},'←'), AP.playBtn(v.audio,v.en,v.en), h('span',{class:'meta'},(i%vocab.length+1)+'/'+vocab.length), h('button',{class:'btn alt',onclick:()=>{i++;flipped=false;render();}},'→'))); }
    else { const opts=[v]; while(opts.length<Math.min(4,vocab.length)){ const r=vocab[Math.floor(Math.random()*vocab.length)]; if(!opts.includes(r)) opts.push(r);} opts.sort(()=>Math.random()-.5);
      const fb=h('div',{class:'note'});
      if(mode==='listen'){ area.append(h('p',{},'Listen: ', AP.playBtn(v.audio,v.en,'?'))); setTimeout(()=>AP.audio.play(v.audio,v.en,'Listen'),200); } else area.append(h('h3',{},v.en));
      opts.forEach(o=>area.append(h('button',{class:'opt drag',onclick:()=>{ fb.innerHTML = o===v? '<span class="good">✓ '+AP.esc(v.en)+' = '+AP.esc(v.hu)+'</span>' : '<span class="badc">✗</span> '+AP.esc(v.en)+' = '+AP.esc(v.hu); setTimeout(()=>{i++;render();}, 1100); }}, mode==='listen'? o.en : o.hu)));
      area.append(fb); } }
  el.append(modes, area); set('flash');
});
AP.register('speak-timer', (el, {seconds=60}) => {
  let t=null, left=seconds; const disp=h('b',{style:'font-size:1.6rem'}, seconds+' s');
  const go=h('button',{class:'btn warm',onclick:()=>{ if(t){clearInterval(t);t=null;go.textContent='▶ Start speaking';return;} left=seconds; go.textContent='■ Stop'; t=setInterval(()=>{left--;disp.textContent=left+' s'; if(left<=0){clearInterval(t);t=null;disp.textContent='Time! 🎉';go.textContent='▶ Start speaking';}},1000); }},'▶ Start speaking');
  el.append(h('div',{class:'row'}, go, disp, h('span',{class:'note'},'Speak for one minute. Recording is optional and stays on your device — nothing is uploaded.')));
});
AP.register('sequence-sorter', (el, {lesson}) => {
  const L = AP_DATA.lessons[lesson]; const src = L.sections.find(s=>s.type==='steps'); const steps = src.steps.slice(0,6);
  let order=[]; const pool=h('div',{}), done=h('ol',{class:'steps'}), fb=h('p',{});
  const shuffled = steps.map((s,i)=>({s,i})).sort(()=>Math.random()-.5);
  shuffled.forEach(o=>{ const b=h('span',{class:'drag'},o.s); b.onclick=()=>{ if(o.i===order.length){ order.push(o.i); b.remove(); done.append(h('li',{class:'done'},o.s)); if(order.length===steps.length){ fb.innerHTML='<span class="good">✓ Perfect order! Now say it aloud with first, then, next, finally.</span>'; } } else { b.style.borderColor='var(--bad)'; setTimeout(()=>b.style.borderColor='',600); } }; pool.append(b); });
  el.append(h('p',{class:'note'},'From: '+L.title), pool, done, fb);
});
})();
