/* V5.4: working interactive activities for the 14 Expansion Pack lessons (replace the V5.2 "Demo, unfinished" placeholders).
   All offline. Nothing is sent anywhere. Saved data (habit tracker, packing list) stays in this browser's localStorage under "angolon.v54.*".
   Listening uses registered audio files only (shared/js/audio-registry.js). No browser text-to-speech: missing audio shows 'Audio coming soon'. */
(function(){
  const {h} = AP; const HU = () => AP.lang()==='hu'; const tr = (en, hu) => HU() ? hu : en;
  const say = (t) => AP.audio && AP.audio.play(null, t, t);
  const store = { get(k,d){ try { return JSON.parse(localStorage.getItem('angolon.v54.'+k)) ?? d; } catch(e){ return d; } }, set(k,v){ try { localStorage.setItem('angolon.v54.'+k, JSON.stringify(v)); } catch(e){} } };
  const box = (...k) => h('div',{class:'v54w'}, ...k);
  const btn = (label, fn, cls) => h('button',{class:'btn small'+(cls?' '+cls:''), type:'button', onclick:fn}, label);
  const fb = () => h('div',{class:'note v54-fb','aria-live':'polite'});
  const timer = (sec) => { let t=null, left=sec; const d=h('b',{class:'v54-time'}, sec+' s'); const go=btn('⏱ '+tr('Start','Indítás'),()=>{ if(t){clearInterval(t);t=null;go.textContent='⏱ '+tr('Start','Indítás');return;} left=sec; d.textContent=left+' s'; go.textContent='■ '+tr('Stop','Állj'); t=setInterval(()=>{ left--; d.textContent=left+' s'; if(left<=0){clearInterval(t);t=null;d.textContent=tr('Time!','Lejárt!');go.textContent='⏱ '+tr('Start','Indítás');} },1000); }); return h('span',{class:'v54-timer'}, go, ' ', d); };
  const field = (label, attrs={}) => { const i = h(attrs.rows?'textarea':'input', Object.assign({class:'v53-input','aria-label':label,autocomplete:'off'}, attrs)); return [h('label',{class:'v54-l'}, label, i), i]; };
  const num = (label, val, attrs={}) => field(label, Object.assign({type:'number',value:val,inputmode:'decimal'}, attrs));
  const copy = (text, f) => { const done=()=>{ f.textContent = tr('Copied.','Kimásolva.'); }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, ()=>{ f.textContent = text; }); else f.textContent = text; };
  const reg = (name, fn) => AP.register(name, (el, props, ctx) => { el.append(h('span',{class:'v54-ok'}, tr('Interactive · works offline','Interaktív · offline is működik'))); fn(el, props, ctx); });

  /* B-COMM-01 */
  reg('v54-roleplay', (el) => {
    const C = [
      {p:'Café', a:'Customer: you want a drink and a snack, but you have only 5 euros.', b:'Server: one item is sold out. Offer something else.', ph:['Could I have …, please?','How much is it?','Do you have …?','Can I pay by card?','Can you say that again, please?']},
      {p:'Shop', a:'Customer: the T-shirt you want is the wrong size.', b:'Shop assistant: find another size or colour.', ph:['Excuse me, do you have this in medium?','Can I try it on?','It is too small.','I will take it.','Thank you for your help.']},
      {p:'Train station', a:'Traveller: you need a ticket to the next town and the platform number.', b:'Ticket office: the next train is late by 20 minutes.', ph:['A single ticket to …, please.','Which platform is it?','What time does it leave?','Is it late?','Where can I wait?']},
      {p:'Help desk', a:'Visitor: you lost your umbrella in the museum.', b:'Help desk: ask what it looks like and where they last had it.', ph:['Can you help me, please?','I have lost my …','It is blue and long.','I think I left it …','Thank you so much.']},
      {p:'Library', a:'Reader: you want a book about horses, but you cannot find it.', b:'Librarian: the book is borrowed; suggest another.', ph:['I am looking for a book about …','Is it available?','When will it be back?','Can I reserve it?','Is there anything similar?']},
      {p:'Bakery', a:'Customer: you need a cake for 8 people tomorrow.', b:'Baker: ask about flavour, size and time.', ph:['I would like to order a cake.','For eight people, please.','Can it be ready by …?','What flavours do you have?','How much will it be?']}
    ];
    let i = Math.floor(Math.random()*C.length); const card = h('div',{class:'v54-card'});
    const draw = () => { const c=C[i]; card.innerHTML=''; card.append(h('h4',{}, '📍 '+c.p), h('p',{}, h('b',{},'A · '), c.a), h('p',{}, h('b',{},'B · '), c.b), h('div',{class:'meta'}, tr('Useful phrases (tap to hear):','Hasznos kifejezések (koppints a meghallgatáshoz):')), h('ul',{class:'v54-ph'}, c.ph.map(p=>h('li',{}, h('button',{class:'linkish',type:'button',onclick:()=>say(p)}, '🔊 '+p))))); };
    draw(); el.append(box(card, h('p',{}, btn('🔀 '+tr('Next card','Következő kártya'),()=>{ i=(i+1)%C.length; draw(); }), ' ', timer(120)), h('p',{class:'meta'}, tr('Use at least three phrases. Then swap roles.','Használj legalább három kifejezést. Aztán cseréljetek szerepet.'))));
  });

  /* B-COMM-02 */
  reg('v54-talk', (el) => {
    const bank = {o:['Today I want to tell you about …','Have you ever …?','Imagine …'], p:['First, …','Another important thing is …','For example, …'], e:['To sum up, …','Thank you for listening.','Do you have any questions?']};
    const parts = [['o',tr('Opening','Nyitás')],['p',tr('Two points','Két fő gondolat')],['e',tr('Ending','Zárás')]];
    const ins = {}; const wrap = box();
    parts.forEach(([k,lab]) => { const [l,i]=field(lab,{rows:2,placeholder:bank[k][0]}); ins[k]=i; wrap.append(l, h('div',{class:'v54-chips'}, bank[k].map(p=>h('button',{class:'chip',type:'button',onclick:()=>{ i.value = (i.value? i.value+' ' : '')+p; i.focus(); }}, p)))); });
    const f = fb(); const all = () => parts.map(([k,lab])=>lab+': '+ins[k].value.trim()).join('\n');
    wrap.append(h('p',{}, timer(60), ' ', btn('📋 '+tr('Copy notes','Jegyzet másolása'),()=>copy(all(), f))), f, h('p',{class:'meta'}, tr('Speak, do not only read. No recording is made or uploaded.','Beszélj, ne csak olvass. Semmi nem kerül rögzítésre vagy feltöltésre.')));
    el.append(wrap);
  });

  /* B-ENG-01 */
  reg('v54-frame', (el) => {
    const NS='http://www.w3.org/2000/svg'; const mk=(t,a)=>{ const e=document.createElementNS(NS,t); for (const k in a) e.setAttribute(k,a[k]); return e; };
    let push = 0, brace = false; const f = fb();
    const svg = mk('svg',{viewBox:'0 0 360 170',class:'v54-svg',role:'img','aria-label':tr('Square frame and triangle frame','Négyzet és háromszög keret')});
    const draw = () => { svg.innerHTML=''; const s = brace ? 0 : push; 
      svg.append(mk('polygon',{points:`${30+s},30 ${130+s},30 130,140 30,140`,fill:'none',stroke:'#c0392b','stroke-width':6,'stroke-linejoin':'round'}));
      if (brace) svg.append(mk('line',{x1:30,y1:30,x2:130,y2:140,stroke:'#16a085','stroke-width':5}));
      svg.append(mk('polygon',{points:'260,30 320,140 200,140',fill:'none',stroke:'#2b7de9','stroke-width':6,'stroke-linejoin':'round'}));
      [[30+s,30],[130+s,30],[130,140],[30,140],[260,30],[320,140],[200,140]].forEach(([x,y])=>svg.append(mk('circle',{cx:x,cy:y,r:6,fill:'#36584D'})));
      f.textContent = push===0 ? tr('Push the frames with the slider.','Told meg a kereteket a csúszkával.') : (brace ? tr('Square with a brace: rigid. Triangle: rigid. The brace makes two triangles!','Merevítős négyzet: merev. Háromszög: merev. A merevítő két háromszöget csinál!') : tr('Square: NOT rigid, it leans. Triangle: rigid, it keeps its shape.','Négyzet: NEM merev, eldől. Háromszög: merev, megtartja az alakját.')); };
    const r = h('input',{type:'range',min:0,max:60,value:0,'aria-label':tr('Push force','Nyomóerő'),oninput:e=>{ push=+e.target.value; draw(); }});
    const cb = h('input',{type:'checkbox',onchange:e=>{ brace=e.target.checked; draw(); }});
    draw(); el.append(box(svg, h('label',{class:'v54-l'}, tr('Push the top corners →','Told a felső sarkokat →'), r), h('label',{}, cb, ' '+tr('Add a diagonal brace to the square','Átlós merevítő a négyzetre')), f));
  });

  /* B-ENG-02 */
  reg('v54-slicer', (el) => {
    const M = {cube:{n:tr('Cube','Kocka'),over:false}, hook:{n:tr('Hook','Kampó'),over:true}, cup:{n:tr('Hollow cup','Üreges pohár'),over:false}, bridge:{n:tr('Arch bridge','Ívhíd'),over:true}};
    const ms = h('select',{'aria-label':'Model'}, Object.entries(M).map(([k,v])=>h('option',{value:k},v.n)));
    const lh = h('select',{'aria-label':'Layer height'}, ['0.1','0.2','0.3'].map(v=>h('option',{value:v, selected: v==='0.2'}, v+' mm')));
    const sp = h('input',{type:'checkbox'}); const out = h('div',{class:'v54-layers'}); const f = fb();
    const draw = () => { const m=M[ms.value], n = {'0.1':24,'0.2':12,'0.3':8}[lh.value]; out.innerHTML='';
      for (let i=0;i<n;i++){ const w = ms.value==='hook' ? (i>n*0.6? 90: 30) : ms.value==='bridge' ? (i>n*0.65? 100 : 25) : ms.value==='cup' ? 60 : 60; const d=h('div',{class:'v54-layer',style:`height:${96/n}px;width:${w}%`}); out.prepend(d); }
      if (sp.checked && m.over) out.append(h('div',{class:'v54-sup'}, tr('supports','támaszok')));
      const t = {'0.1':tr('slow, very smooth','lassú, nagyon sima'),'0.2':tr('balanced','kiegyensúlyozott'),'0.3':tr('fast, rougher','gyors, durvább')}[lh.value];
      f.innerHTML = ''; f.append(tr('Layers: ','Rétegek: ')+n+' · '+t+'. ', m.over && !sp.checked ? h('b',{class:'badc'}, tr('Warning: this overhang needs supports, or it will droop.','Figyelem: ehhez a túlnyúláshoz támasz kell, különben lelóg.')) : h('b',{class:'good'}, tr('This should print and stand up.','Ez ki fog nyomtatódni és megáll.'))); };
    [ms,lh,sp].forEach(x=>x.addEventListener('change',draw)); draw();
    el.append(box(h('div',{class:'row'}, ms, ' ', lh, ' ', h('label',{}, sp, ' '+tr('Supports on','Támasz be'))), out, f, h('p',{class:'meta'}, tr('Simplified preview for learning. Not a real slicer, no printer connection.','Egyszerűsített tanuló előnézet. Nem valódi szeletelő, nincs nyomtató-kapcsolat.'))));
  });

  /* B-LIFE-01 */
  reg('v54-habit', (el) => {
    const D = store.get('habit', {habit:'', time:'', days:[0,0,0,0,0,0,0]});
    const days = HU() ? ['H','K','Sze','Cs','P','Szo','V'] : ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const [l1,i1]=field(tr('My habit (10 minutes)','A szokásom (10 perc)'),{value:D.habit,placeholder:tr('Read English for 10 minutes','10 perc angol olvasás')});
    const [l2,i2]=field(tr('When and where','Mikor és hol'),{value:D.time,placeholder:tr('after breakfast, in the kitchen','reggeli után, a konyhában')});
    const f = fb(); const row = h('div',{class:'v54-days'});
    const streak = () => { let s=0, best=0; D.days.forEach(d=>{ s = d? s+1 : 0; best=Math.max(best,s); }); return best; };
    const save = () => { D.habit=i1.value; D.time=i2.value; store.set('habit', D); const s=streak(), n=D.days.filter(Boolean).length; f.textContent = tr(`Days done: ${n}/7 · best streak: ${s}. `,`Kész napok: ${n}/7 · leghosszabb sorozat: ${s}. `) + (n && n<7 && D.days.indexOf(0) < D.days.lastIndexOf(1) ? tr('Missed a day? Restart small: do 2 minutes today.','Kimaradt egy nap? Kezdd újra kicsiben: ma 2 perc.') : ''); };
    days.forEach((d,k)=>{ const c=h('input',{type:'checkbox','aria-label':d}); c.checked=!!D.days[k]; c.onchange=()=>{ D.days[k]=c.checked?1:0; save(); }; row.append(h('label',{class:'v54-day'}, c, d)); });
    i1.oninput=save; i2.oninput=save; save();
    el.append(box(l1,l2,row,f, h('p',{}, btn(tr('Show my sentence','Mutasd a mondatom'),()=>{ f.textContent = tr('Say it aloud: ','Mondd ki hangosan: ')+`I ${i1.value||'read English for ten minutes'} ${i2.value||'after breakfast'}.`; }), ' ', btn(tr('Reset week','Hét törlése'),()=>{ D.days=[0,0,0,0,0,0,0]; store.set('habit',D); el.innerHTML=''; AP.mount('v54-habit', el, {}); })), h('p',{class:'meta'}, tr('Saved only in this browser. No data leaves the device.','Csak ebben a böngészőben mentődik. Semmi nem hagyja el az eszközt.'))));
  });

  /* B-LIFE-02 */
  reg('v54-pack', (el) => {
    const T = {school:{n:tr('School day','Iskolai nap'), need:['water','lunch','pencil case','books','jacket']}, sport:{n:tr('Sports day','Sportnap'), need:['water','trainers','towel','snack','sun cap']}, rain:{n:tr('Rainy day out','Esős kirándulás'), need:['water','raincoat','umbrella','spare socks','snack']}, over:{n:tr('Overnight trip','Egy éjszakás út'), need:['water','toothbrush','pyjamas','ticket','charger']}};
    const ALL = ['water','lunch','snack','ticket','raincoat','umbrella','sun cap','trainers','towel','toothbrush','pyjamas','charger','pencil case','books','jacket','spare socks','bank card','lots of cash','games console'];
    const ts = h('select',{'aria-label':'Trip'}, Object.entries(T).map(([k,v])=>h('option',{value:k},v.n)));
    const S = store.get('pack', {}); const list = h('div',{class:'v54-chips'}); const f = fb();
    const draw = () => { list.innerHTML=''; const sel = new Set(S[ts.value]||[]); ALL.forEach(it=>{ const c=h('input',{type:'checkbox'}); c.checked=sel.has(it); c.onchange=()=>{ c.checked? sel.add(it):sel.delete(it); S[ts.value]=[...sel]; store.set('pack',S); }; list.append(h('label',{class:'chip'}, c, ' '+it)); }); f.textContent=''; };
    const check = () => { const sel = new Set(S[ts.value]||[]); const miss = T[ts.value].need.filter(x=>!sel.has(x)); const risky = ['bank card','lots of cash','games console'].filter(x=>sel.has(x));
      f.innerHTML=''; f.append(miss.length ? h('div',{}, '❗ '+tr('You forgot: ','Elfelejtetted: ')+miss.join(', ')) : h('div',{class:'good'}, '✓ '+tr('You have everything you need.','Minden megvan, ami kell.')), risky.length ? h('div',{class:'badc'}, '⚠ '+tr('Leave at home: ','Hagyd otthon: ')+risky.join(', ')) : null); };
    ts.onchange=draw; draw(); el.append(box(h('p',{}, ts), list, h('p',{}, btn('✔ '+tr('Check my bag','Ellenőrizd a táskám'), check)), f));
  });

  /* B-MONEY-01 */
  reg('v54-stall', (el) => {
    const [l1,c]=num(tr('Cost per item (play euros)','Költség darabonként (játékeuró)'),0.8,{step:'0.1',min:0}); const [l2,p]=num(tr('Price per item','Eladási ár darabonként'),1.5,{step:'0.1',min:0}); const [l3,n]=num(tr('Number sold','Eladott darab'),10,{min:0}); const [l4,fx]=num(tr('Fixed costs (table, sign)','Fix költség (asztal, tábla)'),5,{step:'0.5',min:0});
    const out = h('div',{class:'v54-bars'}); const f = fb();
    const calc = () => { const C=+c.value||0, P=+p.value||0, N=+n.value||0, F=+fx.value||0; const inc=P*N, cost=C*N+F, prof=inc-cost; const be = P>C ? Math.ceil(F/(P-C)) : null; const mx=Math.max(inc,cost,1);
      out.innerHTML=''; [[tr('Income','Bevétel'),inc,'#2bb673'],[tr('Total cost','Összköltség'),cost,'#c0392b']].forEach(([lab,v,col])=>out.append(h('div',{class:'v54-bar'}, h('span',{}, lab), h('i',{style:`width:${Math.max(2,v/mx*100)}%;background:${col}`}), h('b',{}, v.toFixed(2)))));
      f.innerHTML=''; f.append(h('div',{}, tr('Profit: ','Haszon: '), h('b',{class: prof>=0?'good':'badc'}, prof.toFixed(2))), h('div',{}, be===null ? tr('The price is not higher than the cost, so you can never break even.','Az ár nem nagyobb a költségnél, így sosem térül meg.') : tr(`Break-even: sell at least ${be} items.`,`Megtérülés: legalább ${be} darabot kell eladni.`))); };
    [c,p,n,fx].forEach(x=>x.addEventListener('input',calc)); calc();
    el.append(box(h('div',{class:'v54-grid2'}, l1,l2,l3,l4), out, f, h('p',{class:'meta'}, tr('Play money only. No real payments.','Csak játékpénz. Nincs valódi fizetés.'))));
  });

  /* B-MONEY-02 */
  reg('v54-split', (el) => {
    const [l0,a]=num(tr('Weekly amount (play euros)','Heti összeg (játékeuró)'),10,{min:0});
    const sl = {}; const vals = {save:40, spend:40, share:20}; const out = h('div',{}); const f = fb();
    const labels = {save:tr('Save','Félretesz'), spend:tr('Spend','Elkölt'), share:tr('Share','Megoszt')};
    const draw = () => { const A=+a.value||0, tot=vals.save+vals.spend+vals.share; out.innerHTML=''; Object.keys(vals).forEach(k=>out.append(h('div',{}, `${labels[k]}: ${vals[k]}% = ${(A*vals[k]/100).toFixed(2)}`)));
      f.innerHTML=''; f.append(tot===100 ? h('b',{class:'good'}, '✓ '+tr('Total 100%. Good plan!','Összesen 100%. Jó terv!')) : h('b',{class:'badc'}, tr(`Total ${tot}%. Make it 100%.`,`Összesen ${tot}%. Legyen 100%.`))); };
    const wrap = box(l0); Object.keys(vals).forEach(k=>{ const r=h('input',{type:'range',min:0,max:100,step:5,value:vals[k],'aria-label':labels[k],oninput:e=>{ vals[k]=+e.target.value; draw(); }}); sl[k]=r; wrap.append(h('label',{class:'v54-l'}, labels[k], r)); });
    const items = [['bus ticket','need'],['new game','want'],['school lunch','need'],['sweets','want'],['birthday gift for a friend','want'],['winter gloves','need']];
    const q = h('div',{class:'v54-chips'}); const f2 = fb();
    items.forEach(([it,ans])=>{ const b1=btn(tr('Need','Szükséglet'),()=>{ f2.textContent = it+': '+(ans==='need'?'✓ ':'✗ ')+tr(ans==='need'?'a need':'a want', ans==='need'?'szükséglet':'vágy'); }); const b2=btn(tr('Want','Vágy'),()=>{ f2.textContent = it+': '+(ans==='want'?'✓ ':'✗ ')+tr(ans==='need'?'a need':'a want', ans==='need'?'szükséglet':'vágy'); }); q.append(h('span',{class:'chip'}, it+' ', b1, b2)); });
    a.oninput=draw; draw(); wrap.append(out, f, h('h4',{}, tr('Needs or wants?','Szükséglet vagy vágy?')), q, f2, h('p',{class:'meta'}, tr('Play money only. This is practice, not financial advice.','Csak játékpénz. Ez gyakorlás, nem pénzügyi tanács.'))); el.append(wrap);
  });

  /* B-SCI-01 */
  reg('v54-ramp', (el) => {
    const rows = [1,2,3].map(k=>{ const [l,i]=num(tr('Trial ','Próba ')+k+' (s)', ['2.4','2.6','2.5'][k-1], {step:'0.1',min:0}); return [l,i]; });
    const rowsB = [1,2,3].map(k=>{ const [l,i]=num(tr('Trial ','Próba ')+k+' (s)', ['1.9','2.0','2.1'][k-1], {step:'0.1',min:0}); return [l,i]; });
    const vars = [['size',tr('car size','autó mérete')],['height',tr('ramp height','rámpa magassága')],['surface',tr('surface','felület')],['push',tr('push at the start','lökés az elején')]];
    const ch = vars.map(([k,lab])=>{ const c=h('input',{type:'checkbox'}); if(k==='size') c.checked=true; return [c,lab]; });
    const out = h('div',{class:'v54-bars'}); const f = fb();
    const mean = arr => { const v=arr.map(([,i])=>+i.value).filter(x=>x>0); return v.length? v.reduce((a,b)=>a+b,0)/v.length : 0; };
    const calc = () => { const a=mean(rows), b=mean(rowsB), mx=Math.max(a,b,0.1); out.innerHTML=''; [[tr('Small car','Kis autó'),a,'#2b7de9'],[tr('Big car','Nagy autó'),b,'#e9632b']].forEach(([lab,v,col])=>out.append(h('div',{class:'v54-bar'}, h('span',{},lab), h('i',{style:`width:${Math.max(2,v/mx*100)}%;background:${col}`}), h('b',{}, v.toFixed(2)+' s'))));
      const changed = ch.filter(([c])=>c.checked).length; f.innerHTML=''; f.append(changed===1 ? h('div',{class:'good'}, '✓ '+tr('Fair test: you changed only one thing.','Igazságos kísérlet: csak egy dolgot változtattál.')) : h('div',{class:'badc'}, '⚠ '+tr('Change only ONE thing, or the test is not fair.','Csak EGY dolgot változtass, különben nem igazságos a kísérlet.')), h('div',{}, tr('Difference of the means: ','Az átlagok különbsége: ')+Math.abs(a-b).toFixed(2)+' s')); };
    [...rows,...rowsB].forEach(([,i])=>i.addEventListener('input',calc)); ch.forEach(([c])=>c.addEventListener('change',calc)); calc();
    el.append(box(h('div',{class:'v54-grid2'}, h('div',{}, h('b',{},tr('Small car','Kis autó')), rows.map(r=>r[0])), h('div',{}, h('b',{},tr('Big car','Nagy autó')), rowsB.map(r=>r[0]))), out, h('div',{class:'meta'}, tr('What did you change?','Mit változtattál?')), h('div',{class:'v54-chips'}, ch.map(([c,lab])=>h('label',{class:'chip'}, c, ' '+lab))), f));
  });

  /* B-SCI-02 */
  reg('v54-scale', (el) => {
    const Q = [['A pencil is 15 … long.','cm',['cm','kg','litres']],['A bottle holds 1.5 … of water.','litres',['metres','litres','grams']],['A bag of flour weighs 1 … .','kg',['kg','cm','seconds']],['The classroom is 8 … wide.','m',['km','m','ml']],['An ant is about 5 … long.','mm',['mm','m','km']]];
    const list = h('div',{}); let ok=0, n=0; const sc = h('b',{}, '0 / 0');
    Q.forEach(([s,a,opts])=>{ const f=fb(); list.append(h('div',{class:'v54-q'}, h('div',{}, s), h('div',{class:'row'}, opts.map(o=>btn(o,()=>{ if (f.dataset.done) return; f.dataset.done=1; n++; if(o===a){ok++; f.innerHTML='<span class="good">✓</span>';} else f.innerHTML='<span class="badc">✗</span> '+a; sc.textContent=ok+' / '+n; }))), f)); });
    const conv = h('div',{}); const [lc,ci]=num(tr('Centimetres','Centiméter'),150,{min:0}); const r=h('div',{class:'note'});
    const cv=()=>{ const v=+ci.value||0; r.textContent = `${v} cm = ${(v/100).toFixed(2)} m = ${(v*10).toFixed(0)} mm`; }; ci.oninput=cv; cv(); conv.append(lc, r);
    el.append(box(h('h4',{}, tr('Choose the right unit','Válaszd ki a jó mértékegységet')), list, h('p',{}, tr('Score: ','Pontszám: '), sc), h('h4',{}, tr('Unit converter','Átváltó')), conv, h('p',{class:'meta'}, tr('Always write the unit next to the number.','Mindig írd a szám mellé a mértékegységet.'))));
  });

  /* B-STORY-01 */
  reg('v54-story', (el) => {
    const D = {hero:['a shy inventor','a brave baker','a lost robot','a young map-maker','a clever fox','an old lighthouse keeper','a curious scientist','a quiet gardener'], place:['in a mountain village','on a stormy island','under a busy city','in a forest school','on a flying ship','in a desert market','beside a frozen lake','inside a giant library'], prob:['the bridge is broken','the lights go out','a storm is coming','the map is wrong','the water is disappearing','a friend is trapped','the machine will not start','nobody can understand the stranger']};
    const pick = a => a[Math.floor(Math.random()*a.length)]; const card = h('div',{class:'v54-card'}); let cur = {};
    const shuffle = () => { cur = {hero:pick(D.hero), place:pick(D.place), prob:pick(D.prob)}; card.innerHTML=''; card.append(h('p',{}, '🦸 ', h('b',{}, cur.hero)), h('p',{}, '🗺 ', h('b',{}, cur.place)), h('p',{}, '⚡ ', h('b',{}, cur.prob))); };
    const [lt,ta]=field(tr('Your first sentences','Az első mondataid'),{rows:3,placeholder:'Once there was …'}); const wc=h('span',{class:'meta'}, '0 '+tr('words','szó')); const f=fb();
    ta.oninput=()=>{ wc.textContent = (ta.value.trim()? ta.value.trim().split(/\s+/).length : 0)+' '+tr('words','szó'); };
    shuffle(); el.append(box(card, h('p',{}, btn('🔀 '+tr('Shuffle','Keverés'), shuffle), ' ', btn('🔊 '+tr('Hear a model','Minta meghallgatása'),()=>{ const M=['Once there was a clever fox in a forest school. One day, the bridge is broken.','Once there was a shy inventor in a mountain village. One day, the lights go out.','Once there was a young map-maker on a stormy island. One day, a storm is coming.']; const m=M[Math.floor(Math.random()*M.length)]; f.textContent='🔊 '+m; say(m); })), lt, wc, h('p',{}, btn('📋 '+tr('Copy my story','Történet másolása'),()=>copy(ta.value, f))), f));
  });

  /* B-STORY-02 */
  reg('v54-panels', (el) => {
    const feel = ['surprised','worried','excited','confused','proud','relieved','angry','shy'];
    const names = [tr('1 · Beginning','1 · Kezdet'), tr('2 · Problem','2 · Probléma'), tr('3 · Solution','3 · Megoldás')];
    const P = names.map(n=>{ const [l1,pic]=field(tr('Picture note','Képjegyzet'),{placeholder:tr('Two friends at the bus stop','Két barát a buszmegállóban')}); const [l2,b1]=field(tr('Speech bubble (max 8 words)','Szövegbuborék (max. 8 szó)')); const fw=h('b',{}, ''); const w=h('span',{class:'meta'}); b1.oninput=()=>{ const c=b1.value.trim()? b1.value.trim().split(/\s+/).length:0; w.textContent = c>8 ? '⚠ '+c+tr(' words: make it shorter',' szó: rövidítsd') : c+' / 8'; }; return {n, pic, b1, fw, el:h('div',{class:'v54-panel'}, h('h4',{}, n), l1, l2, w, h('p',{}, btn('🎭 '+tr('Feeling','Érzés'),()=>{ fw.textContent = feel[Math.floor(Math.random()*feel.length)]; }), ' ', fw))}; });
    const f = fb(); el.append(box(h('div',{class:'v54-panels'}, P.map(p=>p.el)), h('p',{}, btn('📋 '+tr('Copy storyboard','Forgatókönyv másolása'),()=>copy(P.map(p=>`${p.n}\nPicture: ${p.pic.value}\nFeeling: ${p.fw.textContent}\nBubble: ${p.b1.value}`).join('\n\n'), f))), f, h('p',{class:'meta'}, tr('Draw the pictures on paper. This tool only plans.','A képeket papíron rajzold meg. Ez az eszköz csak tervez.'))));
  });

  /* B-AI-01 */
  reg('v54-prompt', (el) => {
    const [l0,v]=field(tr('Your vague prompt','A homályos kérésed'),{value:'tell me about space'});
    const parts = [['role',tr('Role','Szerep'),'You are a friendly science teacher.'],['task',tr('Task','Feladat'),'Explain how the Moon changes shape.'],['details',tr('Details','Részletek'),'I am 12 and my English is A2. Use simple words.'],['format',tr('Format','Formátum'),'Answer in 5 short bullet points and one example.']];
    const ins = parts.map(([k,lab,ph])=>{ const c=h('input',{type:'checkbox'}); const t=h('input',{class:'v53-input',value:ph,'aria-label':lab}); return {k,lab,c,t}; });
    const pre = h('pre',{class:'v54-pre'}); const f = fb();
    const draw = () => { const on = ins.filter(x=>x.c.checked); pre.textContent = on.length ? on.map(x=>x.t.value).join(' ') : v.value; f.textContent = tr(`Checklist: ${on.length}/4. `,`Ellenőrzőlista: ${on.length}/4. `) + (on.length===4 ? tr('Clear prompt! Now check the answer with a second source.','Világos kérés! Most ellenőrizd a választ egy második forrásból.') : tr('Add more boxes to make it clearer.','Pipálj be többet, hogy világosabb legyen.')); };
    ins.forEach(x=>{ x.c.onchange=draw; x.t.oninput=draw; }); v.oninput=draw; draw();
    el.append(box(l0, ins.map(x=>h('label',{class:'v54-row'}, x.c, ' ', h('b',{}, x.lab+': '), x.t)), h('div',{class:'meta'}, tr('Improved prompt:','Javított kérés:')), pre, f, h('p',{class:'meta'}, tr('No AI is called. This only builds the text.','Nincs MI-hívás. Ez csak a szöveget építi.'))));
  });

  /* B-AI-02 */
  reg('v54-poster', (el) => {
    const F = [['subject',tr('Subject','Téma'),'a hot-air balloon over green hills'],['style',tr('Style','Stílus'),'warm watercolour'],['aud',tr('Audience','Közönség'),'families at a town festival'],['text',tr('Text on poster','Szöveg a poszteren'),'Sky Day, Saturday 10:00']];
    const ins = F.map(([k,lab,ph])=>field(lab,{value:ph}));
    const [ln,nm]=field(tr('Your first name or initials','Keresztneved vagy monogramod'),{value:''});
    const src = h('select',{'aria-label':'Image source'}, [['drawn by me',tr('drawn by me','én rajzoltam')],['generated with a school-approved AI tool',tr('generated with a school-approved AI tool','iskola által engedélyezett MI-eszközzel készült')],['from a free image source (linked)',tr('from a free image source (linked)','ingyenes képforrásból (linkkel)')]].map(([v,t])=>h('option',{value:v},t)));
    const cb = h('input',{type:'checkbox'}); const pre=h('pre',{class:'v54-pre'}); const f=fb();
    const draw = () => { const [s,st,au,tx] = ins.map(x=>x[1].value); pre.textContent = `Create a poster of ${s}, in a ${st} style, for ${au}. Leave space for the text: "${tx}".\n\nCredit: Made by ${nm.value||'[name]'}. Images: ${src.value}.`; f.innerHTML=''; f.append(cb.checked ? h('span',{class:'good'}, '✓ '+tr('Ready to make, with an honest credit line.','Kész, őszinte forrásmegjelöléssel.')) : h('span',{class:'badc'}, tr('Tick the box before you start.','Pipáld be a négyzetet, mielőtt elkezded.'))); };
    [...ins.map(x=>x[1]), nm].forEach(i=>i.addEventListener('input',draw)); src.onchange=draw; cb.onchange=draw; draw();
    el.append(box(h('div',{class:'v54-grid2'}, ins.map(x=>x[0])), ln, h('label',{class:'v54-l'}, tr('Images','Képek'), src), h('label',{}, cb, ' '+tr("I did not use a classmate's photo or someone else's art without permission.",'Nem használtam osztálytárs fotóját vagy más munkáját engedély nélkül.')), pre, f, h('p',{}, btn('📋 '+tr('Copy brief','Leírás másolása'),()=>copy(pre.textContent, f)))));
  });

  /* Long text sections: show the first part, rest in an expandable "Read more" (V5.4 text-wall fix) */
  AP.v54Expand = function(bodyEl){ const t = bodyEl.textContent; if (t.length < 420) return; const cut = t.lastIndexOf('. ', 260); if (cut < 120) return;
    bodyEl.textContent = t.slice(0, cut+1); const d = h('details',{class:'v54-more'}, h('summary',{}, tr('Read more','Tovább')), h('div',{}, t.slice(cut+2))); bodyEl.after(d); };
  /* "Choose your level" sections: level buttons instead of one long line */
  AP.register('v54-levels', (el, {levels}) => { const out = h('div',{class:'v54-lvout','aria-live':'polite'}); const keys = Object.keys(levels||{});
    let mine = null; try { mine = localStorage.getItem('angolon.level'); } catch(e){}
    const show = k => { out.innerHTML=''; out.append(h('b',{}, k+': '), levels[k]); bs.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.k===k))); };
    const bs = keys.map(k=>{ const b=h('button',{class:'chip',type:'button','data-k':k,onclick:()=>show(k)}, k); return b; });
    el.append(h('div',{class:'v54-lv'}, bs), out); show(keys.includes(mine)? mine : keys[Math.min(1,keys.length-1)]); });
})();
