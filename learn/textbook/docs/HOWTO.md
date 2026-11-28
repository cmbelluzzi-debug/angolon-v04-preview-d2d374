# How to change things

> Golden rule: edit the **JSON** in `data/`, then run `node tools/build-bundle.mjs`. Never edit `data/bundle.js` by hand.

## 1. Change text in a lesson
1. Open `data/lessons/AP-C-01.json` (or another lesson).
2. Edit `title`, `objective`, `sections[].body`, `sections[].steps`, `vocab`, `quiz`, `teacher` and so on.
3. Run `node tools/build-bundle.mjs`, then reload `index.html`.
4. If you changed spoken text, update `sections[].narration` too and re-render that clip (see 5), or delete the MP3 so the browser-voice fallback reads the new text.

## 2. Add a new lesson
1. Copy an existing lesson JSON, e.g. `data/lessons/AP-C-03.json` → `data/lessons/AP-C-04.json`.
2. Change `id` (pattern `AP-<pathway>-<nn>`), titles, sections, vocab and quiz.
3. Add an entry to `data/curriculum.json → lessons` with `id`, `title`, `subtitle`, `pathways`, `age`, `cefr`, `minutes`, `hero`, `badges` and `file`.
4. Optional: add an SVG to `assets/illustrations/` and set `hero`.
5. Rebuild the bundle. The lesson appears on the home page, in its pathways and in the Words page.
6. Narration: run `python3 tools/audio_manifest.py` after adding MP3s at the paths in the JSON (`audio/lessons/<id>/<section>.mp3`).

Section types:
| type | fields | shows |
|---|---|---|
| `text` | `title`, `body` | paragraph + Listen |
| `steps` | `title`, `steps[]`, optional `safety` | numbered steps, safety box |
| `interactive` | `title`, `body`, `component`, `props` | any registered component (see COMPONENTS.md) |
| `speak` | `title`, `body`, `prompts[]` | speaking prompts + 60 s timer |
| `make` | `title`, `body`, `model` | 3D viewer + download links for a model id from `data/models.json` |

## 3. Replace or add audio
- Any MP3 can replace a generated one: keep the same **path and file name** shown in the lesson JSON `audio` field, then run `python3 tools/audio_manifest.py` so the manifest records the new durations and provenance.
- To use Chris's own recordings for a lesson, record them yourself, export the MP3 and replace the file. Then update `provenance` in `data/audio_manifest.json` (e.g. "recorded by Chris, 2026-12-01").
- Re-render with the voice engine: see `docs/AUDIO.md`.

## 4. Add an interactive component
```js
// js/components/my-widget.js
AP.register('my-widget', (el, props, ctx) => {
  el.append(AP.h('button', {class:'btn', onclick:()=>alert('hi')}, props.label || 'Click'));
});
```
Add `<script src="js/components/my-widget.js"></script>` in `index.html` before `js/app.js`. Use it from a lesson section: `{"type":"interactive","title":"…","component":"my-widget","props":{"label":"Go"}}`.
Helpers: `AP.h(tag, attrs, ...children)`, `AP.playBtn(src,text,title)`, `AP.audio.play(src,text,title)`, `AP.state.get/set(key)`, `AP.emit(type,payload)`.

## 5. Translations
- Interface: `i18n/hu.json` (key → text). Switch language with the EN/HU button.
- Lessons: add `data/lessons/hu/<ID>.json` with the same structure (planned; currently English lessons with Hungarian words in the vocab).

## 6. Change badges
Edit `data/curriculum.json → badges` (requirement, feedback). The artwork is `assets/badges/<id>.svg` and is editable in Inkscape or Figma. Re-export the PNG at 600 px.

## 7. 3D models
Open `models/scad/<name>.scad` in OpenSCAD, change the parameters at the top, press F6 and export STL/3MF to `models/stl` and `models/3mf`. Then update `models/preview/<name>.js` for the viewer:
`python3 -c "import base64;print('AP_MODELS=window.AP_MODELS||{};AP_MODELS[\"<name>\"]=\"'+base64.b64encode(open('models/stl/<name>.stl','rb').read()).decode()+'\";')" > models/preview/<name>.js`
(This works for binary STL. For ASCII STL, re-export as binary.)

## 8. Print / PDF
Every lesson has a "Print / PDF" button (the browser print dialog → Save as PDF). The ready-made packs are in `print/` and are regenerated with `python3 src_content/make_print.py`.
