# Test results — 2026-11-28 (SIMULATED, automated)

Environment: headless Google Chrome (Linux, SwiftShader WebGL) driven by puppeteer-core, opening `index.html` over file://. This is **not** a real device or classroom test.

| Check | Result |
|---|---|
| Lesson pages opened (19 lessons, every page) | 155 |
| Component mount failures | 0 |
| Console / page errors (including missing files) | 0 |
| Narration MP3s present | 463 / 463 |
| Audio playback started (progress bar advanced in the player) | yes (sampled) |
| WebGL 3D viewer renders a model (Chrisler miniature) | yes (screenshot) |
| Gear simulation renders and animates | yes (screenshot) |
| Phone viewport (390 px) layout | renders; top nav scrolls horizontally |

Audio intelligibility: 16 random clips were transcribed with Whisper small.en. Mean word recall was 0.79. Sentences scored 0.8–1.0, and the misses were single-word clips (see docs/AUDIO.md). Clips with abbreviations were re-rendered afterwards. **No human listening test yet.**

Not tested: iPad/Android browsers, Safari, classroom projector/speakers, Windows double-click, physical prints.
