#!/usr/bin/env python3
"""Monta los reels y carruseles de una semana a partir de semanas/<fecha>/guion.json.
Uso: python3 scripts/build.py semanas/2026-12-14 [--sin-voz]
Deja todo en semanas/<fecha>/out/ y escribe out/manifest.json con los enlaces públicos para Metricool.
Lo ejecuta GitHub Actions (.github/workflows/build.yml); no gasta uso de Claude."""
import sys, os, json, base64, subprocess, re, glob, time
import numpy as np, soundfile as sf

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOTOR = os.path.join(RAIZ, "motor")
REPO_RAW = "https://raw.githubusercontent.com/bperezpaiva-droid/trovik-contenido/main"
SR = 48000
FPS = 30
semana = os.path.abspath(sys.argv[1]); SIN_VOZ = "--sin-voz" in sys.argv
OUT = os.path.join(semana, "out"); os.makedirs(OUT, exist_ok=True)
G = json.load(open(os.path.join(semana, "guion.json")))
rel = os.path.relpath(OUT, RAIZ).replace(os.sep, "/")

# ---------------- voz ----------------
REF_TXT = "Si tuviera un restaurante, no contestaría ni un WhatsApp... y aun así no perdería ni una reserva."
_modelo = None
def modelo():
    global _modelo
    if _modelo is None:
        import torch
        from qwen_tts import Qwen3TTSModel
        torch.set_num_threads(os.cpu_count() or 4)
        _modelo = Qwen3TTSModel.from_pretrained(os.environ.get("TTS_MODEL", "Qwen/Qwen3-TTS-12Hz-1.7B-Base"),
                                               device_map="cpu", dtype=torch.float32)
        _modelo._prompt = _modelo.create_voice_clone_prompt(ref_audio=os.path.join(MOTOR, "voz-trovik-ref.wav"), ref_text=REF_TXT)
    return _modelo

def a48(a, sr):
    if sr == SR: return a.astype(np.float32)
    import scipy.signal as ss
    return ss.resample_poly(a, SR, sr).astype(np.float32)

def recortar(a):
    e = np.abs(a); idx = np.where(e > e.max() * 0.02)[0]
    if not len(idx): return a
    return a[max(0, idx[0] - int(.04 * SR)): min(len(a), idx[-1] + int(.12 * SR))]

def nota(a):
    fr = int(.05 * SR); e = np.array([np.sqrt(np.mean(a[i:i+fr]**2)) for i in range(0, len(a) - fr, fr)]) + 1e-9
    db = 20 * np.log10(e / e.max()); voz = db > -30; huecos = run = 0
    for v in voz:
        run = 0 if v else run + 1
        if run == 10: huecos += 1
    return -huecos * 2 - (np.mean(db[voz] < -14) if voz.any() else 1) * 5

def voz_frase(texto, cache):
    ruta = os.path.join(cache, re.sub(r"[^a-z0-9]+", "-", texto.lower())[:60] + ".wav")
    if os.path.exists(ruta):
        a, sr = sf.read(ruta); return a.astype(np.float32)
    m = modelo(); tomas = []
    for _ in range(2):
        wavs, sr = m.generate_voice_clone(text=texto, language="Spanish", voice_clone_prompt=m._prompt)
        tomas.append(recortar(a48(np.asarray(wavs[0], dtype=np.float32), sr)))
    med = np.median([len(t) for t in tomas]); n_pal = len(texto.split())
    validas = [t for t in tomas if 0.6 * med <= len(t) <= 1.6 * med and len(t) / SR < n_pal * 0.75 + 1.5] or tomas
    mejor = max(validas, key=nota); sf.write(ruta, mejor, SR); return mejor

# ---------------- render ----------------
def navegador():
    from playwright.sync_api import sync_playwright
    p = sync_playwright().start()
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--allow-file-access-from-files"])
    return p, b

def render_reel(b, escenas, dur, salida_mp4):
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + os.path.join(MOTOR, "reel.html")); pg.evaluate("window.ready")
    total = pg.evaluate(f"setGuion({json.dumps(escenas, ensure_ascii=False)},{json.dumps(dur)})")
    ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", salida_mp4], stdin=subprocess.PIPE)
    for k in range(int(total * FPS)):
        ff.stdin.write(base64.b64decode(pg.evaluate(f"frame({k / FPS})")))
    ff.stdin.close(); ff.wait(); pg.close(); return total

