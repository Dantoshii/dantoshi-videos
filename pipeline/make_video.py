#!/usr/bin/env python3
"""Convierte un plan JSON (guion por escenas) en un MP4 vertical terminado.

Uso:  python pipeline/make_video.py planes/2026-12-04_a.json  [--preview]
Salida: salida/<id>.mp4  (+ salida/<id>_preview.jpg con fotogramas de revisión)

El plan: {"id": "...", "title": "...", "scenes": [{"text": "narración", "preset": "bible", "params": {...}, "overlay": {...}}, ...]}
"""
import json, subprocess, sys, pathlib, os, shutil
ROOT = pathlib.Path(__file__).resolve().parent.parent
P = ROOT / 'pipeline'
KOKORO = P / 'models'
PY = sys.executable
VOICE, SPEED = 'em_alex', 0.97
GAP, TAIL = 0.6, 0.4


def run(cmd, **kw):
    print('+', ' '.join(map(str, cmd))[:200], flush=True)
    subprocess.run(cmd, check=True, **kw)


def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]).decode())


def tts(text, out):
    from kokoro_onnx import Kokoro
    import soundfile as sf
    global _K
    try:
        _K
    except NameError:
        _K = Kokoro(str(KOKORO / 'kokoro-v1.0.onnx'), str(KOKORO / 'voices-v1.0.bin'))
    s, sr = _K.create(text, voice=VOICE, speed=SPEED, lang='es')
    raw = str(out) + '.raw.wav'
    sf.write(raw, s, sr)
    run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', raw, '-af',
         'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', str(out)])
    os.remove(raw)


def main():
    plan_path = pathlib.Path(sys.argv[1]).resolve()
    preview_only = '--preview' in sys.argv
    plan = json.loads(plan_path.read_text())
    vid = plan['id']
    work = ROOT / 'trabajo' / vid
    work.mkdir(parents=True, exist_ok=True)
    outdir = ROOT / 'salida'
    outdir.mkdir(exist_ok=True)
    # 1) voz
    durs = []
    for i, sc in enumerate(plan['scenes']):
        f = work / f'v{i}.wav'
        if not f.exists():
            tts(sc['text'], f)
        durs.append(dur(f))
    bounds = [0.0]
    for i, d in enumerate(durs):
        bounds.append(round(bounds[-1] + d + GAP + (TAIL if i == len(durs) - 1 else 0), 3))
    starts = [0.15] + [round(b + .3, 3) for b in bounds[1:-1]]
    total = bounds[-1]
    plan['bounds'] = bounds
    (work / 'plan_full.json').write_text(json.dumps(plan, ensure_ascii=False))
    print(f'duración total {total:.1f}s', flush=True)
    # 2) video 3D
    if preview_only:
        times = [round((bounds[i] + bounds[i + 1]) / 2, 2) for i in range(len(durs))]
        run(['node', str(P / 'render.js'), str(work / 'plan_full.json'), 'preview', str(work)] + [str(x) for x in times])
        return
    vraw = work / 'video.mp4'
    run(['node', str(P / 'render.js'), str(work / 'plan_full.json'), 'full', str(vraw), str(total)])
    # 3) efectos (sin música ni ruidos continuos)
    run([PY, str(P / 'sfx.py'), str(work / 'plan_full.json'), str(work / 'sfx.wav')])
    # 4) mezcla
    inputs, filt = [], ''
    for i, st in enumerate(starts):
        inputs += ['-i', str(work / f'v{i}.wav')]
        ms = int(st * 1000)
        filt += f'[{i}:a]aresample=48000,adelay={ms}|{ms}[v{i}];'
    n = len(starts)
    filt += ''.join(f'[v{i}]' for i in range(n))
    filt += (f'amix=inputs={n}:normalize=0,aformat=channel_layouts=stereo,highpass=f=80,equalizer=f=160:t=q:w=1:g=2.5,'
             f'equalizer=f=3000:t=q:w=1.5:g=2,acompressor=threshold=-22dB:ratio=3:attack=5:release=150,aecho=0.85:0.45:40|75:0.14|0.08,'
             f'apad,atrim=0:{total},asplit=2[voz][sc];[{n}:a]volume=0.22[b0];[b0][sc]sidechaincompress=threshold=0.02:ratio=4:attack=20:release=400[fx];'
             f'[voz][fx]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aformat=sample_rates=48000[a]')
    mix = work / 'mezcla.wav'
    run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y'] + inputs + ['-i', str(work / 'sfx.wav'), '-filter_complex', filt, '-map', '[a]', '-t', str(total), str(mix)])
    # 5) exportación compatible (H.264 Main + AAC)
    final = outdir / f'{vid}.mp4'
    run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', str(vraw), '-i', str(mix), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-profile:v', 'main', '-level', '4.1',
         '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '21', '-maxrate', '2500k', '-bufsize', '5000k', '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2',
         '-t', str(total), '-movflags', '+faststart', str(final)])
    # 6) control: silencios y hoja de fotogramas
    sil = subprocess.run(['ffmpeg', '-nostdin', '-i', str(final), '-af', 'silencedetect=n=-40dB:d=1.0', '-f', 'null', '-'], capture_output=True, text=True).stderr.count('silence_start')
    times = [round((bounds[i] + bounds[i + 1]) / 2, 2) for i in range(len(durs))]
    shots = []
    for k, tm in enumerate(times):
        f = work / f'chk_{k}.png'
        run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-ss', str(tm), '-i', str(final), '-frames:v', '1', '-vf', 'scale=180:-1', str(f)])
        shots.append(str(f))
    run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y'] + sum([['-i', s] for s in shots], []) + ['-filter_complex', f'hstack=inputs={len(shots)}', str(outdir / f'{vid}_preview.jpg')])
    print(json.dumps({'video': str(final), 'duracion': total, 'silencios_mayores_1s': sil, 'preview': str(outdir / f'{vid}_preview.jpg')}, ensure_ascii=False))


if __name__ == '__main__':
    main()
