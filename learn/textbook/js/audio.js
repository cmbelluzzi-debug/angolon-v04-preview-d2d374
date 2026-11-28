/* Audio: plays shipped MP3 files (relative paths). If a file is missing or fails to load,
   it falls back to the browser's speechSynthesis (en-GB) and labels it as such. */
(function(){
  const bar = () => document.getElementById('audiobar');
  const el = new Audio(); el.preload = 'none';
  let current = null, onEndCb = null, usingTTS = false;
  function ui(title){ bar().classList.remove('hidden'); document.getElementById('ab-title').textContent = title || ''; }
  function setPlaying(p){ document.getElementById('ab-play').textContent = p ? '❚❚' : '▶'; document.querySelectorAll('.play').forEach(b=>b.classList.toggle('on', p && b.dataset.src===current)); }
  function tts(text, title){
    if (!('speechSynthesis' in window)) { ui('Audio not available: ' + title); return; }
    usingTTS = true; speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = parseFloat(document.getElementById('ab-rate').value) || 1;
    u.onend = () => { setPlaying(false); usingTTS = false; onEndCb && onEndCb(); };
    ui((title||'') + ' — browser voice (fallback)'); setPlaying(true); speechSynthesis.speak(u);
  }
  AP.audio = {
    play(src, text, title, onEnd){
      onEndCb = onEnd || null;
      if (current === src && !el.paused) { el.pause(); setPlaying(false); return; }
      if (usingTTS) { speechSynthesis.cancel(); usingTTS = false; }
      current = src; ui(title);
      if (!src) return tts(text, title);
      el.src = src; el.playbackRate = parseFloat(document.getElementById('ab-rate').value) || 1;
      el.onerror = () => tts(text, title);
      el.play().then(()=>setPlaying(true)).catch(()=>tts(text, title));
    },
    stop(){ el.pause(); if (usingTTS) speechSynthesis.cancel(); setPlaying(false); }
  };
  el.ontimeupdate = () => { const f = document.getElementById('ab-fill'); if (el.duration) f.style.width = (100*el.currentTime/el.duration)+'%'; };
  el.onended = () => { setPlaying(false); onEndCb && onEndCb(); };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('ab-play').onclick = () => { if (usingTTS) { speechSynthesis.cancel(); setPlaying(false); return; } if (el.paused) { el.play(); setPlaying(true);} else { el.pause(); setPlaying(false);} };
    document.getElementById('ab-close').onclick = () => { AP.audio.stop(); bar().classList.add('hidden'); };
    document.getElementById('ab-rate').onchange = e => { el.playbackRate = parseFloat(e.target.value); };
  });
})();
