(() => {
  "use strict";
  const app = document.querySelector("#app");
  const live = document.querySelector("#live");
  const STORAGE_KEY = "angolon.level.test.v2.final-candidate";
  const VERSION = "2.4-final-candidate";
  const engine = ANGOLON_ENGINE;
  let state, activeAudio = null;

  function randomSeed() {
    if (globalThis.crypto?.getRandomValues) {
      const values = new Uint32Array(2); globalThis.crypto.getRandomValues(values);
      return `${values[0].toString(36)}${values[1].toString(36)}`;
    }
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  }

  function freshState() {
    const seed = randomSeed();
    return { version: VERSION, screen: "home", seed, textScale: 0, gatewayStartIndex: 0, gatewayIndex: 0, route: null,
      quickIndex: 0, quickIds: [], fullIndex: 0, fullIds: [], responses: { gateway: {}, quick: {}, full: {} },
      optionOrders: engine.buildOptionOrders(GATEWAY_ITEMS_RUNTIME, `${seed}:gateway`), audioPlays: {} };
  }
  function loadState() { try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return saved?.version === VERSION ? saved : freshState(); } catch { return freshState(); } }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]); }
  function rankName(level) { return RANKS[level] || level; }
  function allResponses() { return { ...state.responses.quick, ...state.responses.full }; }
  function itemById(id) { return ALL_RUNTIME_ITEMS.find(item => item.id === id) || null; }
  function scenarioKeys(records) { return new Set(Object.values(records).map(record => record.scenarioKey).filter(Boolean)); }
  function contentError(message) { return `<section class="card content-error" role="alert"><p class="eyebrow">SAFE CONTENT ERROR</p><h1>This task cannot be shown safely.</h1><p>${escapeHtml(message)}</p><button class="primary" id="return-home">Return to the opening</button></section>`; }

  function beginGateway(startIndex) { state = freshState(); state.gatewayStartIndex = startIndex; state.gatewayIndex = startIndex; state.screen = "gateway"; saveState(); render(); }
  function goHome() { state.screen = "home"; saveState(); render(); }
  function levelCard(level, name, color, startIndex, action) { return `<button class="level-platform level-${level.toLowerCase()}" data-start-index="${startIndex}" style="--level-color:${color}"><span class="platform-kicker">${name}</span><strong>${level}</strong><span class="platform-star" aria-hidden="true">✦</span><span class="platform-action">${action} <span aria-hidden="true">↗</span></span></button>`; }

  function openingScreen() {
    return `<section class="opening-hero"><img src="assets/ui/level-test-banner.jpeg" alt="AngolOn Level Test — Find where you are. Discover where you can go."></section>
    <section class="card welcome-card"><p class="eyebrow">WELCOME, ADVENTURER!</p><h1>Find your starting point.</h1>
      <p class="welcome-copy">The Quick Test helps us find the right place for your English journey. Start at the beginning or choose a higher platform for a shorter Gateway challenge.</p>
      <div class="mode-grid"><button class="mode start-mode" id="start-here"><span class="mode-icon" aria-hidden="true">✦</span><span><strong>Start Here</strong><small>Begin with Explorer and climb your way up.</small></span></button><button class="mode skip-mode" id="skip-ahead"><span class="mode-icon" aria-hidden="true">✧</span><span><strong>Skip Ahead</strong><small>Choose a higher platform if beginner English is already easy.</small></span></button></div>
      <div class="section-title"><span aria-hidden="true">✦</span><h2>Choose Your Starting Point</h2><span aria-hidden="true">✦</span></div>
      <div class="level-platforms" id="level-platforms">${levelCard("A1","Explorer","#d89a23",0,"Start here")}${levelCard("A2","Traveler","#78a83a",2,"Skip ahead")}${levelCard("B1","Pathfinder","#3f83b5",3,"Skip ahead")}${levelCard("B2","Ranger","#8051a8",5,"Skip ahead")}${levelCard("C1","Guide","#c58b18",6,"Advanced screen")}${levelCard("C2","Master","#716b62",7,"Advanced screen")}</div>
      <div class="how-grid"><div><span aria-hidden="true">▤</span><p><strong>Answer Questions</strong><small>See and hear real English situations.</small></p></div><div><span aria-hidden="true">↗</span><p><strong>Get Your Range</strong><small>Reading and Listening stay separate.</small></p></div><div><span aria-hidden="true">★</span><p><strong>Continue Your Quest</strong><small>Full Test or human profile when useful.</small></p></div></div>
    </section>`;
  }

  function bannerHeader(stageLabel, index, total) { return `<section class="question-banner"><img src="assets/ui/level-test-banner.jpeg" alt="AngolOn Level Test"><div class="question-status"><span>${escapeHtml(stageLabel)}</span><strong>${index + 1} / ${total}</strong></div></section>`; }
  function audioBox(item) {
    if (item.section !== "Listening") return "";
    const plays = state.audioPlays[item.audioAsset] || 0, production = AUDIO_CATALOG[item.audioAsset]?.system || "Production recording";
    return `<div class="audio-panel"><button type="button" class="play-audio" data-src="${escapeHtml(item.audioAsset)}" aria-label="Play ${escapeHtml(item.audioTitle || "listening audio")}">▶</button><div><span class="skill-pill">🎧 LISTENING</span><strong>${escapeHtml(item.audioTitle || "Listen carefully")}</strong><small>${escapeHtml(production)}${item.audioGroup ? " · one passage may have several questions" : ""}${plays ? ` · played ${plays} time${plays === 1 ? "" : "s"}` : ""}</small></div></div>`;
  }
  function stimulusBox(item) { return item.section === "Listening" ? "" : `<div class="stimulus"><span class="skill-pill reading-pill">▤ READING</span><p>${escapeHtml(item.stimulusText)}</p></div>`; }
  function answerMarkup(item, response) {
    const options = engine.presentedOptions(item, state.optionOrders), visual = item.imageAssets?.length > 0;
    const listeningLocked = item.section === "Listening" && !state.audioPlays[item.audioAsset] && !response;
    return options.map(option => `<button class="answer ${visual ? "visual-answer" : ""} ${response?.optionId === option.id ? "selected" : ""}" data-option-id="${escapeHtml(option.id)}" ${response || listeningLocked ? "disabled" : ""}><strong>${option.displayLabel}</strong>${option.imageAsset ? `<img src="${escapeHtml(option.imageAsset)}" alt="${escapeHtml(option.text)}">` : ""}<span>${escapeHtml(option.text)}</span></button>`).join("");
  }
  function feedbackMarkup(item, response) {
    if (!response) return "";
    const selected = item.options.find(option => option.id === response.optionId), positive = response.score > 0;
    const lead = positive ? (response.score === 1 ? "Yes — that fits." : "Good — that shows useful understanding.") : "Keep going — this is useful evidence.";
    const diagnostic = positive ? item.feedbackCorrect : (selected?.diagnosticRationale ? `${item.feedbackIncorrect} ${selected.diagnosticRationale}` : item.feedbackIncorrect);
    return `<div class="feedback ${positive ? "good" : "growing"}" role="status"><strong>${escapeHtml(lead)}</strong><p>${escapeHtml(diagnostic)}</p></div>`;
  }
  function questionScreen(item, stage, index, total) {
    if (!item) return contentError("The requested item ID is missing from the delivered content data.");
    try { engine.validateItem(item, AUDIO_CATALOG); } catch (error) { return contentError(error.message); }
    const response = state.responses[stage][item.id], label = stage === "gateway" ? "Gateway" : stage === "quick" ? "Quick Test" : "Full Test";
    const audioNotice = item.section === "Listening" && !state.audioPlays[item.audioAsset] ? `<p class="audio-notice">Play the recording to unlock the answer choices.</p>` : "";
    const notice = item.visualStatus === "temporary-placeholders" ? `<p class="visual-notice">Temporary visual slots — final assessment artwork is listed in the asset manifest.</p>` : "";
    return `${bannerHeader(label,index,total)}<section class="card question-card"><div class="topline"><strong>${label} · ${item.section}</strong><span>${index + 1} of ${total}</span></div><div class="progress" aria-label="Test progress"><span style="width:${((index + 1) / total) * 100}%"></span></div>${audioBox(item)}${audioNotice}${stimulusBox(item)}${notice}<h1>${escapeHtml(item.prompt)}</h1><div class="answers ${item.imageAssets?.length ? "image-answers" : ""}">${answerMarkup(item,response)}</div>${feedbackMarkup(item,response)}${response ? `<div class="cta question-cta"><button class="primary" id="next-question">${index + 1 === total ? (stage === "gateway" ? "Start Quick Test" : stage === "quick" ? "See My Quick Result" : "See My Full Result") : "Next Question"} <span aria-hidden="true">→</span></button></div>` : ""}</section>`;
  }

  function formatRange(result, quick = false) {
    if (result.advancedRangeDetected) return { title:"Advanced Range Detected", cefr:"Strong B2 with C1–C2 screening evidence" };
    if (result.overallRank) return { title:`${rankName(result.overallRank)} / ${result.overallRank}`, cefr:`CEFR reference: ${result.overallRank}` };
    const [low,high] = result.overallRange; return { title:`${rankName(low)}–${rankName(high)} range`, cefr:`CEFR reference: ${low}–${high}${quick ? " (provisional)" : ""}` };
  }
  function skillEvidenceText(result, section) { const level = section === "Reading" ? result.readingRank : result.listeningRank; return `${rankName(level)} / ${level} range`; }
  function resultActions(includeFull) { return `<div class="cta result-actions">${includeFull ? `<button class="primary" id="continue-full">Continue to Full Test</button>` : ""}<button class="secondary" id="human-profile">Speaking + Writing with the Chrisler</button><a class="secondary journey-link" href="https://learn.angoloniskola.hu/novara-prime/" target="_blank" rel="noopener noreferrer">Continue the Journey — Read The Legend of Novara Prime <span aria-hidden="true">↗</span></a><button class="text-button" id="retake">Retake Quick Test</button></div>`; }
  function quickResultScreen() {
    const result = engine.computeQuickResult(state.responses.quick,state.route), display = formatRange(result,true);
    const readingIndex = engine.LEVELS.indexOf(result.readingRank), listeningIndex = engine.LEVELS.indexOf(result.listeningRank);
    const strength = readingIndex >= listeningIndex ? "Reading" : "Listening", growing = strength === "Reading" ? "Listening" : "Reading";
    const nextQuest = result.advancedRangeDetected ? "Use the Full Test to distinguish secure Ranger evidence from Guide or Master evidence." : `Practice one short ${growing.toLowerCase()} task at ${rankName(result.anchorRank)} level, then explain the main meaning in your own words.`;
    return `<section class="result-hero"><p>YOUR ANGOLON QUICK RESULT</p><h1>${escapeHtml(display.title)}</h1><strong>${escapeHtml(display.cefr)}</strong><p>This short result reports Reading and Listening separately and never awards Guide or Master.</p></section><section class="card result-card"><div class="result-grid"><div class="metric"><span>Reading evidence</span><strong>${escapeHtml(skillEvidenceText(result,"Reading"))}</strong></div><div class="metric"><span>Listening evidence</span><strong>${escapeHtml(skillEvidenceText(result,"Listening"))}</strong></div></div><div class="result-copy-grid"><div><h2>Strength</h2><p>${strength} showed the stronger evidence in this placement sample.</p></div><div><h2>Growing</h2><p>${growing} is the clearest area to deepen next.</p></div></div><div class="next-quest"><span aria-hidden="true">★</span><div><h2>Next Quest</h2><p>${escapeHtml(nextQuest)}</p></div></div>${resultActions(true)}<p class="notice">Quick Test placement thresholds remain provisional until learner pilot calibration.</p></section>`;
  }
  function fullResultScreen() {
    const result = engine.computeFullResult(allResponses()), display = formatRange(result);
    const safeguard = result.c2SafeguardMet ? "Master safeguards met across both skills." : result.c1SafeguardMet ? "Guide safeguards met across both skills." : "Advanced awards remain protected until every evidence minimum is met.";
    const lowerSkill = engine.LEVELS.indexOf(result.readingRank) <= engine.LEVELS.indexOf(result.listeningRank) ? "Reading" : "Listening";
    return `<section class="result-hero"><p>YOUR FULL AUTOMATED RESULT</p><h1>${escapeHtml(display.title)}</h1><strong>${escapeHtml(display.cefr)}</strong><p>${escapeHtml(safeguard)}</p></section><section class="card result-card"><div class="result-grid"><div class="metric"><span>Reading evidence</span><strong>${escapeHtml(skillEvidenceText(result,"Reading"))}</strong></div><div class="metric"><span>Listening evidence</span><strong>${escapeHtml(skillEvidenceText(result,"Listening"))}</strong></div></div><h2>What this means</h2><p>Your automated profile is based on first-response Reading and Listening evidence across several functional English situations.</p><div class="next-quest"><span aria-hidden="true">★</span><div><h2>Next Quest</h2><p>Complete a 5-minute ${escapeHtml(lowerSkill.toLowerCase())} activity and give a three-sentence explanation of what each person wanted.</p></div></div><h2>Complete your AngolOn profile</h2><p>Speaking and Writing with the Chrisler add the communication evidence an automated test cannot measure reliably.</p>${resultActions(false)}<p class="notice">Full Test thresholds are production safeguards and remain subject to empirical calibration.</p></section>`;
  }
  function humanScreen() { return `<section class="result-hero"><p>COMPLETE YOUR ANGOLON PROFILE</p><h1>Speaking + Writing with the Chrisler</h1><p>A communication-centered human assessment completes the broader profile.</p></section><section class="card human-card"><div class="human-grid"><div><h2>Speaking · about 30 minutes</h2><p>Daily life → what is happening now → past storytelling → plans and hypotheticals → opinions → practical role play.</p><p><strong>Assessed:</strong> comprehension, fluency, interaction, vocabulary, grammar in use, and communication strategy.</p></div><div><h2>Writing · about 10 minutes</h2><p>One practical task assessed for communication, task completion, organization, vocabulary, and structure.</p><p><strong>Spelling:</strong> reported as a development area, not used to lower the writing level unless it seriously blocks understanding.</p></div></div><div class="cta"><button class="primary" id="back-to-result">Back to My Result</button><a class="secondary journey-link" href="https://learn.angoloniskola.hu/novara-prime/" target="_blank" rel="noopener noreferrer">Continue the Journey — Read The Legend of Novara Prime ↗</a></div></section>`; }

  function submitAnswer(item,optionId,stage) { engine.recordFirstResponse(state.responses[stage],item,optionId,stage); saveState(); render(); }
  function nextQuestion(stage) {
    if (stage === "gateway") {
      if (state.gatewayIndex < GATEWAY_ITEMS_RUNTIME.length - 1) state.gatewayIndex += 1;
      else { state.route = engine.gatewayRoute(state.responses.gateway,state.gatewayStartIndex); const items = engine.selectQuickPath(state.route,state.seed,scenarioKeys(state.responses.gateway)); state.quickIds = items.map(item => item.id); state.optionOrders = engine.buildOptionOrders(items,`${state.seed}:quick`,state.optionOrders); state.quickIndex = 0; state.screen = "quick"; }
    } else if (stage === "quick") { if (state.quickIndex < state.quickIds.length - 1) state.quickIndex += 1; else state.screen = "quickResult"; }
    else if (state.fullIndex < state.fullIds.length - 1) state.fullIndex += 1; else state.screen = "fullResult";
    saveState(); render();
  }
  function beginFullTest() {
    const quickResult = engine.computeQuickResult(state.responses.quick,state.route);
    const seen = new Set([...scenarioKeys(state.responses.gateway),...scenarioKeys(state.responses.quick)]);
    const items = engine.selectFullPath(quickResult,state.seed,state.quickIds,seen); state.fullIds = items.map(item => item.id); state.optionOrders = engine.buildOptionOrders(items,`${state.seed}:full`,state.optionOrders); state.fullIndex = 0; state.screen = "full"; saveState(); render();
  }
  function playAudio(button) {
    const source = button.dataset.src;
    if (activeAudio?.pause) activeAudio.pause();
    const audio = new Audio(source); activeAudio = audio; button.disabled = true;
    audio.addEventListener?.("ended",() => { if (activeAudio === audio) activeAudio = null; button.disabled = false; });
    audio.play().then(() => { state.audioPlays[source] = (state.audioPlays[source] || 0) + 1; saveState(); live.textContent = "Playing listening audio. Answer choices are now available."; render(); }).catch(() => { button.disabled = false; live.textContent = "Audio could not be played. Please check the browser audio permission and try again."; });
  }
  function wireQuestion(item,stage) { document.querySelectorAll(".answer:not([disabled])").forEach(button => button.addEventListener("click",() => submitAnswer(item,button.dataset.optionId,stage))); document.querySelector("#next-question")?.addEventListener("click",() => nextQuestion(stage)); document.querySelectorAll(".play-audio").forEach(button => button.addEventListener("click",() => playAudio(button))); }
  function wireResults() { document.querySelector("#continue-full")?.addEventListener("click",beginFullTest); document.querySelector("#human-profile")?.addEventListener("click",() => { state.screen = "human"; saveState(); render(); }); document.querySelector("#retake")?.addEventListener("click",() => beginGateway(0)); }

  function render() {
    document.documentElement.style.fontSize = `${100 + state.textScale * 8}%`;
    if (state.screen === "home") { app.innerHTML = openingScreen(); document.querySelector("#start-here").addEventListener("click",() => beginGateway(0)); document.querySelector("#skip-ahead").addEventListener("click",() => document.querySelector("#level-platforms").scrollIntoView({ behavior:"smooth", block:"center" })); document.querySelectorAll("[data-start-index]").forEach(button => button.addEventListener("click",() => beginGateway(Number(button.dataset.startIndex)))); return; }
    if (state.screen === "gateway") { const item = GATEWAY_ITEMS_RUNTIME[state.gatewayIndex]; app.innerHTML = questionScreen(item,"gateway",state.gatewayIndex - state.gatewayStartIndex,GATEWAY_ITEMS_RUNTIME.length - state.gatewayStartIndex); wireQuestion(item,"gateway"); return; }
    if (state.screen === "quick") { const item = itemById(state.quickIds[state.quickIndex]); app.innerHTML = questionScreen(item,"quick",state.quickIndex,state.quickIds.length); if (item) wireQuestion(item,"quick"); else document.querySelector("#return-home")?.addEventListener("click",goHome); return; }
    if (state.screen === "full") { const item = itemById(state.fullIds[state.fullIndex]); app.innerHTML = questionScreen(item,"full",state.fullIndex,state.fullIds.length); if (item) wireQuestion(item,"full"); else document.querySelector("#return-home")?.addEventListener("click",goHome); return; }
    if (state.screen === "quickResult") { app.innerHTML = quickResultScreen(); wireResults(); return; }
    if (state.screen === "fullResult") { app.innerHTML = fullResultScreen(); wireResults(); return; }
    if (state.screen === "human") { app.innerHTML = humanScreen(); document.querySelector("#back-to-result").addEventListener("click",() => { state.screen = Object.keys(state.responses.full).length ? "fullResult" : "quickResult"; saveState(); render(); }); return; }
    app.innerHTML = contentError("The saved screen state is invalid."); document.querySelector("#return-home")?.addEventListener("click",goHome);
  }

  try { engine.validateRuntime(ALL_RUNTIME_ITEMS,AUDIO_CATALOG); } catch (error) { app.innerHTML = contentError(error.message); return; }
  document.querySelector("#home").addEventListener("click",goHome);
  document.querySelector("#reset").addEventListener("click",() => { if (confirm("Start the AngolOn Level Test over?")) { state = freshState(); saveState(); render(); } });
  document.querySelector("#text-size").addEventListener("click",() => { state.textScale = (state.textScale + 1) % 3; saveState(); render(); });
  state = loadState(); render();
})();
