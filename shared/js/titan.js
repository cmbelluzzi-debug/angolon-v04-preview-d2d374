/* TITAN, the AngolOn guide. SCRIPTED guidance (no AI service, no API key, no cost):
   - answers come from shared/js/titan-kb.js (intents, EN+HU) and data/site-index.js (lessons, places)
   - speech output: pre-rendered natural voice clips for every fixed answer (shared/js/titan-audio.js, built by
     tools/build_titan_voice.py: EN Kokoro am_onyx, HU Piper hu_HU-imre). Any text WITHOUT an approved clip is shown as TEXT ONLY –
     browser speechSynthesis is never used (AngolOn audio standard V5.4, Chris t236u/t237u). Microphone: browser speech recognition (input only) where offered
   - optional: if ANGOLON_CONFIG.external.titanAiEndpoint is set later, a real backend can be wired in askBackend()
   TITAN never claims to be a live AI. */
(function(){
  const A = window.Angolon; if (!A) return;
  const KB = window.TITAN_KB || {intents:[]};
  const IDX = window.ANGOLON_INDEX || {lessons:[], places:[]};
  let panel, log, input, speakOn = true;
  // natural voice clips (loaded lazily so pages stay light)
  (function(){ if (window.TITAN_AUDIO) return; const sc = document.createElement('script'); sc.src = A.root + 'shared/js/titan-audio.js'; document.head.append(sc); })();
  function fnv(s){ let h = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
  function clipFor(text){ return (window.TITAN_AUDIO || {})[fnv(A.lang() + '|' + text)] || null; }
  function say(text){ const clip = clipFor(text); if (clip) { A.play(A.root + clip, null); return true; } return false; /* text only – no browser voice */ }

  const norm = s => (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function score(q, words){ let s = 0; for (const w of words) if (q.includes(norm(w))) s += w.length > 4 ? 2 : 1; return s; }

  function answer(qRaw){
    const q = norm(qRaw), L = A.lang();
    let best = null, bs = 0;
    for (const it of KB.intents) { const s = score(q, it.keys); if (s > bs) { bs = s; best = it; } }
    // lesson search: words in question vs lesson keywords
    const hits = IDX.lessons.map(l => ({l, s: score(q, l.keywords)})).filter(x => x.s >= 2).sort((a,b)=>b.s-a.s).slice(0,3);
    if (best && bs >= 2) {
      const out = {text: best[L] || best.en, links: (best.links||[]).slice(), prompt: best.prompt ? (best.prompt[L]||best.prompt.en) : null};
      if (best.withLessons && hits.length) hits.forEach(h => out.links.push([h.l.title, h.l.href]));
      return out;
    }
    if (hits.length) return {text: A.t('titan.found'), links: hits.map(h => [h.l.title, h.l.href])};
    return {text: A.t('titan.unknown'), links: [['t:nav.test','test/'],['t:nav.levels','levels/'],['t:nav.lessons','learn/'],['t:nav.contact','about/#contact']]};
  }

  function add(who, text, links, prompt){
    const m = document.createElement('div'); m.className = 'titan-msg ' + who; m.textContent = text;
    if (links && links.length) {
      const d = document.createElement('div'); d.className = 'links';
      links.forEach(([label, href]) => { const a = document.createElement('a');
        a.textContent = label.startsWith('t:') ? A.t(label.slice(2)) : label;
        if (href.startsWith('ext:')) { const k = href.slice(4).split('.'); let v = (window.ANGOLON_CONFIG||{}).external||{}; k.forEach(x => v = v && v[x]); if (!v) return; href = v; }
        a.href = /^https?:/.test(href) ? href : A.href(href); if (/^https?:/.test(href)) { a.target='_blank'; a.rel='noopener'; } d.append(a); });
      m.append(d);
    }
    if (prompt) {
      const p = document.createElement('div'); p.className = 'prompt';
      p.innerHTML = `<b>${A.esc(A.t('titan.promptLabel'))}</b><div class="pt"></div>`; p.querySelector('.pt').textContent = prompt;
      const c = document.createElement('button'); c.className = 'btn btn-gold btn-small'; c.textContent = A.t('ui.copy'); c.style.marginTop='6px';
      c.onclick = () => A.copy(prompt, c); p.append(c); m.append(p);
    }
    log.append(m); log.scrollTop = log.scrollHeight;
    if (who === 'bot' && speakOn && !say(text)) { const n = document.createElement('div'); n.className = 'titan-textonly'; n.textContent = A.lang() === 'hu' ? '🔇 csak szöveg' : '🔇 text only'; n.style.cssText = 'font-size:12px;opacity:.7;margin-top:4px'; m.append(n); }
  }
  function ask(q){ if (!q.trim()) return; add('me', q); const r = answer(q); setTimeout(() => add('bot', r.text, r.links, r.prompt), 200); }

  function build(){
    const fab = document.createElement('button'); fab.className = 'titan-fab'; fab.id = 'titan-fab';
    fab.innerHTML = `<img src="${A.root}shared/img/titan.webp" alt=""><span data-i18n="titan.ask">Ask TITAN</span>`;
    panel = document.createElement('section'); panel.className = 'titan-panel'; panel.setAttribute('aria-label','TITAN');
    panel.innerHTML = `<div class="titan-top"><img src="${A.root}shared/img/titan.webp" alt="TITAN">
        <div class="t"><b>TITAN</b><small data-i18n="titan.role"></small></div>
        <button class="titan-x" data-act="voice" title="Voice on/off" aria-pressed="true">🔊</button>
        <button class="titan-x" data-act="close" aria-label="Close">✕</button></div>
      <div class="titan-log" aria-live="polite"></div>
      <div class="titan-sugg"></div>
      <form class="titan-in"><input type="text" data-i18n-attr="placeholder:titan.placeholder;aria-label:titan.placeholder">
        <button type="button" class="mic" title="Microphone">🎤</button><button type="submit" data-i18n="titan.send">Ask</button></form>
      <div class="titan-foot"><span data-i18n="titan.disclaimer"></span> <span data-i18n="titan.voiceLabel"></span></div>`;
    document.body.append(fab, panel);
    log = panel.querySelector('.titan-log'); input = panel.querySelector('input');
    fab.onclick = () => toggle(true);
    panel.querySelector('[data-act=close]').onclick = () => toggle(false);
    const vb = panel.querySelector('[data-act=voice]');
    vb.onclick = () => { speakOn = !speakOn; vb.textContent = speakOn ? '🔊' : '🔇'; vb.setAttribute('aria-pressed', speakOn); if (!speakOn) A.stop(); };
    panel.querySelector('form').onsubmit = e => { e.preventDefault(); ask(input.value); input.value=''; };
    const mic = panel.querySelector('.mic'); const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { mic.disabled = true; mic.title = A.t('titan.noMic'); mic.style.opacity=.4; }
    else mic.onclick = () => {
      const r = new SR(); r.lang = A.lang()==='hu' ? 'hu-HU' : 'en-GB'; r.interimResults = false;
      mic.classList.add('on'); r.onresult = e => { const t = e.results[0][0].transcript; input.value = t; ask(t); input.value=''; };
      r.onend = r.onerror = () => mic.classList.remove('on'); r.start();
    };
    A.apply(panel); A.apply(fab); renderSugg();
    window.addEventListener('angolon:lang', () => { renderSugg(); });
    document.querySelectorAll('[data-titan-ask]').forEach(b => b.addEventListener('click', () => { toggle(true); ask(b.dataset.titanAsk.startsWith('t:') ? A.t(b.dataset.titanAsk.slice(2)) : b.dataset.titanAsk); }));
    document.querySelectorAll('[data-titan-open]').forEach(b => b.addEventListener('click', () => toggle(true)));
  }
  function renderSugg(){
    const s = panel.querySelector('.titan-sugg'); s.innerHTML = '';
    const page = (KB.pageSuggestions||{})[A.page] || KB.pageSuggestions.home;
    page.forEach(k => { const b = document.createElement('button'); b.type='button'; b.textContent = A.t(k); b.onclick = () => ask(b.textContent); s.append(b); });
  }
  function toggle(open){
    panel.classList.toggle('open', open);
    if (open && !log.children.length) add('bot', A.t('titan.hello.' + (A.page in (KB.greet||{}) ? A.page : 'home')));
    if (open) input.focus(); else A.stop();
  }
  window.Angolon.titan = {open: () => toggle(true), ask, answer};
  window.addEventListener('angolon:ready', build);
  if (document.querySelector('.ag-header')) build();
})();
