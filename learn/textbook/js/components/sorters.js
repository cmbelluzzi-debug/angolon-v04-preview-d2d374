/* Sorting/matching engines + data: ai-sorter, format-sorter, trouble-matcher; hotspot engine: hazard-spotter, parts-explorer */
(function(){
const {h} = AP;
function sorter(el, items, bins, intro){
  let sel=null; const pool=h('div',{}), fb=h('p',{}); let correct=0;
  const binEls=bins.map(b=>{ const box=h('div',{class:'bin'}, h('h4',{},b)); box.onclick=()=>{ if(!sel) return; const it=sel.item; if(it.bin===b){ correct++; sel.el.remove(); box.append(h('div',{class:'drag',style:'border-color:var(--ok)'},it.text)); fb.innerHTML='<span class="good">✓</span> '+AP.esc(it.why||''); if(correct===items.length) fb.innerHTML+=' <b>All sorted! 🎉</b>'; } else { fb.innerHTML='<span class="badc">✗ Try another box.</span>'; } sel.el.classList.remove('sel'); sel=null; }; return box; });
  items.slice().sort(()=>Math.random()-.5).forEach(it=>{ const d=h('span',{class:'drag'},it.text); d.onclick=()=>{ if(sel) sel.el.classList.remove('sel'); sel={el:d,item:it}; d.classList.add('sel'); }; pool.append(d); });
  el.append(h('p',{class:'note'},intro||'Tap an item, then tap the box it belongs in.'), pool, h('div',{class:'row',style:'align-items:stretch;margin-top:10px'}, binEls), fb);
}
AP.register('ai-sorter', el => sorter(el, [
 {text:'Ask AI to explain gear ratios in simple English',bin:'Good use',why:'Explaining is a strength — then check it.'},
 {text:'Type your home address so AI can plan a route',bin:'Risky',why:'Never share private information.'},
 {text:'Copy the AI answer as your homework without reading it',bin:'Risky',why:'You stop learning and AI can be wrong.'},
 {text:'Ask AI for 5 vocabulary quiz questions, then check them',bin:'Good use',why:'Practice + checking.'},
 {text:'Upload a classmate\'s photo or voice recording',bin:'Risky',why:'Other people\'s data needs their permission — and never in school projects.'},
 {text:'Ask AI to find mistakes in your English paragraph',bin:'Good use',why:'Feedback helps — you decide what to change.'},
 {text:'Believe a fact because the AI sounded sure',bin:'Risky',why:'Check a reliable source.'},
 {text:'Write "I used AI to help with ideas" on your poster',bin:'Good use',why:'Credit is honest.'}], ['Good use','Risky']));
AP.register('format-sorter', el => sorter(el, [
 {text:'.STL',bin:'Shape for printing',why:'Triangles only, no colour or units.'},{text:'.3MF',bin:'Shape for printing',why:'Shape + colours + settings — Bambu Studio projects.'},
 {text:'.GLB',bin:'Games and 3D viewers',why:'Textures, animation — used in TITAN Awakens.'},{text:'.OBJ',bin:'Games and 3D viewers',why:'Common exchange format for meshes.'},
 {text:'.SCAD',bin:'Editable design source',why:'Change numbers to change the model.'},{text:'.STEP',bin:'Editable design source',why:'Engineering CAD exchange.'},
 {text:'.gcode / .gcode.3mf',bin:'Printer instructions',why:'Made by the slicer for one printer.'}], ['Shape for printing','Games and 3D viewers','Editable design source','Printer instructions']));
AP.register('trouble-matcher', el => sorter(el, [
 {text:'Spaghetti mess in the middle of the print',bin:'Plate / adhesion',why:'Print came loose: clean the plate (warm water + dish soap for textured PEI), check plate type.'},
 {text:'Corners lift up',bin:'Plate / adhesion',why:'Warping: clean plate, use brim, avoid drafts.'},
 {text:'Thin hairs between parts',bin:'Filament / temperature',why:'Stringing: dry the filament; check temperature preset.'},
 {text:'Gaps and missing lines',bin:'Nozzle / extrusion',why:'Under-extrusion: check filament path, nozzle clog (cold pull, adults).'},
 {text:'Clicking extruder, no plastic',bin:'Nozzle / extrusion',why:'Possible clog — adult follows the official cold-pull guide.'},
 {text:'Droopy underside of an arch',bin:'Settings / design',why:'Overhang: add supports or reorient.'},
 {text:'Rough, ribbed walls after many ABS prints',bin:'Machine maintenance',why:'Clean the X-axis carbon rods with IPA (never grease) — wiki.'},
 {text:'Text is blurry and tiny details melt',bin:'Settings / design',why:'Use thinner layers, bigger text, slower small features.'}], ['Plate / adhesion','Filament / temperature','Nozzle / extrusion','Settings / design','Machine maintenance']));
// Printer schematic (generic enclosed CoreXY printer, P1S-like layout; not an official drawing)
const PRINTER_SVG = `<svg viewBox="0 0 420 380" width="100%" style="max-width:520px"><rect x="20" y="20" width="300" height="330" rx="14" fill="#2b2f3a"/><rect x="40" y="40" width="260" height="270" rx="6" fill="#cfe7ff" opacity=".35"/>
<rect x="60" y="70" width="220" height="10" fill="#9aa"/><rect id="th" x="140" y="58" width="56" height="44" rx="6" fill="#e9632b"/><polygon points="160,102 176,102 168,116" fill="#777"/>
<rect x="70" y="250" width="200" height="12" fill="#666"/><rect x="66" y="238" width="208" height="12" fill="#1a1a1a"/><rect x="150" y="214" width="40" height="24" fill="#2b7de9"/>
<rect x="30" y="320" width="120" height="22" rx="4" fill="#111"/><rect x="330" y="40" width="80" height="120" rx="8" fill="#555"/><circle cx="350" cy="80" r="14" fill="#e74c3c"/><circle cx="390" cy="80" r="14" fill="#2ecc71"/><circle cx="350" cy="125" r="14" fill="#3498db"/><circle cx="390" cy="125" r="14" fill="#f1c40f"/>
<path d="M330 70 C 300 30, 220 30, 196 62" stroke="#ccc" stroke-width="3" fill="none"/><rect x="250" y="40" width="40" height="18" fill="#333"/><circle cx="58" cy="52" r="7" fill="#9cf"/></svg>`;
function hotspots(el, spots, title){
  const wrap=h('div',{style:'position:relative;max-width:520px'}); wrap.innerHTML=PRINTER_SVG; const info=h('div',{class:'card'},'Tap a dot.'); let found=new Set();
  spots.forEach(s=>{ const b=h('button',{title:s.name,style:`position:absolute;left:${s.x}%;top:${s.y}%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;border:3px solid #fff;background:${s.color||'#ff8a00'};cursor:pointer;font-weight:800;color:#fff`},'!'); b.onclick=()=>{ found.add(s.name); b.style.background='#1e9e5a'; info.innerHTML=''; info.append(h('h3',{},s.name), h('p',{},s.text), h('p',{class:'meta'},'Found '+found.size+' / '+spots.length)); AP.audio.play(null, s.name+'. '+s.text, s.name); }; wrap.append(b); });
  el.append(h('div',{class:'row',style:'align-items:flex-start'}, wrap, h('div',{style:'flex:1;min-width:220px'}, info)));
}
AP.register('hazard-spotter', el => hotspots(el, [
 {name:'Hot nozzle',x:40,y:30,text:'Up to 300 °C. Never touch. Adults only, with heat-resistant gloves for maintenance.'},
 {name:'Heated bed',x:40,y:63,text:'Up to 100 °C. Wait until it is cool before removing prints.'},
 {name:'Fast moving tool head',x:58,y:16,text:'Moves very fast. Door closed while printing; hands out.'},
 {name:'Fumes and particles',x:68,y:13,text:'Melting plastic releases fumes and ultrafine particles. Ventilate the room; carbon filter helps but is not a guarantee.'},
 {name:'Electricity',x:20,y:87,text:'Power off and unplug before any maintenance.'},
 {name:'Filament path and AMS',x:88,y:27,text:'Moving parts and cutters inside the AMS. Adults load and unload.'}], 'Hazards'));
AP.register('parts-explorer', el => hotspots(el, [
 {name:'Tool head with hot end and nozzle',x:40,y:20,color:'#2b7de9',text:'Melts the filament and draws each layer. Standard nozzle: 0.4 mm stainless steel.'},
 {name:'Build plate',x:40,y:64,color:'#2b7de9',text:'The removable plate the print sticks to, heated up to 100 °C. Textured PEI is common.'},
 {name:'Gantry / X-axis (carbon rods)',x:22,y:20,color:'#2b7de9',text:'Rails that the tool head slides on. Cleaned with IPA, never greased.'},
 {name:'AMS — Automatic Material System',x:88,y:27,color:'#2b7de9',text:'Holds 4 spools and switches colours or materials automatically.'},
 {name:'PTFE tube',x:62,y:9,color:'#2b7de9',text:'The tube that guides filament from the AMS to the tool head.'},
 {name:'Screen and controls',x:20,y:87,color:'#2b7de9',text:'Start, pause, stop, temperatures, filament loading.'},
 {name:'Chamber camera',x:14,y:13,color:'#2b7de9',text:'Low-rate camera for monitoring and timelapses.'},
 {name:'Enclosure and carbon filter',x:70,y:13,color:'#2b7de9',text:'Keeps temperature stable; activated carbon filter reduces odours.'}], 'Parts'));
})();
