/* Small DOM helpers + component registry. Components: AP.components[name] = (mountEl, props, ctx) => void */
(function(){
  AP.components = {};
  AP.register = (name, fn) => { AP.components[name] = fn; };
  AP.h = (tag, attrs={}, ...kids) => { const e = document.createElement(tag);
    for (const [k,v] of Object.entries(attrs||{})) { if (k==='class') e.className=v; else if (k==='html') e.innerHTML=v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v!==false && v!=null) e.setAttribute(k, v===true?'':v); }
    for (const k of kids.flat()) if (k!=null) e.append(k.nodeType ? k : document.createTextNode(k)); return e; };
  AP.esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  AP.playBtn = (src, text, title) => { const ok = !AP.audio || !AP.audio.has || AP.audio.has(src, text); const b = AP.h('button',{class:'play'+(ok?'':' soon'),'aria-label':ok?'Listen':'Audio coming soon',title:ok?'Listen':'Audio coming soon / Hang hamarosan'}, ok?'▶':'🔇'); b.dataset.src = src||''; b.onclick = (e)=>{ e.stopPropagation(); AP.audio.play(src, text, title); }; return b; };
  AP.state = { get(k, d){ try { return JSON.parse(localStorage.getItem('ap.'+k)) ?? d; } catch(e){ return d; } }, set(k, v){ localStorage.setItem('ap.'+k, JSON.stringify(v)); } };
  AP.mount = (name, el, props, ctx) => { const c = AP.components[name]; if (!c) { el.append(AP.h('p',{class:'note'},'Component "'+name+'" not found.')); return; } try { c(el, props||{}, ctx||{}); } catch(e) { console.error(e); el.append(AP.h('p',{class:'badc'},'Component error: '+e.message)); } };
  AP.pathway = id => (AP_DATA.curriculum.pathways.find(p=>p.id===id) || {});
  AP.tags = ids => ids.map(id => AP.h('span',{class:'tag',style:'background:'+AP.pathway(id).color}, id+' · '+AP.pathway(id).title));
})();
