# Integration notes — learn.angoloniskola.hu and the Prime Portal (NOT deployed)

Nothing has been deployed or connected. These are preparation notes only.

## A. learn.angoloniskola.hu (static hosting)
The whole folder is static. Upload it unchanged to any path, e.g. `https://learn.angoloniskola.hu/plus/`. It uses relative paths only.
- Recommended headers: `Cache-Control: max-age=86400` for `audio/` and `models/`; `no-cache` for `index.html` and `data/bundle.js`.
- Audio is about 30 MB. Use a separate `audio/` CDN path if needed by changing nothing but the hosting.
- Deep links: `index.html#/lesson/AP-X-01/0`, `#/pathway/B`, `#/words`, `#/library`.

### Embed in another page (iframe)
```html
<iframe src="/plus/index.html?embed=1#/lesson/AP-C-01/0" style="width:100%;height:80vh;border:0" allow="autoplay; fullscreen"></iframe>
```
`?embed=1` hides the top bar. To receive progress events, set `parentOrigin` in `js/config.js` to the parent site's origin. The textbook then posts:
```json
{"source":"angolon-plus","version":1,"type":"quiz:complete","payload":{"lesson":"AP-C-01","score":4,"total":5},"ts":"…"}
```
Events: `lesson:open {lesson,page}`, `quiz:complete {lesson,score,total}`, `lesson:complete {lesson,badges}`. No names or personal data are sent; the parent page links events to its logged-in user.
On the same page (no iframe), listen with `window.addEventListener('angolonplus', e => e.detail)`.

## B. Prime Portal — three tiers (student / teacher / parent)
The demo at `#/portal` shows the intended screens with **fictional data only** (`data/demo_portal.json`). Real data must live in the portal's own backend, never in this folder.
Prime Portal belongs to Prime Kids (Nati's organisation); Angolon and FlowPoint are separate. Agree ownership and data-processing terms before connecting anything.

| Tier | Sees | Data contract |
|---|---|---|
| Student | own lessons, badges, credits, queue status, recommendations | `progress` (lesson, quiz, done), `badges[]`, `credits`, `jobs[]` (print_job.schema.json) |
| Teacher | class progress, approval queue, rubric, QC and maintenance logs | jobs, credit ledger (credit_entry.schema.json), QC, maintenance CSV structures |
| Parent | weekly summary only | `parent_summary` text, badges earned, upcoming showcase |

Data formats:
- `data/curriculum.json`: schema `angolon-plus/curriculum@1`, with lesson ids, pathways, badges (id, title, requirement, svg/png).
- `exports/printing_ops/*.schema.json`: print job and credit entry (JSON Schema 2020-12).
- `exports/printing_ops/*.csv`: header-only templates, ready to import into Google Sheets or a database.

## C. Angolon Words
Import any `exports/angolon_words/*.txt` file (format `English = Hungarian`). Angolon Words was not changed.

## D. Daily ChatGPT/Gmail recommendation automation
`exports/recommendations.json` maps keywords (bike, christmas, money, AI…) → lesson, vocab file, speaking challenge, listening clip and deep link. The automation can read it as reference data. The automation itself was **not** modified.

## E. Level tests
The textbook's quick level check is only a guide. Official levels come from the existing Angolon level tests, which were not accessed or changed. To link them, store the official CEFR level per student in the portal and filter lessons by `cefr`.

## F. Privacy and safety
- No student records live in this package. Portal demo data is fictional.
- Shared queue screens show initials only.
- Only authorised adults operate the printer. Printed parts are never for safety-critical uses.
- The Angolon English Portal (Chris's private admin dashboard) is unrelated to this package and was not touched.
