# Components (26)

Each one is registered with `AP.register(name, (el, props, ctx) => …)` in `js/components/*.js` and mounted with `AP.mount(name, el, props, ctx)`. If a component fails, an error note appears on the page and the rest of the page still works.

| Component | What it does | Used in |
|---|---|---|
| `pathway-picker` | Choose a pathway; saves choice | AP-A-01 |
| `level-check` | 8-item quick level guide (not official) | AP-A-01 |
| `quiz` | Multiple choice with feedback + narration; saves score; emits quiz:complete | (page/route level) |
| `vocab-practice` | Flashcards EN↔HU with audio | (page/route level) |
| `speak-timer` | 60 s speaking timer | (page/route level) |
| `sequence-sorter` | Put steps in order | AP-A-02 |
| `gear-sim` | Animated chainring/cog, ratio + explanation (props a,b) | AP-C-01 |
| `lever-sim` | Lever with movable fulcrum, effort calculation | AP-G-01 |
| `thread-demo` | Thread pitch / turns-to-advance demo | AP-C-02 |
| `hinge-demo` | Animated hinge with angle | AP-C-03 |
| `ruler-trainer` | Read a ruler/caliper to 0.1 mm | AP-B-01 |
| `make-card` | Model preview + 3D viewer + download links (props model) | (page/route level) |
| `cost-calculator` | Filament grams → cost → price, credits | AP-F-01 |
| `slicer-sim` | Layer height/infill/walls → approximate time & grams (teaching approximation, not Bambu Studio) | AP-B-BL4 |
| `filament-chooser` | Pick filament for a use case with reasons | AP-B-BL5 |
| `schedule-planner` | Plan Christmas print jobs into printer days | AP-X-01 |
| `character-card` | Build an original character card (saves locally) | AP-E-01 |
| `team-builder` | Assign 7 team roles | AP-E-02 |
| `ai-sorter` | Sort AI uses: Smart / Check / Risky | AP-D-02 |
| `format-sorter` | Sort CAD/STL/3MF/G-code | AP-B-BL3 |
| `trouble-matcher` | Match print failures to causes | AP-B-BL6 |
| `hazard-spotter` | Click hazards on a printer scene | AP-B-BL1 |
| `parts-explorer` | Click P1S parts for names + audio | AP-B-BL2 |
| `model-viewer` | WebGL STL viewer (rotate/zoom), no libraries | AP-D-01 |
| `portal-demo` | Student/queue/teacher/parent demo with fictional data | (page/route level) |
| `library` | All models + voice samples library page | (page/route level) |

Each component is self-contained (DOM + SVG/canvas), has no dependencies and needs no network.
