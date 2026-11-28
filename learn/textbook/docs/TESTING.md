# Testing

## Automated smoke test (headless Chrome, SIMULATED; not a classroom test)
```
cd tests && npm i puppeteer-core && CHROME=/path/to/chrome node smoke.mjs .. out
```
It opens every route and every lesson page, mounts every component and checks for console errors and missing files. It also checks that the WebGL 3D viewer renders, and takes desktop and phone screenshots. Results go to `tests/out/smoke_results.json`.

Latest results are recorded in `docs/TEST_RESULTS.md`.

## Manual acceptance checklist (do this before using with a class)
- [ ] index.html opens offline by double-click (Windows + Mac)
- [ ] Listen buttons play MP3s; sound is clear on the classroom speakers
- [ ] Gear and lever simulations respond to the sliders
- [ ] 3D viewer rotates models (drag) on the classroom PC
- [ ] Quiz feedback plays; score is saved after reload
- [ ] Words page export downloads a .txt that Angolon Words imports
- [ ] Print / PDF produces a readable A4 page
- [ ] A Hungarian teacher has checked the HU vocabulary
- [ ] Test-print the name tag, star and calibration cube on the P1S before the Christmas workshop
