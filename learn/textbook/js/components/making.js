/* Making & planning components: make-card, cost-calculator, slicer-sim, filament-chooser, schedule-planner, character-card, team-builder */
(function(){
const {h} = AP;
const model = id => (AP_DATA.models||[]).find(m=>m.id===id);
AP.register('make-card', (el, {model:id}) => {
  const m = model(id); if(!m){ el.append(h('p',{class:'note'},'Model '+id+' not found.')); return; }
  el.append(h('div',{class:'row',style:'align-items:flex-start'}, h('img',{src:m.preview,alt:m.title,style:'width:220px;max-width:100%;background:#fff;border-radius:12px'}),
    h('div',{style:'flex:1;min-width:220px'}, h('h3',{style:'margin-top:0'},'🖨 '+m.title), h('p',{},m.description),
      h('p',{class:'meta'}, 'Size: '+m.bbox_mm.join(' × ')+' mm · Solid volume '+m.volume_cm3+' cm³ (≤ '+m.grams_if_solid+' g if 100% solid; real use is lower — confirm in Bambu Studio)'),
      h('div',{class:'row'}, m.files.map(f=>h('a',{class:'btn small alt',href:f.path,download:''},'⬇ '+f.label)), h('a',{class:'btn small',href:'#/library/model/'+m.id,onclick:(e)=>{e.preventDefault(); const v=h('div',{class:'widget'}); el.append(v); AP.mount('model-viewer',v,{models:[m.id]});}},'🔄 View in 3D')),
      m.notes? h('p',{class:'note'},m.notes):null)));
});
AP.register('cost-calculator', (el) => {
  const f = {grams:5, price:9, minutes:35, power:0.11, kwh:70, design:10, rate:0, fail:10, margin:150};
  const out=h('div',{class:'row'});
  const field=(k,label,step=1)=>{ const i=h('input',{type:'number',value:f[k],step,style:'width:100px'}); i.oninput=()=>{f[k]=parseFloat(i.value)||0; calc();}; return h('label',{class:'kpi'},label,h('br'),i); };
  function calc(){ const mat=f.grams*f.price, energy=f.minutes/60*f.power*f.kwh, labour=f.design/60*f.rate, base=mat+energy+labour, withFail=base*(1+f.fail/100), price=Math.ceil(withFail*(1+f.margin/100)/10)*10;
    out.innerHTML=''; [['Material',mat],['Electricity',energy],['Your time',labour],['Cost incl. failures',withFail],['Suggested price',price],['Profit',price-withFail]].forEach(([k,v])=>out.append(h('div',{class:'kpi'},k,h('b',{},Math.round(v)+' Ft')))); }
  el.append(h('div',{class:'row'}, field('grams','Grams (from Bambu Studio)'), field('price','Filament Ft per gram',0.5), field('minutes','Print minutes'), field('power','Printer kW (average)',0.01), field('kwh','Electricity Ft/kWh'), field('design','Design minutes'), field('rate','Your time Ft/hour'), field('fail','Failure allowance %'), field('margin','Mark-up %')), out,
    h('p',{class:'note'},'All defaults are editable placeholders for teaching — check current filament and electricity prices. Average printer power varies with materials and bed temperature.')); calc();
});
AP.register('slicer-sim', (el) => {
  // Simplified teaching model calibrated loosely on a 20 mm cube; NOT Bambu Studio. Formula documented in docs/COMPONENTS.md
  const s={layer:0.2, infill:15, walls:2, supports:0, size:40};
  const out=h('div',{class:'row'}), vis=h('canvas',{width:300,height:200,style:'background:#fff;border-radius:12px'});
  const sl=(k,label,min,max,step)=>{ const i=h('input',{type:'range',min,max,step,value:s[k]}); const v=h('b',{},s[k]); i.oninput=()=>{s[k]=parseFloat(i.value); v.textContent=s[k]; calc();}; return h('label',{style:'flex:1;min-width:150px'},label+' ',v,i); };
  function calc(){ const vol=Math.pow(s.size/10,3); const shell=Math.min(1, s.walls*0.045*20/s.size*2); const fill=shell+(1-shell)*s.infill/100;
    const grams=vol*1.24*fill*(1+s.supports*0.25); const minutes=grams*4.2*(0.2/s.layer)**0.75+3; const strength=Math.min(100, s.walls*14+s.infill*0.6); const smooth=Math.round((0.32-s.layer)/0.24*100);
    out.innerHTML=''; [['Time ≈',Math.round(minutes)+' min'],['Filament ≈',grams.toFixed(1)+' g'],['Strength',Math.round(strength)+'/100'],['Smoothness',Math.max(0,smooth)+'/100']].forEach(([k,v])=>out.append(h('div',{class:'kpi'},k,h('b',{},v))));
    const c=vis.getContext('2d'); c.clearRect(0,0,300,200); const n=Math.round(120/(s.layer*40)); for(let i=0;i<n;i++){ c.fillStyle=i%2?'#e9632b':'#f08a5d'; c.fillRect(60,180-(i+1)*(120/n),180,120/n-0.5);} c.fillStyle='#fff'; c.fillRect(60+s.walls*6,60+s.walls*6,180-s.walls*12,120-s.walls*12);
    c.strokeStyle='#e9632b'; const gap=Math.max(6,60-s.infill*0.55); for(let x=60+s.walls*6;x<240-s.walls*6;x+=gap){ c.beginPath(); c.moveTo(x,60+s.walls*6); c.lineTo(Math.min(x+60,240-s.walls*6),180-s.walls*6); c.stroke(); } c.fillStyle='#333'; c.fillText('cross-section (teaching view)',70,195); }
  el.append(h('div',{class:'row'}, sl('layer','Layer height mm',0.08,0.32,0.04), sl('infill','Infill %',0,100,5), sl('walls','Walls',1,6,1), sl('supports','Supports (0/1)',0,1,1), sl('size','Cube size mm',10,80,5)), h('div',{class:'row'}, vis, out), h('p',{class:'note'},'Teaching approximation only. Real time and grams come from Bambu Studio after slicing.')); calc();
});
AP.register('filament-chooser', (el) => {
  const uses=[['Christmas ornament or name tag','PLA','Easy, low odour, great detail. Keep away from hot cars.'],['Phone stand used every day','PETG','Tougher and more heat-resistant than PLA.'],['Flexible bumper or grip','TPU','Bends like rubber. Print slowly; ask the adult (AMS feeding of TPU is limited — check Bambu wiki).'],['Part that sits in the sun outside','ASA (adult decision)','UV and heat resistant, but more fumes: strong ventilation required.'],['Miniature for painting','PLA','Fine detail at 0.12 mm layers; paints well with acrylics.'],['Gift box with a snug lid','PLA or PETG','PLA for crisp edges; PETG if it will be dropped often.']];
  const out=h('div',{class:'card'},'Choose a use.');
  el.append(h('div',{class:'row'}, uses.map(([u,m,why])=>h('button',{class:'drag',onclick:()=>{out.innerHTML=''; out.append(h('h3',{},'→ '+m), h('p',{},why));}},u))), out);
});
AP.register('schedule-planner', (el) => {
  const jobs=AP.state.get('xmas_jobs',[{who:'Student 1',item:'Star ornament',min:35,g:5},{who:'Student 2',item:'Name tag',min:30,g:6},{who:'Class',item:'Snowflakes ×6',min:60,g:12}]);
  const table=h('div',{}), sum=h('div',{class:'row'});
  const who=h('input',{placeholder:'Name (initials)'}), item=h('select',{}, ['Star ornament','Snowflake','Name tag','Gift box','Character miniature','Badge token'].map(x=>h('option',{},x))), min=h('input',{type:'number',placeholder:'minutes',style:'width:90px'}), g=h('input',{type:'number',placeholder:'grams',style:'width:80px'});
  function render(){ AP.state.set('xmas_jobs',jobs); table.innerHTML=''; let t=0,gr=0; const day=6*60;
    table.append(h('table',{}, h('tr',{},h('th',{},'#'),h('th',{},'Who'),h('th',{},'Item'),h('th',{},'min'),h('th',{},'g'),h('th',{},'Start (if printed one by one)'),h('th',{},'')), jobs.map((j,i)=>{ const st=t; t+=j.min+10; gr+=j.g; const d=Math.floor(st/day)+1, m=st%day; return h('tr',{}, h('td',{},i+1),h('td',{},j.who),h('td',{},j.item),h('td',{},j.min),h('td',{},j.g),h('td',{},'Day '+d+' +'+Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')), h('td',{},h('button',{class:'btn small alt',onclick:()=>{jobs.splice(i,1);render();}},'✕'))); })));
    sum.innerHTML=''; [['Jobs',jobs.length],['Total time',Math.floor(t/60)+' h '+(t%60)+' min (incl. 10 min plate change each)'],['Filament',gr+' g']].forEach(([k,v])=>sum.append(h('div',{class:'kpi'},k,h('b',{},v)))); }
  el.append(h('div',{class:'row'},who,item,min,g,h('button',{class:'btn',onclick:()=>{ if(!min.value) return; jobs.push({who:who.value||'?',item:item.value,min:+min.value,g:+g.value||0}); render(); }},'+ Add')), table, sum,
    h('p',{class:'note'},'Tip: put several small items on one plate in Bambu Studio to save plate changes. A 6-hour supervised printing day is assumed; enter real times from Bambu Studio. Saved only in this browser.')); render();
});
AP.register('character-card', (el) => {
  const c=AP.state.get('char',{name:'',home:'Torkvara',skill:'builder',look:'',fear:'',line:'',voice:'kokoro-bf_alice'});
  const voices=(AP_DATA.voices||[]).map(v=>h('option',{value:v.voice_id,selected:v.voice_id===c.voice},v.display_name+' — '+v.description));
  const card=h('div',{class:'card',style:'border:3px solid var(--E)'});
  const inp=(k,ph)=>{ const i=h('input',{value:c[k],placeholder:ph,style:'width:100%'}); i.oninput=()=>{c[k]=i.value;render();}; return i; };
  const skill=h('select',{},['builder','scientist','explorer','historian','leader','technologist','nature friend','healer','artist'].map(x=>h('option',{selected:x===c.skill},x))); skill.onchange=()=>{c.skill=skill.value;render();};
  const home=h('select',{},['Torkvara','Prime Academy (Mirror Hill)','another place in Novara','somewhere in Bobül (my idea)'].map(x=>h('option',{selected:x===c.home},x))); home.onchange=()=>{c.home=home.value;render();};
  const vs=h('select',{},voices); vs.onchange=()=>{c.voice=vs.value;render();};
  function render(){ AP.state.set('char',c); card.innerHTML=''; card.append(h('h3',{},'🪪 '+(c.name||'Your character')), h('p',{},`${c.name||'She/He'} lives in ${c.home}. Skill: ${c.skill}. ${c.look?'Looks: '+c.look+'.':''} ${c.fear?'Afraid of '+c.fear+'.':''}`), c.line? h('p',{}, h('i',{},'“'+c.line+'”'), ' ', h('button',{class:'btn small alt',onclick:()=>AP.audio.play(null,c.line,c.name)},'▶ hear it (browser voice)')):null, h('p',{class:'note'},'Planned voice (Angolon Voice Library): '+c.voice+'. Student characters are student creations, not Bobül canon.')); }
  el.append(h('div',{class:'grid'}, h('label',{},'Name',inp('name','e.g. Lina')), h('label',{},'Home',home), h('label',{},'Skill',skill), h('label',{},'Looks (3 adjectives)',inp('look','tall, quiet, red coat')), h('label',{},'Afraid of',inp('fear','the dark')), h('label',{},'First line of dialogue',inp('line','I can fix that bridge!')), h('label',{},'Voice',vs)), card); render();
});
AP.register('team-builder', (el) => {
  const roles=[['🔨','Builder','makes and assembles'],['🔬','Researcher','finds facts and checks sources'],['🎤','Speaker','presents in English'],['🎨','Designer','sketches and models'],['🧪','Tester','tests and reports problems'],['🗓️','Planner','keeps time and the plan'],['🤝','Helper','supports anyone who is stuck']];
  const team=AP.state.get('team',Array(7).fill('')); const grid=h('div',{class:'grid'});
  function render(){ AP.state.set('team',team); grid.innerHTML=''; roles.forEach(([ic,r,d],i)=>{ const inp=h('input',{value:team[i],placeholder:'name',style:'width:100%'}); inp.oninput=()=>{team[i]=inp.value; AP.state.set('team',team);}; grid.append(h('div',{class:'card'}, h('div',{style:'font-size:1.8rem'},ic), h('b',{},r), h('div',{class:'meta'},d), inp)); }); }
  el.append(grid, h('p',{class:'note'},'Rotate roles each project so everyone leads once. Saved only on this device.')); render();
});
})();
