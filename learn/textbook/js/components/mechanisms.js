/* Mechanism simulations (SVG, no libraries): gear-sim, lever-sim, thread-demo, hinge-demo, ruler-trainer */
(function(){
const {h} = AP; const NS='http://www.w3.org/2000/svg';
const S=(tag,attrs={})=>{const e=document.createElementNS(NS,tag); for(const[k,v] of Object.entries(attrs)) e.setAttribute(k,v); return e;};
function gearPath(teeth, r){ const ra=r+6, rf=r-6; let d=''; for(let i=0;i<teeth;i++){ const a=i*2*Math.PI/teeth, w=Math.PI/teeth;
  const pts=[[rf,a-w*0.55],[ra,a-w*0.25],[ra,a+w*0.25],[rf,a+w*0.55]]; pts.forEach(([rr,aa],k)=>{ d+=(i===0&&k===0?'M':'L')+(rr*Math.cos(aa)).toFixed(1)+','+(rr*Math.sin(aa)).toFixed(1); }); } return d+'Z'; }
AP.register('gear-sim', (el, {a=40,b=20}) => {
  let ta=a, tb=b, ang=0, run=true;
  const svg=S('svg',{viewBox:'0 0 640 300',width:'100%'}); const g1=S('g'), g2=S('g');
  const p1=S('path',{fill:'#e9632b',stroke:'#7a2e0e','stroke-width':2}), p2=S('path',{fill:'#2b7de9',stroke:'#0e3b7a','stroke-width':2});
  const m1=S('circle',{r:7,fill:'#fff'}), m2=S('circle',{r:7,fill:'#fff'}); g1.append(p1,m1,S('circle',{r:8,fill:'#333'})); g2.append(p2,m2,S('circle',{r:8,fill:'#333'}));
  const chain1=S('line',{stroke:'#444','stroke-width':4,'stroke-dasharray':'8 5'}), chain2=S('line',{stroke:'#444','stroke-width':4,'stroke-dasharray':'8 5'});
  svg.append(chain1,chain2,g1,g2);
  const ratio=h('b',{style:'font-size:1.4rem'}), expl=h('p',{}); const cnt=h('span',{class:'meta'});
  const sa=h('input',{type:'range',min:22,max:52,value:ta}), sb=h('input',{type:'range',min:11,max:34,value:tb});
  let turnsA=0;
  function layout(){ const r1=ta*2.4, r2=tb*2.4; const cx1=40+r1+10, cx2=600-r2-10;
    p1.setAttribute('d',gearPath(ta,r1)); p2.setAttribute('d',gearPath(tb,r2)); m1.setAttribute('cx',r1*0.6); m2.setAttribute('cx',r2*0.6);
    g1.dataset.cx=cx1; g2.dataset.cx=cx2; chain1.setAttribute('x1',cx1);chain1.setAttribute('y1',150-r1);chain1.setAttribute('x2',cx2);chain1.setAttribute('y2',150-r2);
    chain2.setAttribute('x1',cx1);chain2.setAttribute('y1',150+r1);chain2.setAttribute('x2',cx2);chain2.setAttribute('y2',150+r2);
    const R=(ta/tb); ratio.textContent=ta+' : '+tb+'  →  ratio '+R.toFixed(2);
    expl.textContent = R>1.6? 'High gear: the wheel turns '+R.toFixed(1)+' times for each pedal turn. Fast on flat roads, but hard to push.' : R<1.1? 'Low gear: easy pedalling — perfect for climbing hills, but slow.' : 'Middle gear: a good balance for everyday riding.'; }
  function frame(){ if(!el.isConnected) return; if(run){ ang+=0.02; } const angB=ang*ta/tb;
    g1.setAttribute('transform',`translate(${g1.dataset.cx},150) rotate(${ang*180/Math.PI})`); g2.setAttribute('transform',`translate(${g2.dataset.cx},150) rotate(${angB*180/Math.PI})`);
    chain1.setAttribute('stroke-dashoffset',-ang*ta*2.4); chain2.setAttribute('stroke-dashoffset',ang*ta*2.4);
    cnt.textContent='Front turns: '+(ang/(2*Math.PI)).toFixed(1)+' · Rear turns: '+(angB/(2*Math.PI)).toFixed(1); requestAnimationFrame(frame); }
  sa.oninput=()=>{ta=+sa.value;layout();}; sb.oninput=()=>{tb=+sb.value;layout();};
  el.append(svg, h('div',{class:'row'}, h('label',{style:'flex:1'},'Front chainring teeth', sa), h('label',{style:'flex:1'},'Rear cog teeth', sb)), h('div',{class:'row'}, ratio, h('button',{class:'btn small alt',onclick:()=>{run=!run;}},'⏯ pause'), h('button',{class:'btn small alt',onclick:()=>{ang=0;}},'↺ reset'), cnt), expl);
  layout(); requestAnimationFrame(frame);
});
AP.register('lever-sim', (el) => {
  // beam with 15 holes; fulcrum index f; weights: left (pos,count), right (pos,count)
  let f=7, L={p:3,n:2}, R={p:10,n:1};
  const svg=S('svg',{viewBox:'0 0 640 260',width:'100%'}); const beam=S('g'); svg.append(beam);
  const fulc=S('polygon',{fill:'#555'}); svg.append(fulc); const msg=h('p',{});
  function draw(){ const x=i=>40+i*40; const tl=L.n*(f-L.p), tr=R.n*(R.p-f); const diff=tr-tl; const tilt=Math.max(-12,Math.min(12,diff*2));
    beam.innerHTML=''; beam.setAttribute('transform',`rotate(${tilt},${x(f)},150)`);
    beam.append(S('rect',{x:20,y:140,width:600,height:14,rx:4,fill:'#d4a017'})); for(let i=0;i<15;i++) beam.append(S('circle',{cx:x(i),cy:147,r:4,fill:'#7a5b00'}));
    for(const [W,c] of [[L,'#e9632b'],[R,'#2b7de9']]) for(let k=0;k<W.n;k++) beam.append(S('rect',{x:x(W.p)-14,y:110-k*30,width:28,height:28,rx:5,fill:c}));
    fulc.setAttribute('points',`${x(f)},156 ${x(f)-24},210 ${x(f)+24},210`);
    msg.innerHTML = `Left: ${L.n} × ${f-L.p} = <b>${tl}</b> &nbsp; Right: ${R.n} × ${R.p-f} = <b>${tr}</b> → ` + (diff===0? '<span class="good">Balanced! ⚖️</span>' : (diff>0?'<span class="badc">Right side goes down</span>':'<span class="badc">Left side goes down</span>')); }
  const ctl=(label,get,set,min,max)=>{ const i=h('input',{type:'range',min,max,value:get()}); i.oninput=()=>{set(+i.value);draw();}; return h('label',{style:'flex:1;min-width:140px'},label,i); };
  el.append(svg, h('div',{class:'row'}, ctl('Fulcrum position',()=>f,v=>{f=v;L.p=Math.min(L.p,f-1);R.p=Math.max(R.p,f+1);},2,12), ctl('Left weight position',()=>L.p,v=>L.p=Math.min(v,f-1),0,13), ctl('Left weights',()=>L.n,v=>L.n=v,1,4), ctl('Right weight position',()=>R.p,v=>R.p=Math.max(v,f+1),1,14), ctl('Right weights',()=>R.n,v=>R.n=v,1,4)), msg);
  draw();
});
AP.register('thread-demo', (el) => {
  let turns=0; const svg=S('svg',{viewBox:'0 0 640 200',width:'100%'}); const g=S('g'); svg.append(g);
  const info=h('p',{});
  function draw(){ g.innerHTML=''; g.append(S('rect',{x:40,y:70,width:60,height:60,fill:'#777',rx:4}));
    for(let i=0;i<26;i++){ const x=100+i*18; g.append(S('rect',{x,y:80,width:18,height:40,fill:'#aaa'})); g.append(S('line',{x1:x+((turns*18)%18),y1:80,x2:x+9+((turns*18)%18),y2:120,stroke:'#555','stroke-width':3})); }
    const nx=560-turns*18; g.append(S('rect',{x:nx,y:60,width:40,height:80,fill:'#2b7de9',rx:6})); g.append(S('text',{x:nx+20,y:105,'text-anchor':'middle',fill:'#fff','font-size':16,'font-weight':700},'NUT'));
    info.innerHTML=`Turns: <b>${turns}</b> · Nut moved <b>${turns*4}</b> mm (pitch 4 mm) · ${turns>=22?'<span class="good">Snug! Stop tightening.</span>':''}`; }
  const cw=h('button',{class:'btn',onclick:()=>{ if(turns<22){turns++;draw();} }},'↻ Clockwise (tighten)');
  const ccw=h('button',{class:'btn alt',onclick:()=>{ if(turns>0){turns--;draw();} }},'↺ Anticlockwise (loosen)');
  el.append(svg,h('div',{class:'row'},cw,ccw),info, h('p',{class:'note'},'Righty-tighty, lefty-loosey: looking at the head of the bolt, clockwise tightens.')); draw();
});
AP.register('hinge-demo', (el) => {
  const svg=S('svg',{viewBox:'0 0 400 300',width:'100%'}); const door=S('rect',{x:200,y:60,width:160,height:12,fill:'#d4a017',rx:3});
  svg.append(S('rect',{x:40,y:60,width:160,height:12,fill:'#888'}), door, S('circle',{cx:200,cy:66,r:9,fill:'#2b7de9'}), S('text',{x:200,y:50,'text-anchor':'middle','font-size':14},'pin'));
  const arc=S('path',{fill:'none',stroke:'#e9632b','stroke-width':3}); svg.append(arc); const lab=h('b',{});
  const r=h('input',{type:'range',min:0,max:180,value:0}); r.oninput=()=>{ const a=+r.value; door.setAttribute('transform',`rotate(${a},200,66)`);
    const rad=a*Math.PI/180; arc.setAttribute('d',`M 260 66 A 60 60 0 ${a>180?1:0} 1 ${200+60*Math.cos(rad)} ${66+60*Math.sin(rad)}`); lab.textContent=a+'°'+(a>=95&&a<=110?' — typical cupboard maximum':''); };
  el.append(svg, h('label',{},'Open the door', r), lab); r.oninput();
});
AP.register('ruler-trainer', (el) => {
  let target=0, streak=0; const svg=S('svg',{viewBox:'0 0 640 140',width:'100%'}); const inp=h('input',{type:'number',step:'1',placeholder:'mm',style:'width:110px'}); const fb=h('span',{});
  function draw(){ svg.innerHTML=''; svg.append(S('rect',{x:20,y:30,width:600,height:70,fill:'#fff6cc',stroke:'#b39500'}));
    for(let mm=0;mm<=100;mm++){ const x=20+mm*6; const len=mm%10===0?34:mm%5===0?24:14; svg.append(S('line',{x1:x,y1:30,x2:x,y2:30+len,stroke:'#333'})); if(mm%10===0){ const t=S('text',{x,y:88,'text-anchor':'middle','font-size':13}); t.textContent=mm/10; svg.append(t);} }
    const t=S('text',{x:600,y:120,'font-size':12,'text-anchor':'end'}); t.textContent='cm'; svg.append(t);
    svg.append(S('line',{x1:20+target*6,y1:20,x2:20+target*6,y2:110,stroke:'#d63c3c','stroke-width':3})); svg.append(S('rect',{x:20,y:105,width:target*6,height:8,fill:'#2b7de9'})); }
  const next=()=>{ target=5+Math.floor(Math.random()*93); inp.value=''; draw(); };
  const check=()=>{ const v=parseFloat(inp.value); if(v===target){ streak++; fb.innerHTML='<span class="good">✓ '+target+' mm = '+(target/10)+' cm. Streak '+streak+'</span>'; setTimeout(next,900);} else { streak=0; fb.innerHTML='<span class="badc">✗ Look again: count the long lines (cm) then the small lines (mm).</span>'; } };
  inp.onkeydown=e=>{ if(e.key==='Enter') check(); };
  el.append(svg, h('div',{class:'row'}, h('span',{},'The blue bar is how long? '), inp, h('button',{class:'btn',onclick:check},'Check'), h('button',{class:'btn alt',onclick:next},'New'), fb)); next();
});
})();
