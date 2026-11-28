/* portal-demo: student / queue / teacher / parent views using DEMO DATA ONLY (data/demo_portal.json).
   library: audio, voices, models, badges. Integration target: three-tier Prime Portal (see docs/INTEGRATION.md). */
(function(){
const {h} = AP;
const badge = id => AP_DATA.curriculum.badges.find(b=>b.id===id);
AP.register('portal-demo', (el) => {
  const P = AP_DATA.demo_portal; const tabs=h('div',{class:'tabs'}); const area=h('div',{}); let cur='student';
  const views = {
   student: () => { const s=P.students[0]; const prog=AP.state.get('progress',{});
     area.append(h('p',{class:'note'},'Demo data — not a real student. Your own progress on this device is shown in “My lessons”.'));
     area.append(h('h2',{},'👋 '+s.name+' · level '+s.level), h('div',{class:'row'}, [['Print credits',s.credits+' 🪙'],['Badges',s.badges.length+' / 12'],['Lessons done',s.lessons_done.length],['Next print slot',s.next_slot]].map(([k,v])=>h('div',{class:'kpi'},k,h('b',{},v)))));
     area.append(h('h3',{},'🏅 Badge collection'), h('div',{class:'badge-grid'}, AP_DATA.curriculum.badges.map(b=>h('div',{class:'badge'+(s.badges.includes(b.id)?'':' locked')}, h('img',{src:b.svg,alt:b.title}), h('div',{},h('b',{},b.title)), h('div',{class:'meta'}, s.badges.includes(b.id)? 'Earned':'Locked: '+b.requirement), s.badges.includes(b.id)? AP.playBtn(b.audio,b.feedback,b.title):null))));
     area.append(h('h3',{},'✨ Recommended for you'), h('ul',{}, s.recommendations.map(r=>h('li',{}, h('a',{href:'#/lesson/'+r.lesson}, r.lesson+' '+(AP_DATA.lessons[r.lesson]||{}).title), ' — ', h('span',{class:'meta'}, r.reason)))));
     area.append(h('h3',{},'📤 My design submissions'), h('table',{}, h('tr',{},h('th',{},'Design'),h('th',{},'Status'),h('th',{},'Est.'),h('th',{},'Credits')), s.submissions.map(x=>h('tr',{},h('td',{},x.title),h('td',{},x.status),h('td',{},x.est_min+' min / '+x.est_g+' g'),h('td',{},x.credits)))));
     area.append(h('h3',{},'📗 My lessons (this device)'), h('ul',{}, Object.entries(prog).map(([k,v])=>h('li',{}, k+' '+(AP_DATA.lessons[k]||{}).title+' — '+(v.done?'✅ done '+(v.date||''):'')+(v.quiz?' · quiz '+v.quiz:''))).concat(Object.keys(prog).length?[]:[h('li',{class:'meta'},'No lessons completed yet on this device.')]))); },
   queue: () => { area.append(h('p',{class:'note'},'Printing queue (demo). Only authorised adults operate the printer. Estimated = Bambu Studio estimate; Actual = recorded by the adult.'));
     area.append(h('table',{}, h('tr',{},['#','Job','Owner','Type','Approved','Est. min','Actual','g','Status'].map(x=>h('th',{},x))), P.queue.map((q,i)=>h('tr',{}, h('td',{},i+1),h('td',{},q.title),h('td',{},q.owner),h('td',{},q.type),h('td',{},q.approved_by||'—'),h('td',{},q.est_min),h('td',{},q.actual_min||'—'),h('td',{},q.est_g),h('td',{},q.status)))));
     area.append(h('div',{class:'card',style:'margin-top:10px'}, h('b',{},'Fair-access rules: '), P.rules.join(' · '))); },
   teacher: () => { area.append(h('h3',{},'Assess a demonstration (rubric)')); const sel=h('select',{}, AP_DATA.curriculum.lessons.map(l=>h('option',{value:l.id},l.id+' '+l.title))); const box=h('div',{});
     const render=()=>{ box.innerHTML=''; const L=AP_DATA.lessons[sel.value]; box.append(h('p',{},h('b',{},'Competence: '),L.competence));
       const rows=['Understanding','English vocabulary','Speaking / explaining','Practical skill & safety','Effort & improvement']; box.append(h('table',{}, h('tr',{},h('th',{},'Criterion'),[1,2,3,4].map(n=>h('th',{},['Beginning','Developing','Secure','Excellent'][n-1]))), rows.map(r=>h('tr',{},h('td',{},r),[1,2,3,4].map(n=>h('td',{},h('input',{type:'radio',name:r})))))));
       box.append(h('p',{},'Badge(s) to award: ', L.badges.map(b=>h('span',{class:'tag',style:'background:'+badge(b).color}, badge(b).title))), h('p',{class:'note'},'Effort and improvement count as much as accuracy. In a real deployment the result is saved to the Prime Portal (private).')); };
     sel.onchange=render; area.append(sel, box); render(); },
   parent: () => { const s=P.students[0]; area.append(h('div',{class:'card'}, h('h3',{},'Weekly summary for '+s.name+'’s family (demo)'), h('p',{}, s.parent_summary), h('ul',{}, s.lessons_done.map(l=>h('li',{}, l+' '+(AP_DATA.lessons[l]||{}).title))), h('p',{},'Badges this month: ', s.badges.slice(-2).map(b=>badge(b).title).join(', ')), h('p',{},'Try at home: ', s.home_task))); }
  };
  [['student','🎒 Student'],['queue','🖨 Printing queue'],['teacher','👩‍🏫 Teacher'],['parent','👪 Parent']].forEach(([k,l])=>tabs.append(h('button',{class:k===cur?'on':'',onclick:(e)=>{cur=k;[...tabs.children].forEach(b=>b.classList.remove('on'));e.target.classList.add('on');area.innerHTML='';views[k]();}},l)));
  el.append(h('h1',{},'📊 Portal preview'), tabs, area); views.student();
});
AP.register('library', (el) => {
  const tabs=h('div',{class:'tabs'}), area=h('div',{});
  const views={
   audio:()=>{ const q=h('input',{placeholder:'Search narration…',style:'width:100%'}); const list=h('div',{}); const S=AP_DATA.narration||[];
     const r=()=>{ list.innerHTML=''; S.filter(s=>(s.text+s.id).toLowerCase().includes(q.value.toLowerCase())).slice(0,120).forEach(s=>list.append(h('div',{class:'vcard'}, AP.playBtn(s.file,s.text,s.id), h('div',{}, h('div',{class:'meta'},s.id+' · '+s.kind), s.text.slice(0,160)+(s.text.length>160?'…':''))))); };
     q.oninput=r; area.append(h('p',{class:'note'},'Textbook narration: GENERATED 2026-11-28 with the established Angolon narrator voice kokoro-bf_emma (Kokoro-82M, Apache-2.0). Not Chris’s voice. Missing files fall back to the browser voice.'), q, list); r(); },
   voices:()=>{ area.append(h('p',{class:'note'},'Recovered voices from the Angolon Voice Library (real files). Full library with all 400 clips: Drive → 09 — Universal Voice Library.'));
     area.append(h('div',{class:'vocab'}, (AP_DATA.voices||[]).map(v=>h('div',{class:'vcard'}, AP.playBtn(v.sample_file,v.display_name,v.display_name), h('div',{}, h('b',{},v.display_name),' ',h('span',{class:'meta'},v.voice_id), h('div',{class:'meta'},v.description), h('div',{class:'gen'},v.license+(v.usage_restrictions?' · '+v.usage_restrictions:''))))))); },
   models:()=>{ area.append(h('div',{class:'grid'}, (AP_DATA.models||[]).map(m=>{ const c=h('div',{class:'card'}); AP.mount('make-card',c,{model:m.id}); return c; }))); },
   badges:()=>{ area.append(h('div',{class:'badge-grid'}, AP_DATA.curriculum.badges.map(b=>h('div',{class:'badge'}, h('img',{src:b.svg,alt:b.title}), h('b',{},b.title), h('div',{class:'meta'},b.requirement), h('a',{href:b.png,download:''},'PNG'),' · ',h('a',{href:b.svg,download:''},'SVG'))))); }
  };
  [['audio','🔊 Narration'],['voices','🎙 Voices'],['models','🧊 3D models'],['badges','🏅 Badges']].forEach(([k,l],i)=>tabs.append(h('button',{class:i===0?'on':'',onclick:(e)=>{[...tabs.children].forEach(b=>b.classList.remove('on'));e.target.classList.add('on');area.innerHTML='';views[k]();}},l)));
  el.append(tabs, area); views.audio();
});
})();
