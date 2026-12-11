import numpy as np, soundfile as sf, sys
from scipy.signal import lfilter
SR = 48000; BPM = 120; beat = 60 / BPM; s16 = beat / 4
dur = float(sys.argv[1]); out_path = sys.argv[2]
IMPACT = float(sys.argv[3]) if len(sys.argv) > 3 else None
N = int(SR * dur); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(21)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def add(sig, t, g=1.0, pan=0.0, dst=None):
    i = int(t * SR)
    if i >= N: return
    s = sig[: N - i] * g
    a, b = dst if dst else (L, R)
    a[i:i + len(s)] += s * (1 - max(pan, 0)); b[i:i + len(s)] += s * (1 + min(pan, 0))
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def lp(x, a): return lfilter([a], [1, a - 1], x)
def hp(x, a): return x - lp(x, a)
def kick():
    n = int(.4 * SR); t = np.arange(n) / SR; f = 46 + 120 * np.exp(-t * 40)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .2)
    return np.tanh(1.8 * s) + rng.normal(0, 1, n) * env(n, .0005, .004) * .3
def clap():
    n = int(.3 * SR); nz = hp(rng.normal(0, 1, n), .15)
    e = sum(env(n, .001, .01) * (np.arange(n) >= int(k * SR)) for k in (0, .01, .021)) + env(n, .001, .12) * .7
    return lp(nz, .5) * e
def hat(open_=False):
    n = int((.22 if open_ else .05) * SR); nz = hp(rng.normal(0, 1, n), .6)
    return nz * env(n, .001, .07 if open_ else .012)
def organ(ms, n):  # stab tipo piano/organo house
    t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        f = hz(m)
        for k, a in [(1, 1), (2, .5), (3, .25), (4, .15)]:
            s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (6 + 3 * k))
    return lp(s / len(ms), .35) * np.minimum(t / .002, 1)
def bassn(m, n):
    t = np.arange(n) / SR; ph = (hz(m) * t) % 1
    s = lp(2 * ph - 1, .04) * 1.4 + .6 * np.sin(2 * np.pi * hz(m) * t)
    return s * env(n, .003, .18)
def pad(ms, n):
    t = np.arange(n) / SR; s = np.zeros(n)
    for m in ms:
        for d in (-.004, .004):
            ph = (hz(m) * (1 + d) * t) % 1; s += 2 * ph - 1
    return lp(s / (2 * len(ms)), .03) * np.minimum(t / .5, 1)

# Am9 - Fmaj7 - Cmaj9 - G  (house luminoso)
prog = [(45, [60, 64, 67, 71]), (41, [57, 60, 64, 69]), (48, [55, 59, 62, 64]), (43, [55, 59, 62, 67])]
bar = 4 * beat; nb = int(np.ceil(dur / bar)) + 1
musL = np.zeros(N); musR = np.zeros(N)
pump = np.ones(N)
for b in range(nb):
    root, ch = prog[b % 4]; t0 = b * bar
    add(pad(ch, int(bar * SR)), t0, .12, dst=(musL, musR))
    # stabs sincopados (patron clasico)
    for pos in (0.5, 1.5, 2.25, 3.0, 3.5):
        add(organ(ch, int(.5 * SR)), t0 + pos * beat, .38, pan=(.2 if pos % 1 else -.2), dst=(musL, musR))
    # bajo en contratiempo
    for q in range(4):
        add(bassn(root - 12 + (12 if q == 3 else 0), int(beat * .45 * SR)), t0 + q * beat + beat / 2, .45, dst=(musL, musR))
    for q in range(4):
        tq = t0 + q * beat
        add(kick(), tq, .95)
        i = int(tq * SR); m = min(N, i + int(.25 * SR))
        if i < N: pump[i:m] = np.minimum(pump[i:m], .25 + .75 * np.linspace(0, 1, m - i) ** 1.3)
        if q in (1, 3): add(clap(), tq, .42)
        add(hat(True), tq + beat / 2, .2, .25)
        for h in (1, 3): add(hat(), tq + h * s16, .09, -.25)
musL *= pump; musR *= pump
L += musL; R += musR
if IMPACT:
    n = int(2.0 * SR); t = np.arange(n) / SR; u = t / t[-1]
    nz = rng.normal(0, 1, n); rise = (lp(nz, .03) * (1 - u) + hp(nz, .5) * u) * u ** 2
    add(rise, IMPACT - 2.0, .45)
    n = int(1.8 * SR); t = np.arange(n) / SR
    boom = np.tanh(2 * np.sin(2 * np.pi * np.cumsum(36 + 90 * np.exp(-t * 7)) / SR) * env(n, .001, .6))
    add(boom, IMPACT, .8); add(hp(rng.normal(0, 1, n), .4) * env(n, .001, .5), IMPACT, .2)
    add(organ([69, 72, 76, 81], int(1.5 * SR)), IMPACT, .5)
out = np.stack([L, R], 1)
fi = int(.15 * SR); fo = int(1.4 * SR)
out[:fi] *= np.linspace(0, 1, fi)[:, None]; out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out = np.tanh(out / np.abs(out).max() * 1.5) * .8
sf.write(out_path, out, SR); print('ok')
