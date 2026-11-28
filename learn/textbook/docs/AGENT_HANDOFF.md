# Technical handoff for AI agents (Codex, ChatGPT Work, TITAN MCP, Claude, Grok …)

You are continuing **Angolon Plus**, an offline, narrated, interactive HTML textbook for Angolon (owner: Chris Belluzzi). Read this file, then `README.md`, `docs/HOWTO.md` and `docs/INTEGRATION.md`.

## Hard rules (from Chris)
1. Never fabricate assets, uploads, integrations or test results. Label simulated tests as simulated.
2. Voice: never upload or publish Chris's raw recordings. Do not change Chrisler Voice Clone v1 or Story Studio's default voice (kokoro-af_heart). Do not change the British opening narration or Chrisler's forest voice. Generated narration must be labelled as generated.
3. No purchases, no paid APIs, no Meshy credits, no embedded credentials, no hard-coded local paths. Relative paths only.
4. Do not deploy or publish without Chris's explicit approval. Do not modify the Angolon English Portal (private admin dashboard), Angolon Words, the daily Gmail/ChatGPT automation, the level tests or any existing game build.
5. Angolon (Chris), Prime Kids/Prime Portal (Nati) and FlowPoint are separate organisations. Make no ownership assumptions.
6. Student records stay private. Only authorised adults operate the printer. Never recommend printed parts for safety-critical uses.
7. Bobül canon comes from Chris's *Bobül Encyclopedia V1*. The future Seven is [DEVELOPING] and its membership is [UNRESOLVED]. Lessons treat it as inspiration only and never name members as canon.

## Architecture
- No build step for the app. `index.html` loads scripts in this order: `data/bundle.js` → `js/config.js` → `i18n.js` → `audio.js` → `ui.js` → `bridge.js` → `components/*.js` → `app.js`.
- A global namespace `AP` is shared by all scripts. Data lives in `window.AP_DATA` (from bundle.js), 3D previews in `window.AP_MODELS` (from models/preview/*.js), and config in `window.AP_CONFIG`.
- Hash router in `app.js`: `#/`, `#/pathway/<A–G>`, `#/lesson/<ID>/<page>`, `#/words`, `#/portal`, `#/library`.
- A lesson has `sections.length + 3` pages: the sections, then Words, Quiz, and "Show it" (competence, challenge, badges).
- Why bundle.js: browsers block `fetch()` on file://, so the JSON is bundled into a script. **JSON in `data/` is the source of truth.**
- Why no three.js: zero dependencies. `components/viewer.js` is a ~150-line WebGL binary-STL viewer.

## Source → output pipeline
| Step | Command | Output |
|---|---|---|
| Lesson content (Python dicts in `src_content/lessons_*.py`) | `python3 src_content/build_content.py .` | `data/lessons/*.json`, `data/curriculum.json`, `data/narration_scripts.json` |
| Illustrations and badges | `python3 src_content/make_svgs.py .` | `assets/illustrations/*.svg`, `assets/badges/*` |
| Narration | voice_audio_engine (see docs/AUDIO.md) | `audio/**.mp3` |
| Audio manifest | `python3 tools/audio_manifest.py` | `data/audio_manifest.json` |
| Bundle | `node tools/build-bundle.mjs` | `data/bundle.js` |
| PDFs | `python3 src_content/make_print.py` (needs Chrome) | `print/*.pdf` |
| Words, recommendations, ops templates | `python3 src_content/make_words_ops.py` | `exports/**` |
| Models | OpenSCAD `models/scad/*.scad` | `models/stl,3mf` (+ trimesh for obj/glb) |

Run every command from the package root (the folder that contains index.html). All paths are relative to it.
**Pick one source of truth per lesson.** Editing `data/lessons/*.json` directly is simplest. If you later re-run `build_content.py`, it overwrites those JSON files from `src_content/lessons_*.py`, so port JSON edits back first.

## Status at handoff (2026-11-28)
- 19 complete lessons, 26 components, 12 badges, 18 models (12 parametric + 6 miniatures), 463 narration clips (generated), 7 PDF packs.
- Smoke test (headless Chrome, simulated): see `docs/TEST_RESULTS.md`.
- Not done or not verified: classroom test; Hungarian proofreading; NAT 2020 outcome codes; physical test prints (phone stand v1, miniatures); the Hoofkoff miniature mesh is not watertight; HU lesson translations (`data/lessons/hu/`) not started; real portal backend not built (demo only).

## Good next tasks
1. Proofread HU vocab and `i18n/hu.json` with a Hungarian teacher.
2. Add Hungarian lesson versions (`data/lessons/hu/<ID>.json`) and a lesson-language switch in `app.js`.
3. Replace generated narration with Chris-approved recordings where wanted (same file names).
4. Add more lessons per pathway using `HOWTO.md §2`.
5. Wire `AP.emit` events into the Prime Portal after the data agreement (INTEGRATION §B).
6. Add a service worker for offline install as a PWA when hosted (optional).
