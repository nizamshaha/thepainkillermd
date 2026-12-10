#!/usr/bin/env python3
"""Generate realistic multilingual body-map narration MP3s using Hugging Face
Indic-Speak (bodhan-ai/indic-speak) or AI4Bharat Indic-Parler-TTS.

Reads the 44 narration scripts (11 regions x 4 languages: en, hi, gu, mr)
directly from `src/data/bodyMapNarration.ts` and writes normalized MP3 files to:
    public/audio/body-map/{lang}/{region_slug}.mp3

Usage:
    python scripts/generate_body_map_audio.py
    python scripts/generate_body_map_audio.py --model ai4bharat/indic-parler-tts
    python scripts/generate_body_map_audio.py --langs en hi --overwrite
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Dict

import numpy as np
import soundfile as sf
import torch
from transformers import pipeline

REPO_ROOT = Path(__file__).resolve().parent.parent
NARRATION_TS = REPO_ROOT / "src" / "data" / "bodyMapNarration.ts"
OUTPUT_ROOT = REPO_ROOT / "public" / "audio" / "body-map"

VOICE_DESCRIPTIONS: Dict[str, str] = {
    "en": (
        "A calm, warm Indian English physician speaking clearly at a moderate, "
        "reassuring pace in a quiet studio with crisp, natural audio."
    ),
    "hi": (
        "A calm, warm Indian Hindi speaker with clear pronunciation, speaking "
        "at a gentle, reassuring pace in a quiet studio."
    ),
    "gu": (
        "A calm, warm Gujarati speaker with clear pronunciation, speaking at a "
        "gentle, reassuring pace in a quiet studio."
    ),
    "mr": (
        "A calm, warm Marathi speaker with clear pronunciation, speaking at a "
        "gentle, reassuring pace in a quiet studio."
    ),
}


def load_narrations_via_node() -> Dict[str, Dict[str, object]]:
    """Extract BODY_MAP_NARRATION from src/data/bodyMapNarration.ts safely."""
    raw = NARRATION_TS.read_text(encoding="utf-8")
    # Match each region block: key: { slug: "...", scripts: { en: "...", ... } }
    region_pattern = re.compile(
        r"(\w+):\s*\{\s*slug:\s*\"([^\"]+)\",\s*scripts:\s*\{(.*?)\}\s*,?\s*\}",
        re.DOTALL,
    )
    lang_pattern = re.compile(r"(en|hi|gu|mr):\s*\"((?:\\.|[^\"\\])*)\"")

    data: Dict[str, Dict[str, object]] = {}
    for match in region_pattern.finditer(raw):
        region_id, slug, scripts_block = match.groups()
        scripts: Dict[str, str] = {}
        for l_match in lang_pattern.finditer(scripts_block):
            lang, text = l_match.groups()
            scripts[lang] = bytes(text, "utf-8").decode("unicode_escape")
        if scripts:
            data[region_id] = {"slug": slug, "scripts": scripts}
    if not data:
        raise RuntimeError(f"Failed to parse narration scripts from {NARRATION_TS}")
    return data


def normalize_and_export_mp3(
    audio_array: np.ndarray, sample_rate: int, mp3_path: Path
) -> None:
    """Peak-normalize audio to -1 dBFS and encode clean 128kbps mono MP3."""
    audio = np.asarray(audio_array, dtype=np.float32).squeeze()
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    if peak > 0:
        target_peak = 10 ** (-1.0 / 20.0)
        audio = audio * (target_peak / peak)

    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = Path(tmp.name)

    try:
        sf.write(str(wav_path), audio, sample_rate, subtype="PCM_16")
        cmd = [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(wav_path),
            "-ac",
            "1",
            "-ar",
            "44100",
            "-b:a",
            "128k",
            str(mp3_path),
        ]
        subprocess.run(cmd, check=True)
    finally:
        if wav_path.exists():
            wav_path.unlink()


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate 44 body-map narration MP3s with bodhan-ai/indic-speak"
    )
    parser.add_argument(
        "--model",
        default="bodhan-ai/indic-speak",
        choices=["bodhan-ai/indic-speak", "ai4bharat/indic-parler-tts"],
        help="Hugging Face TTS model ID (default: bodhan-ai/indic-speak)",
    )
    parser.add_argument(
        "--langs",
        nargs="+",
        default=["en", "hi", "gu", "mr"],
        choices=["en", "hi", "gu", "mr"],
        help="Languages to generate",
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Overwrite existing MP3 files",
    )
    args = parser.parse_args()

    narrations = load_narrations_via_node()
    device = 0 if torch.cuda.is_available() else -1
    dtype = torch.float16 if torch.cuda.is_available() else torch.float32
    print(f"Loading model '{args.model}' on {'CUDA GPU' if device == 0 else 'CPU'}...")

    tts = pipeline(
        "text-to-speech",
        model=args.model,
        device=device,
        torch_dtype=dtype,
        trust_remote_code=True,
    )

    total = len(narrations) * len(args.langs)
    done = 0

    for region_id, entry in narrations.items():
        slug = str(entry["slug"])
        scripts = entry["scripts"]
        assert isinstance(scripts, dict)

        for lang in args.langs:
            done += 1
            out_path = OUTPUT_ROOT / lang / f"{slug}.mp3"
            if out_path.exists() and not args.overwrite:
                print(f"[{done}/{total}] Skip existing: {out_path.relative_to(REPO_ROOT)}")
                continue

            text = scripts.get(lang, "")
            if not text:
                continue

            print(f"[{done}/{total}] Generating {lang}/{slug}.mp3 ...")
            forward_params = {}
            if "parler" in args.model or "indic-speak" in args.model:
                forward_params["description"] = VOICE_DESCRIPTIONS[lang]

            result = tts(text, forward_params=forward_params)
            normalize_and_export_mp3(
                result["audio"], int(result["sampling_rate"]), out_path
            )

    print(f"\nFinished! Audio files saved under: {OUTPUT_ROOT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