def montar(rid, r, b, cache):
    final = os.path.join(OUT, f"{rid}.mp4")
    if os.path.exists(final): return
    esc = r["escenas"]; voces = []
    for s in esc:
        if SIN_VOZ or not s.get("voz"):
            n = len((s.get("voz") or s.get("cap") or "x").split()); voces.append(np.zeros(int(SR * max(1.6, n * .33)), np.float32))
        else:
            voces.append(voz_frase(s["voz"], cache))
    pre, post = .15, .45
    dur = [round(max(2.2, pre + len(v) / SR + post), 2) for v in voces]; dur[-1] = round(dur[-1] + 1.4, 2)
    tmp = os.path.join(OUT, f"_{rid}"); os.makedirs(tmp, exist_ok=True)
    total = render_reel(b, esc, dur, os.path.join(tmp, "video.mp4"))
    pista = np.zeros(int((total + .5) * SR), np.float32); t = 0
    for v, d in zip(voces, dur):
        i = int((t + pre) * SR); pista[i:i + len(v)] += v; t += d
    if np.abs(pista).max() > 0: pista /= np.abs(pista).max() / .9
    sf.write(os.path.join(tmp, "voz.wav"), pista, SR)
    subprocess.run(["python3", os.path.join(MOTOR, "house.py"), str(total), os.path.join(tmp, "musica.wav")], check=True, stdout=subprocess.DEVNULL)
    fo = total - 1.6
    filtro = ("[0:a]highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,equalizer=f=3000:t=q:w=1:g=2,loudnorm=I=-16:TP=-1.5[v];"
              f"[1:a]volume=-6dB,afade=t=out:st={fo}:d=1.6[m];[v]asplit[v1][v2];"
              "[m][v2]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[md];"
              "[v1][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]")
    if SIN_VOZ:
        filtro = f"[1:a]volume=-3dB,afade=t=out:st={fo}:d=1.6,loudnorm=I=-14:TP=-1.5[a]"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(tmp, "voz.wav"), "-i", os.path.join(tmp, "musica.wav"),
                    "-filter_complex", filtro, "-map", "[a]", "-ar", "48000", os.path.join(tmp, "audio.wav")], check=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(tmp, "video.mp4"), "-i", os.path.join(tmp, "audio.wav"),
                    "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "24", "-maxrate", "2500k", "-bufsize", "5000k",
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", final], check=True)
    subprocess.run(["rm", "-rf", tmp])
    print("reel", rid, f"{total:.1f}s", f"{os.path.getsize(final)/1e6:.1f} MB", flush=True)

def estaticos(b):
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + os.path.join(MOTOR, "carrusel.html")); pg.evaluate("window.ready")
    for c in G.get("carruseles", []):
        n = len(c["slides"])
        for i, s in enumerate(c["slides"]):
            ruta = os.path.join(OUT, f"{c['id']}-{i+1:02d}.jpg")
            if not os.path.exists(ruta):
                open(ruta, "wb").write(base64.b64decode(pg.evaluate(f"slide({json.dumps(s, ensure_ascii=False)},{i},{n})")))
    for r in G.get("reels", []):
        ruta = os.path.join(OUT, f"{r['id']}-portada.jpg"); p = r.get("portada") or {}
        if not os.path.exists(ruta):
            open(ruta, "wb").write(base64.b64decode(pg.evaluate(
                f"portadaReel({json.dumps(p.get('eyebrow',''))},{json.dumps(p.get('titulo',''), ensure_ascii=False)},{json.dumps(p.get('icono','spark'))})")))
    pg.close()

def manifiesto():
    url = lambda f: f"{REPO_RAW}/{rel}/{f}"
    items = []
    for r in G.get("reels", []):
        if os.path.exists(os.path.join(OUT, f"{r['id']}.mp4")):
            items.append({"id": r["id"], "tipo": "REEL", "fecha": r["fecha"], "texto": r["texto"].strip() + "\n\n" + r.get("hashtags", ""),
                          "media": [url(f"{r['id']}.mp4")], "portada": url(f"{r['id']}-portada.jpg")})
    for c in G.get("carruseles", []):
        items.append({"id": c["id"], "tipo": "CARRUSEL", "fecha": c["fecha"], "texto": c["texto"].strip() + "\n\n" + c.get("hashtags", ""),
                      "media": [url(f"{c['id']}-{i+1:02d}.jpg") for i in range(len(c["slides"]))]})
    items.sort(key=lambda i: i["fecha"])
    json.dump({"semana": G.get("semana"), "generado": time.strftime("%Y-%m-%d %H:%M"), "publicaciones": items},
              open(os.path.join(OUT, "manifest.json"), "w"), ensure_ascii=False, indent=1)

cache = os.path.join(RAIZ, ".cache-voz"); os.makedirs(cache, exist_ok=True)
solo = [a for a in sys.argv[2:] if not a.startswith("--")]
p, b = navegador()
estaticos(b)
for r in G.get("reels", []):
    if solo and r["id"] not in solo: continue
    try:
        montar(r["id"], r, b, cache)
    except Exception as e:
        print("ERROR en", r["id"], e, flush=True)
b.close(); p.stop()
manifiesto()
print("hecho", flush=True)
