# Dependencies

## To USE the textbook: none
Any modern browser: Chrome/Edge 90+, Safari 14+ or Firefox 90+. It works offline from file://. There are no CDN links, no web fonts, no analytics, no cookies, no API keys and no paid services.
- Progress is stored in the browser's `localStorage` (keys prefixed `ap.`). It stays on that device only.
- Speech fallback: `window.speechSynthesis` (built into the browser), used only when an MP3 is missing.

## To EDIT content
| Task | Tool | Install |
|---|---|---|
| Edit lessons and data | Any text editor (VS Code recommended) | — |
| Rebuild `data/bundle.js` after editing JSON | **Node.js 16+** (no npm packages) | nodejs.org (Win/Mac) · `brew install node` |
| Serve over http for tablets | Node.js: `node tools/serve.mjs [port]` | — |
| Rebuild the audio manifest | Python 3.9+ and `ffprobe` (FFmpeg) | python.org · `brew install ffmpeg` · `winget install ffmpeg` |
| Edit 3D models | **OpenSCAD 2021+** (free) | openscad.org |
| Convert STL→OBJ/GLB/3MF, make miniatures | Python 3 + `pip install trimesh manifold3d scipy lxml fast-simplification scikit-image` | — |
| Slice and print | **Bambu Studio** (free) | bambulab.com |
| Regenerate lesson JSON/SVG/PDF from `src_content/` | Python 3 + `pip install cairosvg`; Google Chrome for PDFs | — |
| Re-render narration | Angolon `voice_audio_engine` (Kokoro-82M/Piper, offline, CPU OK) | see docs/AUDIO.md |
| Run the smoke test | Node 18+ and `npm i puppeteer-core` in `tests/`, plus Chrome | — |

Nothing in this project needs an account, a credential or a paid API.
