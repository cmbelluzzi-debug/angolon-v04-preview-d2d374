/* Audio (V5.4): plays shipped MP3 files only.
   Order: the lesson's own file -> the shared AUDIO ASSET REGISTRY (exact text match) -> "Audio coming soon".
   Browser speechSynthesis is never used (AngolOn audio standard, Chris t236u). */
(function(){
  const bar = () => document.getElementById('audiobar');
  const el = new Audio(); el.preload = 'none';
  let current = null, onEndCb = null;
  const HU = () => AP.lang && AP.lang()==='hu';
  const SOON = () => HU() ? 'Hang hamarosan' : 'Audio coming soon';
  function ui(title){ bar().classList.remove('hidden'); document.getElementById('ab-title').textContent = title || ''; }
  function setPlaying(p){ document.getElementById('ab-play').textContent = p ? '❚❚' : '▶'; document.querySelectorAll('.play').forEach(b=>b.classList.toggle('on', p && b.dataset.src===current)); }
  function soon(title){ setPlaying(false); ui((title && title!=='?' ? title+' — ' : '') + '🔇 ' + SOON()); }
  AP.audio = {
    resolve(src, text){ if (src) return src; const f = window.AngolonAudio && AngolonAudio.find(text, 'en'); return f ? '../../' + f : null; },
    play(src, text, title, onEnd){
      onEndCb = onEnd || null;
      if (!src && /^[A-Za-z]$/.test(String(text||'').trim())) return AP.audio.playSeq([{L:String(text).trim().toUpperCase()}], title, onEnd);
      if (!src) { const q = AP.audio.letterSeq(text); if (q) return AP.audio.playSeq(q, title, onEnd); }
      const s = AP.audio.resolve(src, text);
      if (current === s && s && !el.paused) { el.pause(); setPlaying(false); return; }
      current = s; ui(title);
      if (!s) return soon(title);
      el.src = s; el.playbackRate = parseFloat(document.getElementById('ab-rate').value) || 1;
      el.onerror = () => { if (src && text) { const r = AP.audio.resolve(null, text); if (r && r !== s) { current = r; el.src = r; el.play().then(()=>setPlaying(true)).catch(()=>soon(title)); return; } } soon(title); };
      el.play().then(()=>setPlaying(true)).catch(()=>soon(title));
    },
    /* V5.6: spelling = sequence of the dedicated letter-name clips (never TTS of "C-A-T"). files = array of site-root paths. */
    playSeq(files, title, onEnd){
      /* items: site-root file path (recorded clip) OR {L:'A'} = letter NAME spoken by the device voice (Chris's explicit exception V5.9: letters only, same settings as AngolOn Words: first en voice, rate .72, pitch 1.05). Must start inside the tap handler (iOS). */
      let i = 0; if (!files || !files.length) return soon(title); ui(title); current = null;
      const SS = window.speechSynthesis, hasSpeech = !!(SS && window.SpeechSynthesisUtterance);
      if (hasSpeech && files.some(f => f && f.L)) { try { SS.cancel(); } catch(e){} }
      const next = () => {
        if (i >= files.length) { setPlaying(false); onEnd && onEnd(); return; }
        const f = files[i++];
        if (f && f.L) { if (!hasSpeech) return soon(title); const u = new SpeechSynthesisUtterance(f.L); u.lang = 'en-US'; u.rate = .72; u.pitch = 1.05; const v = SS.getVoices().find(x => /^en[-_]/i.test(x.lang)); if (v) u.voice = v; u.onend = () => setTimeout(next, 280); u.onerror = () => soon(title); setPlaying(true); SS.speak(u); return; }
        el.src = '../../' + f; el.onended = () => setTimeout(next, 280); el.onerror = () => soon(title); el.play().then(()=>setPlaying(true)).catch(()=>soon(title));
      };
      next();
    },
    /* spelling sequences: "A, N, N, A" or "tom, dot, green, at, o r g": single letters -> letter clips, other words -> registered word clips; null if any token has no clip */
    letterSeq(text){ const t = String(text||'').trim(); if (!/^[A-Za-z0-9]+(\s*,\s*[A-Za-z0-9 ]+)+$/.test(t)) return null; const m = window.ANGOLON_AUDIO||{}; const f = []; for (const part of t.split(/\s*,\s*/)) { const toks = /^([A-Za-z] )+[A-Za-z]$/.test(part) ? part.split(' ') : [part]; for (const k of toks) { const c = k.length===1 ? (/[A-Za-z]/.test(k) ? {L:k.toUpperCase()} : null) : m[AngolonAudio.fnv('en|'+k)]; if (!c) return null; f.push(c); } } return f.length>1 && /^[A-Za-z](\s*,\s*[A-Za-z])+$|,/.test(t) ? f : null; },

    has(src, text){ return !!(src || AP.audio.letterSeq(text) || AP.audio.resolve(src, text)); },
    stop(){ el.pause(); setPlaying(false); }
  };
  el.ontimeupdate = () => { const f = document.getElementById('ab-fill'); if (el.duration) f.style.width = (100*el.currentTime/el.duration)+'%'; };
  el.onended = () => { setPlaying(false); onEndCb && onEndCb(); };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('ab-play').onclick = () => { if (!el.src) return; if (el.paused) { el.play(); setPlaying(true);} else { el.pause(); setPlaying(false);} };
    document.getElementById('ab-close').onclick = () => { AP.audio.stop(); bar().classList.add('hidden'); };
    document.getElementById('ab-rate').onchange = e => { el.playbackRate = parseFloat(e.target.value); };
  });
})();
