# Audio and voices

## What is in `audio/`
| Folder | Content |
|---|---|
| `audio/lessons/<lesson>/` | intro + one MP3 per section (`s1.mp3`…) |
| `audio/vocab/<lesson>/` | one MP3 per word and per example sentence |
| `audio/badges/` | spoken badge feedback |
| `audio/ui/` | welcome, correct, try again, challenge… |
| `audio/voices/` | one sample per voice in the Angolon voice library (for choosing voices) |

`data/audio_manifest.json` lists every clip: path, text, voice, duration and **provenance**.
All lesson narration is **GENERATED** (2026-11-28) with Kokoro-82M `bf_emma` (British female, Apache-2.0). Rates: 0.95 for narration and 0.85 for vocabulary. It is not Chris's voice and not the Chrisler clone.

## Voice rules (`data/voice_rules.json`)
- The narrator for textbook pages is `kokoro-bf_emma`.
- Story Studio's default voice (`kokoro-af_heart`) and Chrisler Voice Clone v1 are unchanged and are not used here.
- Character voices follow the canonical map in the Voice Library package (09).
- Never publish raw recordings of Chris. Clone audio is restricted.

## Re-render narration
`render/narration_scripts.json` holds the text for each clip. `render/shard*.json` contains the same clips in the Angolon `voice_audio_engine` dialogue format:
```
{"scene":"…","characters":{"N":{"voice":"kokoro-bf_emma","rate":0.95}},"lines":[{"id":"audio/lessons/ap_c_01/s1","character":"N","text":"…"}]}
```
Render with: `python tools/render.py render/shard0.json --out out0 --no-align` (inside voice_audio_engine). Then copy each `<id>.mp3` to the textbook path given by its id, and run `python3 tools/audio_manifest.py && node tools/build-bundle.mjs`.

Any other TTS (or a human recording) can be used the same way: produce MP3 files with the same names.

## Fallback
If an MP3 is missing, `js/audio.js` uses `speechSynthesis` (en-GB) and the player shows "browser voice (fallback)".

## Pronunciation spellings used for rendering
The spoken text sometimes differs from the displayed text so that the TTS reads abbreviations correctly: PLA → "P L A", PETG → "P E T G", TPU, AMS, STL, IPA, QC, AI → spelled out; 3MF → "three M F"; P1S → "P one S"; "5 mm" → "5 millimetres"; "°C" → "degrees Celsius"; "g" → "grams"; "min" → "minutes". `render/shard*.json` keeps both `text` (spoken) and `display_text` (shown).

## Quality check (2026-11-28)
16 random clips were transcribed with Whisper small.en (an automated check, not a human listening test). Mean word recall was 0.79. Full sentences were 0.8–1.0. The misses were single-word clips ("base" heard as "bass"; "spool" and "PLA" not recognised before the pronunciation fix). Clips containing abbreviations were re-rendered with the spellings above. A human should listen to a sample before classroom use.
