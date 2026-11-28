"""Rebuild data/audio_manifest.json from data/narration_scripts.json + files present in audio/.
Usage: python3 tools/audio_manifest.py   (no dependencies; uses ffprobe for durations if available)"""
import json,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=json.load(open(os.path.join(R,'data/narration_scripts.json')))
def dur(p):
    try: return round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]).strip()),2)
    except Exception: return None
out=[]
for s in S:
    p=os.path.join(R,s['file']); ex=os.path.exists(p)
    out.append(dict(s, exists=ex, duration_s=dur(p) if ex else None, voice='kokoro-bf_emma', provenance='GENERATED 2026-11-28 by Grok with Kokoro-82M (Apache-2.0) via the Angolon voice_audio_engine; not a human recording; not Chris\'s voice', fallback='browser speechSynthesis en-GB'))
json.dump(out,open(os.path.join(R,'data/audio_manifest.json'),'w'),indent=1,ensure_ascii=False)
print(sum(o['exists'] for o in out),'/',len(out),'audio files present')
