#!/usr/bin/env bash
set -euo pipefail

if [ -z "${GEMINI_API_KEY:-}" ]; then
  echo "ERROR: GEMINI_API_KEY is not set."
  echo "Add GEMINI_API_KEY first, then re-run: bash scripts/generate-voiceover.sh"
  exit 1
fi

GEMINI_API_BIN="${GEMINI_API_BIN:-$HOME/.local/bin/gemini-api}"
if ! command -v "$GEMINI_API_BIN" >/dev/null 2>&1; then
  GEMINI_API_BIN="gemini-api"
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_FILE="$SCRIPT_DIR/../public/voiceover-darija.wav"

"$GEMINI_API_BIN" tts \
  -f "$SCRIPT_DIR/VOICEOVER_DARIJA.txt" \
  --language ar-MA \
  --voice Puck \
  --style "Warm, clear, upbeat Moroccan Darija travel agency host guiding viewers along the streets with confident pacing" \
  --out "$OUT_FILE"

echo "OK: Generated $OUT_FILE"
