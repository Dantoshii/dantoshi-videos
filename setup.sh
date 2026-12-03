#!/usr/bin/env bash
# Instala lo necesario para producir videos (idempotente). Uso: bash setup.sh
set -e
cd "$(dirname "$0")"
command -v espeak-ng >/dev/null || (apt-get install -y -q espeak-ng >/dev/null 2>&1 || (apt-get update -q >/dev/null && apt-get install -y -q espeak-ng >/dev/null))
[ -d .venv ] || python3 -m venv .venv
.venv/bin/python -c "import kokoro_onnx, soundfile, numpy, PIL" 2>/dev/null || .venv/bin/pip install -q kokoro-onnx soundfile numpy pillow
mkdir -p pipeline/models
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -s "pipeline/models/$f" ] || curl -sfL -o "pipeline/models/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"
done
[ -d pipeline/node_modules/three ] || (cd pipeline && npm install --silent --no-save three@0.160.0)
node -e "require('playwright')" 2>/dev/null || echo "AVISO: falta playwright"
python3 pipeline/build_engine.py >/dev/null
echo "setup ok"
