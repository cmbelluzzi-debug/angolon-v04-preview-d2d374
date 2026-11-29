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
      const s = AP.audio.resolve(src, text);
      if (current === s && s && !el.paused) { el.pause(); setPlaying(false); return; }
      current = s; ui(title);
      if (!s) return soon(title);
      el.src = s; el.playbackRate = parseFloat(document.getElementById('ab-rate').value) || 1;
      el.onerror = () => { if (src && text) { const r = AP.audio.resolve(null, text); if (r && r !== s) { current = r; el.src = r; el.play().then(()=>setPlaying(true)).catch(()=>soon(title)); return; } } soon(title); };
      el.play().then(()=>setPlaying(true)).catch(()=>soon(title));
    },
    has(src, text){ return !!AP.audio.resolve(src, text); },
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
