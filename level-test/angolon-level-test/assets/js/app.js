/* AngolOn Level Test V2 — application logic
   Static, no backend, no storage, no external requests. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Fixed answer-choice display order.
     The content lock lists the correct choice first for every question.
     Printing them in that order would make "A" correct 29 times, which
     would break the scoring. The table below is a FIXED (not random,
     not runtime-generated) presentation order: every learner sees the
     identical paper, the locked wording is unchanged, and the answer
     keys in content.js are unchanged. Values are indexes into the
     locked `choices` array.
  ------------------------------------------------------------------ */
  var ORDER = {
    'R0-Q1': [3, 2, 0, 1],
    'R0-Q2': [0, 1, 3, 2],
    'R0-Q3': [1, 0, 3, 2],
    'R1-Q1': [3, 2, 1, 0],
    'R1-Q2': [0, 3, 1, 2],
    'R1-Q3': [3, 0, 1, 2],
    'R1-Q4': [1, 3, 2, 0],
    'R2-Q1': [3, 1, 0, 2],
    'R2-Q2': [2, 1, 0, 3],
    'R2-Q3': [0, 3, 2, 1],
    'R2-Q4': [2, 3, 1, 0],
    'R3-Q1': [1, 0, 2, 3],
    'R3-Q2': [1, 0, 2, 3],
    'R3-Q3': [1, 2, 0, 3],
    'R3-Q4': [1, 2, 3, 0],
    'L1-Q1': [0, 1, 3, 2],
    'L1-Q2': [2, 1, 3, 0],
    'L1-Q3': [0, 1, 2, 3],
    'L2-Q1': [1, 0, 2, 3],
    'L2-Q2': [3, 1, 0, 2],
    'L2-Q3': [3, 0, 1, 2],
    'L3-Q1': [3, 2, 1, 0],
    'L3-Q2': [3, 2, 0, 1],
    'L3-Q3': [0, 2, 1, 3],
    'L3-Q4': [1, 3, 2, 0],
    'L4-Q1': [2, 0, 3, 1],
    'L4-Q2': [0, 2, 1, 3],
    'L4-Q3': [3, 1, 0, 2],
    'L4-Q4': [2, 1, 0, 3]
  };

  var LETTERS = ['A', 'B', 'C', 'D'];

  /* ---------------- state ---------------- */
  var pages = [];            // assessment pages in order
  var answers = {};          // questionId -> chosen ORIGINAL choice index
  var learnerName = '';
  var current = -1;          // index into pages; -1 = opening screen
  var audioEls = {};         // pageId -> HTMLAudioElement

  var elApp = document.getElementById('app');
  var elOpening = document.getElementById('opening');
  var elTopbar = document.getElementById('topbar');
  var elStepLabel = document.getElementById('stepLabel');
  var elStepCount = document.getElementById('stepCount');
  var elBar = document.getElementById('barFill');

  /* ---------------- helpers ---------------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function fmtTime(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  function todayISO() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  /* ---------------- build page list ---------------- */
  pages.push(CONTENT.intro);
  CONTENT.reading.forEach(function (p) { pages.push(p); });
  CONTENT.listening.forEach(function (p) { pages.push(p); });

  var allQuestions = [];
  pages.forEach(function (p) {
    p.questions.forEach(function (q) { allQuestions.push({ page: p, q: q }); });
  });

  /* ---------------- audio ---------------- */
  function stopAllAudio() {
    Object.keys(audioEls).forEach(function (k) {
      var a = audioEls[k];
      try {
        a.pause();
        a.currentTime = 0;
      } catch (e) { /* ignore */ }
      if (a._sync) a._sync();
    });
  }

  function buildAudioCard(page) {
    var card = el('div', 'audio-card');
    var h = el('h3', null, page.title);
    var sub = el('p', 'audio-sub', 'Listen as many times as you need. Nothing plays automatically.');
    card.appendChild(h);
    card.appendChild(sub);

    var audio = new Audio();
    audio.preload = 'metadata';
    audio.src = page.audio;
    audio.setAttribute('playsinline', '');
    audioEls[page.id] = audio;

    var controls = el('div', 'audio-controls');
    function ctrl(icon, label, cls) {
      var b = el('button', 'actrl' + (cls ? ' ' + cls : ''));
      b.type = 'button';
      b.appendChild(el('span', 'aicon', icon));
      b.appendChild(el('span', 'alabel', label));
      return b;
    }
    var bPlay = ctrl('▶', 'Play', 'play');
    var bPause = ctrl('❚❚', 'Pause');
    var bStop = ctrl('■', 'Stop');
    bPlay.setAttribute('aria-label', 'Play ' + page.title);
    bPause.setAttribute('aria-label', 'Pause ' + page.title);
    bStop.setAttribute('aria-label', 'Stop ' + page.title + ' and return to the beginning');
    controls.appendChild(bPlay);
    controls.appendChild(bPause);
    controls.appendChild(bStop);
    card.appendChild(controls);

    var bar = el('div', 'abar');
    var fill = el('i');
    bar.appendChild(fill);
    card.appendChild(bar);

    var times = el('div', 'atime');
    var tNow = el('span', null, '0:00');
    var tEnd = el('span', null, '--:--');
    times.appendChild(tNow);
    times.appendChild(tEnd);
    card.appendChild(times);

    var status = el('p', 'astatus');
    status.setAttribute('role', 'status');
    card.appendChild(status);

    function sync() {
      var playing = !audio.paused && !audio.ended;
      bPlay.disabled = playing;
      bPause.disabled = !playing;
      bStop.disabled = !playing && audio.currentTime === 0;
      var d = audio.duration;
      fill.style.width = (isFinite(d) && d > 0 ? (audio.currentTime / d) * 100 : 0) + '%';
      tNow.textContent = fmtTime(audio.currentTime);
      tEnd.textContent = isFinite(d) && d > 0 ? fmtTime(d) : '--:--';
    }
    audio._sync = sync;

    audio.addEventListener('loadedmetadata', sync);
    audio.addEventListener('timeupdate', sync);
    audio.addEventListener('play', function () { status.className = 'astatus'; status.textContent = 'Playing…'; sync(); });
    audio.addEventListener('pause', function () {
      if (audio.currentTime > 0 && !audio.ended) status.textContent = 'Paused.';
      sync();
    });
    audio.addEventListener('ended', function () { status.textContent = 'Finished. You can play it again.'; sync(); });
    audio.addEventListener('error', function () {
      status.className = 'astatus err';
      status.textContent = 'This recording could not be loaded. Check that the audio folder was uploaded with the site.';
    });

    bPlay.addEventListener('click', function () {
      stopOtherAudio(page.id);
      var pr = audio.play();
      if (pr && pr.catch) {
        pr.catch(function () {
          status.className = 'astatus err';
          status.textContent = 'Playback was blocked. Please tap Play again.';
        });
      }
    });
    bPause.addEventListener('click', function () { audio.pause(); });
    bStop.addEventListener('click', function () {
      audio.pause();
      audio.currentTime = 0;
      status.className = 'astatus';
      status.textContent = 'Stopped. The recording is back at the beginning.';
      sync();
    });

    sync();
    return card;
  }

  function stopOtherAudio(keepId) {
    Object.keys(audioEls).forEach(function (k) {
      if (k === keepId) return;
      var a = audioEls[k];
      try { a.pause(); a.currentTime = 0; } catch (e) {}
      if (a._sync) a._sync();
    });
  }

  /* ---------------- rendering ---------------- */
  function buildQuestions(page, onChange) {
    var wrap = el('section', 'questions');
    var head = el('h2', null, 'Questions');
    wrap.appendChild(head);

    page.questions.forEach(function (q, qi) {
      var box = el('div', 'q');
      box.id = 'q-' + q.id;

      var hd = el('div', 'q-head');
      hd.appendChild(el('div', 'q-num', String(qi + 1)));
      var qt = el('div', 'q-text', q.q);
      qt.id = 'lbl-' + q.id;
      hd.appendChild(qt);
      box.appendChild(hd);

      var group = el('div', 'choices');
      group.setAttribute('role', 'radiogroup');
      group.setAttribute('aria-labelledby', 'lbl-' + q.id);

      var order = ORDER[q.id] || [0, 1, 2, 3];
      order.forEach(function (originalIndex, displayIndex) {
        var lab = el('label', 'choice');
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = q.id;
        input.value = String(originalIndex);
        if (answers[q.id] === originalIndex) input.checked = true;
        input.addEventListener('change', function () {
          answers[q.id] = originalIndex;
          box.classList.remove('unanswered-flag');
          onChange();
        });
        var span = el('span', null, q.choices[originalIndex]);
        span.setAttribute('data-letter', LETTERS[displayIndex]);
        lab.appendChild(input);
        lab.appendChild(span);
        group.appendChild(lab);
      });

      box.appendChild(group);
      wrap.appendChild(box);
    });
    return wrap;
  }

  function renderPage(index) {
    stopAllAudio();
    current = index;
    var page = pages[index];

    elOpening.classList.remove('active');
    elApp.innerHTML = '';
    elApp.classList.add('active');
    elTopbar.hidden = false;

    elStepLabel.textContent = page.step;
    elStepCount.textContent = 'Step ' + (index + 1) + ' of ' + pages.length;
    elBar.style.width = (((index + 1) / (pages.length + 1)) * 100) + '%';

    var wrap = el('div', 'wrap');
    var pg = el('article', 'page');

    pg.appendChild(el('p', 'eyebrow', page.step));
    pg.appendChild(el('h1', null, page.title));
    if (page.source) pg.appendChild(el('p', 'source', page.source));

    if (page.kind === 'listening') {
      pg.appendChild(buildAudioCard(page));
      var tip = el('p', 'hint', 'All questions for this recording are on this page. Scroll down to answer them.');
      pg.appendChild(tip);
    } else if (page.blocks) {
      var intro = el('div', 'passage');
      page.blocks.forEach(function (b) {
        if (b.type === 'p') {
          intro.appendChild(el('p', null, b.text));
        } else if (b.type === 'path') {
          intro.appendChild(el('div', 'path', b.text));
        } else if (b.type === 'img') {
          var fig = el('figure');
          var im = document.createElement('img');
          im.src = b.src; im.alt = b.alt; im.loading = 'lazy';
          fig.appendChild(im);
          if (b.caption) fig.appendChild(el('figcaption', null, b.caption));
          intro.appendChild(fig);
        }
      });
      pg.appendChild(intro);
    } else {
      if (page.image) {
        var f = el('figure');
        var i2 = document.createElement('img');
        i2.src = page.image.src; i2.alt = page.image.alt; i2.loading = 'lazy';
        f.appendChild(i2);
        if (page.image.caption) f.appendChild(el('figcaption', null, page.image.caption));
        pg.appendChild(f);
      }
      var pass = el('div', 'passage');
      page.passage.forEach(function (t) { pass.appendChild(el('p', null, t)); });
      pg.appendChild(pass);
    }

    var validation = el('div', 'validation');
    var nextBtn = el('button', 'btn btn-primary', index === pages.length - 1 ? 'See my result' : 'Next');
    nextBtn.type = 'button';

    function refreshNext() {
      var done = page.questions.every(function (q) { return answers[q.id] !== undefined; });
      // The button stays operable on purpose: pressing it while the page is
      // incomplete tells the learner what is still missing instead of
      // silently doing nothing. It only advances when the page is complete.
      nextBtn.classList.toggle('is-locked', !done);
      if (done) validation.classList.remove('show');
      return done;
    }

    pg.appendChild(buildQuestions(page, refreshNext));

    validation.textContent = 'Please answer every question on this page before continuing.';
    pg.appendChild(validation);

    var row = el('div', 'btn-row');
    nextBtn.addEventListener('click', function () {
      var missing = page.questions.filter(function (q) { return answers[q.id] === undefined; });
      if (missing.length) {
        validation.classList.add('show');
        validation.textContent = missing.length === 1
          ? 'One question on this page still needs an answer.'
          : missing.length + ' questions on this page still need an answer.';
        page.questions.forEach(function (q) {
          var b = document.getElementById('q-' + q.id);
          if (b) b.classList.toggle('unanswered-flag', answers[q.id] === undefined);
        });
        var first = document.getElementById('q-' + missing[0].id);
        if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      stopAllAudio();
      if (index === pages.length - 1) renderResult();
      else renderPage(index + 1);
    });
    row.appendChild(nextBtn);

    if (index > 0) {
      var backBtn = el('button', 'btn btn-ghost', 'Back');
      backBtn.type = 'button';
      backBtn.addEventListener('click', function () { stopAllAudio(); renderPage(index - 1); });
      row.appendChild(backBtn);
    }
    pg.appendChild(row);

    wrap.appendChild(pg);
    elApp.appendChild(wrap);
    refreshNext();
    window.scrollTo(0, 0);
  }

  /* ---------------- scoring (locked rules) ---------------- */
  function blockScore(pageId) {
    var page = pages.filter(function (p) { return p.id === pageId; })[0];
    if (!page) return 0;
    return page.questions.reduce(function (n, q) {
      return n + (answers[q.id] === q.answer ? 1 : 0);
    }, 0);
  }

  var BAND_VALUE = { 'A2': 1, 'A2–B1': 2, 'B1': 3, 'B1–B2': 4, 'B2': 5 };

  function readingBand(total, r3) {
    var band;
    if (total <= 7) band = 'A2';
    else if (total <= 9) band = 'A2–B1';
    else if (total <= 11) band = 'B1';
    else if (total <= 13) band = 'B1–B2';
    else band = 'B2';
    if (band === 'B2' && r3 < 3) band = 'B1–B2';   // B2 safeguard
    return band;
  }

  function listeningBand(total, l3, l4) {
    var band;
    if (total <= 6) band = 'A2';
    else if (total <= 8) band = 'A2–B1';
    else if (total <= 10) band = 'B1';
    else if (total <= 12) band = 'B1–B2';
    else band = 'B2';
    if (band === 'B2' && (l4 < 3 || l3 < 3)) band = 'B1–B2';  // B2 safeguard
    return band;
  }

  function overallBand(rBand, lBand) {
    var a = BAND_VALUE[rBand], b = BAND_VALUE[lBand];
    var diff = Math.abs(a - b);
    if (diff === 0) return { label: rBand, mixed: false, note: '' };
    if (diff === 1) {
      // Adjacent bands always include exactly one span label (A2–B1 or B1–B2).
      // The span expresses the boundary between the two results, so it is used.
      var span = (a === 2 || a === 4) ? rBand : lBand;
      return { label: span, mixed: false, note: 'Your Reading and Listening are close, with a small difference between them.' };
    }
    return {
      label: 'Mixed profile',
      mixed: true,
      note: 'Your Reading and Listening are currently at different stages.'
    };
  }

  function bandSentence(skill, band) {
    var m = {
      'A2': skill + ' is working well with short, simple material. Longer texts and faster speech are still difficult.',
      'A2–B1': skill + ' handles simple material confidently and shows real but uneven understanding of B1 material.',
      'B1': skill + ' is reliable at B1: everyday content, reasons and opinions. The hardest material is not yet consistent.',
      'B1–B2': skill + ' is secure at B1 and already succeeds with some of the hardest material, but B2 is not yet consistent.',
      'B2': skill + ' is strong, including on the hardest material in this test.'
    };
    return m[band];
  }

  function computeResult() {
    var r0 = blockScore('R0'), r1 = blockScore('R1'), r2 = blockScore('R2'), r3 = blockScore('R3');
    var l1 = blockScore('L1'), l2 = blockScore('L2'), l3 = blockScore('L3'), l4 = blockScore('L4');
    var reading = r0 + r1 + r2 + r3;
    var listening = l1 + l2 + l3 + l4;
    var rBand = readingBand(reading, r3);
    var lBand = listeningBand(listening, l3, l4);
    var overall = overallBand(rBand, lBand);
    return {
      blocks: { R0: r0, R1: r1, R2: r2, R3: r3, L1: l1, L2: l2, L3: l3, L4: l4 },
      reading: reading, listening: listening,
      readingBand: rBand, listeningBand: lBand, overall: overall
    };
  }

  function resultText(res) {
    return [
      'AngolOn Reading + Listening Check',
      'Name: ' + (learnerName || '(no name given)'),
      'Date: ' + todayISO(),
      'Reading: ' + res.reading + '/15 — ' + res.readingBand,
      'Listening: ' + res.listening + '/14 — ' + res.listeningBand,
      'Overall: ' + res.overall.label,
      '',
      'Practical diagnostic only — not an official CEFR certificate.',
      'Speaking and Writing are assessed separately with Chris.'
    ].join('\n');
  }

  /* ---------------- result screen ---------------- */
  function renderResult() {
    stopAllAudio();
    current = pages.length;
    var res = computeResult();

    elApp.innerHTML = '';
    elTopbar.hidden = true;

    var hero = el('div', 'result-hero');
    hero.appendChild(el('h1', null, 'AngolOn Reading + Listening Check'));
    hero.appendChild(el('p', 'who', learnerName || 'Your result'));
    elApp.appendChild(hero);

    var wrap = el('div', 'wrap');
    var pg = el('article', 'page');

    var grid = el('div', 'score-grid');

    function scoreCard(label, value, band, sub) {
      var c = el('div', 'score');
      c.appendChild(el('div', 'lbl', label));
      c.appendChild(el('div', 'val', value));
      c.appendChild(el('div', 'band', band));
      if (sub) c.appendChild(el('div', 'sub', sub));
      return c;
    }

    grid.appendChild(scoreCard('Reading', res.reading + ' / 15', 'Estimated range: ' + res.readingBand,
      bandSentence('Reading', res.readingBand)));
    grid.appendChild(scoreCard('Listening', res.listening + ' / 14', 'Estimated range: ' + res.listeningBand,
      bandSentence('Listening', res.listeningBand)));

    var ov = scoreCard('Overall', res.overall.label,
      res.overall.mixed ? 'Reading ' + res.readingBand + ' · Listening ' + res.listeningBand
                        : 'Estimated overall range',
      res.overall.note);
    ov.className = 'score overall';
    grid.appendChild(ov);
    pg.appendChild(grid);

    var h2 = el('h2', null, 'Interpretation');
    h2.style.marginTop = '1.6rem';
    pg.appendChild(h2);
    pg.appendChild(el('p', null,
      'This is a practical snapshot of what you understood today. It is not an official CEFR certificate. Speaking and Writing are assessed separately with Chris.'));

    var det = document.createElement('details');
    det.appendChild(el('summary', null, 'Score by section'));
    var tbl = el('table', 'breakdown');
    var rows = [
      ['Introduction — the world of Bobul', res.blocks.R0 + ' / 3'],
      ['Reading 1 — The Academy', res.blocks.R1 + ' / 4'],
      ['Reading 2 — Flowpoint Begins', res.blocks.R2 + ' / 4'],
      ['Reading 3 — Too Close', res.blocks.R3 + ' / 4'],
      ['Listening 1 — Bringing It Home', res.blocks.L1 + ' / 3'],
      ['Listening 2 — The Gathering Flame', res.blocks.L2 + ' / 3'],
      ['Listening 3 — The Pattern', res.blocks.L3 + ' / 4'],
      ['Listening 4 — The Final Expedition', res.blocks.L4 + ' / 4']
    ];
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.appendChild(el('td', null, r[0]));
      tr.appendChild(el('td', null, r[1]));
      tbl.appendChild(tr);
    });
    det.appendChild(tbl);
    det.style.margin = '1rem 0 0';
    pg.appendChild(det);

    var copied = el('p', 'copied');
    copied.setAttribute('role', 'status');
    var box = el('textarea', 'copybox');
    box.readOnly = true;
    box.value = resultText(res);

    var row = el('div', 'btn-row');
    var copyBtn = el('button', 'btn btn-primary', 'Copy Result');
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', function () {
      var text = resultText(res);
      function fallback() {
        box.classList.add('show');
        box.focus();
        box.select();
        try {
          var ok = document.execCommand('copy');
          copied.textContent = ok ? 'Result copied. You can paste it in a message to Chris.'
                                  : 'Copy the text below and send it to Chris.';
        } catch (e) {
          copied.textContent = 'Copy the text below and send it to Chris.';
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copied.textContent = 'Result copied. You can paste it in a message to Chris.';
        }).catch(fallback);
      } else {
        fallback();
      }
    });
    var againBtn = el('button', 'btn btn-secondary', 'Start Again');
    againBtn.type = 'button';
    againBtn.addEventListener('click', restart);

    row.appendChild(copyBtn);
    row.appendChild(againBtn);
    pg.appendChild(row);
    pg.appendChild(copied);
    pg.appendChild(box);

    pg.appendChild(el('p', 'note', 'You can also take a screenshot of this screen and send it to Chris.'));

    wrap.appendChild(pg);
    elApp.appendChild(wrap);
    window.scrollTo(0, 0);
  }

  /* ---------------- start / restart ---------------- */
  function restart() {
    stopAllAudio();
    audioEls = {};
    answers = {};
    learnerName = '';
    current = -1;
    var nameInput = document.getElementById('learnerName');
    if (nameInput) nameInput.value = '';
    elApp.innerHTML = '';
    elApp.classList.remove('active');
    elTopbar.hidden = true;
    elOpening.classList.add('active');
    window.scrollTo(0, 0);
  }

  document.getElementById('startBtn').addEventListener('click', function () {
    var input = document.getElementById('learnerName');
    learnerName = (input.value || '').trim().slice(0, 60);
    if (!learnerName) {
      var w = document.getElementById('nameWarn');
      w.classList.add('show');
      w.textContent = 'Please type your name so Chris knows whose result this is.';
      input.focus();
      return;
    }
    renderPage(0);
  });

  document.getElementById('learnerName').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') document.getElementById('startBtn').click();
  });
  document.getElementById('learnerName').addEventListener('input', function () {
    document.getElementById('nameWarn').classList.remove('show');
  });

  /* stop audio if the page/tab is hidden or unloaded */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      Object.keys(audioEls).forEach(function (k) {
        var a = audioEls[k];
        try { a.pause(); } catch (e) {}
        if (a._sync) a._sync();
      });
    }
  });
  window.addEventListener('pagehide', stopAllAudio);

  /* expose a tiny hook for automated testing only */
  window.__ALT = {
    pages: pages,
    allQuestions: allQuestions,
    setAnswer: function (id, idx) { answers[id] = idx; },
    getAnswers: function () { return answers; },
    setName: function (n) { learnerName = n; },
    compute: computeResult,
    resultText: function () { return resultText(computeResult()); },
    readingBand: readingBand,
    listeningBand: listeningBand,
    overallBand: overallBand,
    order: ORDER
  };
  window.__ALT_AUDIO_STATE = function () {
    return Object.keys(audioEls).map(function (k) {
      return { id: k, paused: audioEls[k].paused, t: audioEls[k].currentTime };
    });
  };
  window.__ALT_AUDIO_CURRENT = function () {
    var p = pages[current];
    return p ? audioEls[p.id] : null;
  };
})();
