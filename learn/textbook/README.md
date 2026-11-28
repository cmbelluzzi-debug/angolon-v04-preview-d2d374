# Angolon Plus — Interactive Narrated Textbook

**Version 1.0 · built 2026-11-28 · for Angolon (Chris Belluzzi)**

This is a full English textbook that teaches through making. It has 19 lessons across 7 pathways: Bambu Lab P1S 3D printing, bicycles and mechanisms, Bobül and the future Seven, AI-assisted learning, entrepreneurship, practical life skills and a Christmas Maker Workshop. Every page is narrated, and the lessons include interactive simulations, 3D models you can rotate, quizzes, vocabulary practice, badges and printable pages.

## Open it (no install)
1. Unzip the folder.
2. Double-click **`index.html`**. It opens in Chrome, Edge, Safari or Firefox on Windows or Mac, and works **offline**.
3. To show it to a class, press F11 for full screen. The layout is designed for a projector.

On a tablet or phone, the files must be served. Run `node tools/serve.mjs` and open the address it prints, or upload the folder to any static web host.

## What's inside
| Folder | What it is |
|---|---|
| `index.html`, `css/`, `js/` | The app: vanilla HTML/CSS/JS with no frameworks, no build step and no internet needed |
| `data/curriculum.json` | Pathways, the lesson list and badges. **The source of truth.** |
| `data/lessons/*.json` | One file per lesson containing all content (sections, vocabulary, quiz, teacher notes, audio paths) |
| `data/bundle.js` | GENERATED copy of all JSON, so the app runs from file://. Rebuild it with `node tools/build-bundle.mjs` |
| `audio/` | Real MP3 narration for every lesson page, every word and example, and UI feedback |
| `audio/voices/` | Sample MP3 for each voice in the Angolon voice library |
| `data/voices.json`, `data/voice_rules.json`, `data/audio_manifest.json` | Voice profiles, rules and the per-clip manifest (text, voice, provenance) |
| `assets/illustrations/*.svg` | Editable SVG lesson illustrations |
| `assets/badges/*.svg/.png` | 12 achievement badges |
| `models/scad/` | **Editable** OpenSCAD source for 12 models |
| `models/stl, 3mf, obj, glb, png` | Exports and previews |
| `models/characters/` | 50 mm character miniatures (STL/3MF/OBJ), converted from the TITAN Awakens game models |
| `models/preview/` | Small JS copies of the STL files for the built-in 3D viewer (needed for file://) |
| `i18n/en.json`, `i18n/hu.json` | Interface text (the Hungarian is a draft) |
| `exports/angolon_words/` | "English = Hungarian" lists for Angolon Words (starter / core / challenge) |
| `exports/recommendations.json` | Keyword → lesson, vocab set, speaking challenge and listening clip map |
| `exports/printing_ops/` | CSV templates and JSON schemas for the print queue, credits, QC and maintenance |
| `print/` | Ready-made PDFs (student book, teacher guide, Bambu pathway, Christmas pack and more) |
| `src_content/` | The Python sources that generated lessons, SVGs, PDFs and exports |
| `render/` | Narration scripts in the voice-engine format, used to re-render audio |
| `tools/` | Bundle builder, static server, audio manifest and miniature pipeline |
| `tests/` | Headless-browser smoke test |
| `docs/` | HOWTO, DEPENDENCIES, INTEGRATION, COMPONENTS, AGENT_HANDOFF, TESTING, AUDIO |

## Honesty notes
- **Narration is GENERATED.** It was produced on 2026-11-28 with the open-source Kokoro-82M voice "bf_emma" (British female, Apache-2.0). It is **not Chris's voice** and not the Chrisler voice clone. Every clip is listed in `data/audio_manifest.json`. If an MP3 is missing, the app falls back to the browser's voice and labels it "browser voice (fallback)".
- The Chrisler Voice Clone v1 audio is **not** included in this textbook. It stays only in the restricted Voice Library package.
- The Hungarian translations are drafts and need checking by a Hungarian teacher.
- NAT 2020 links are subject-area matches only. Outcome codes were not verified.
- 3D models were checked in software only. No physical test prints were made.
- Tests were automated headless-browser runs (simulated). No classroom test has happened yet.
- Printed parts are for learning and gifts only. Never use them for safety-critical purposes. Only authorised adults operate the printer.

## Licences
- Code, lesson text, SVGs and SCAD models: original Angolon work (© Angolon). Choose a licence before sharing publicly.
- Kokoro-82M voices: Apache-2.0. Piper voices: see `data/voices.json`.
- Character miniatures derive from the TITAN Awakens game models (Angolon IP).

See `docs/HOWTO.md` to change anything and `docs/AGENT_HANDOFF.md` if you are an AI agent continuing this work.
