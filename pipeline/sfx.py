#!/usr/bin/env python3
"""Efectos puntuales (sin música ni ruidos continuos): impacto al inicio, transición en cada corte,
campanita suave al aparecer cada versículo y un retumbe grave en escenas oscuras. Uso: sfx.py plan_full.json salida.wav"""
import json, sys, numpy as np, soundfile as sf
plan = json.load(open(sys.argv[1])); Bd = plan['bounds']; SR = 48000; DUR = Bd[-1]; N = int(SR * DUR)
rng = np.random.default_rng(len(plan['id'])); out = np.zeros((N, 2))
def add(st, sig, pan=0.0, g=1.0):
    i = int(st * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * g; out[i:j, 0] += s * np.sqrt((1 - pan) / 2); out[i:j, 1] += s * np.sqrt((1 + pan) / 2)
def lp(x, a):
    y = np.empty_like(x); acc = 0.0
    for k in range(len(x)): acc += a * (x[k] - acc); y[k] = acc
    return y
def tt(d): return np.arange(int(d * SR)) / SR
def thud(d=1.2, f0=60):
    t = tt(d); f = 30 + f0 * np.exp(-t * 10); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.5)
    m = int(.04 * SR); s[:m] += rng.standard_normal(m) * .4 * np.linspace(1, 0, m); return s
def whoosh(d=.5):
    t = tt(d); x = lp(rng.standard_normal(len(t)), .08); return (x - lp(x, .01)) * np.sin(np.pi * t / d) ** 2 * 3
def bell(f=1320):
    t = tt(1.0); return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * (4 + r)) / r for r in (1, 2.0, 3.0))
add(0, thud(), 0, .55)
for b in Bd[1:-1]: add(b - .3, whoosh(), rng.uniform(-.5, .5), .14)
DARK = {'altar_fire', 'abyss', 'chains', 'carved_text', 'giant', 'cave_candle', 'scroll_fire', 'dark_vs_light'}
for i, sc in enumerate(plan['scenes']):
    ov = sc.get('overlay', {})
    if 'card' in ov: add(Bd[i] + ov['card'].get('at', 1.2), bell(), 0, .07)
    if sc.get('preset') in DARK: add(Bd[i] + .3, thud(1.6, 40), 0, .3)
    if 'poll' in ov: add(Bd[i] + ov['poll'].get('at', 1), bell(990), 0, .1)
out /= max(1e-6, np.abs(out).max()) / .8
sf.write(sys.argv[2], out.astype(np.float32), SR); print('sfx ok')
