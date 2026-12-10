# Generating Realistic Body Map Audio (`bodhan-ai/indic-speak`)

All 44 narration clips (11 body regions × 4 languages: `en`, `hi`, `gu`, `mr`) are pre-generated as normalized `.mp3` files in:

```
public/audio/body-map/{lang}/{region}.mp3
```

If an `.mp3` file is not present yet, the website automatically falls back to the browser's Web Speech API (`window.speechSynthesis`) so there is never a silent failure.

---

## Option A: Free Google Colab T4 GPU (~3 minutes, recommended if no local NVIDIA GPU)

1. Open [Google Colab](https://colab.research.google.com/), create a new notebook, and select **Runtime → Change runtime type → T4 GPU**.
2. Run this cell to clone the repo, install dependencies, and generate all 44 `.mp3` files:

```bash
!git clone https://github.com/nizamshaha/thepainkillermd.git
%cd thepainkillermd
!pip -q install transformers torch soundfile accelerate parler-tts
!apt-get -qq install -y ffmpeg
!python scripts/generate_body_map_audio.py --model bodhan-ai/indic-speak
```

3. Zip and download the generated audio folder, then extract it into `public/audio/body-map/` in your local repo and push to `main`:

```bash
!zip -r body-map-audio.zip public/audio/body-map
from google.colab import files
files.download("body-map-audio.zip")
```

---

## Option B: Run Locally (NVIDIA GPU or CPU)

```bash
pip install transformers torch soundfile accelerate
python scripts/generate_body_map_audio.py --model bodhan-ai/indic-speak
```

Optional flags:
- `--model ai4bharat/indic-parler-tts` — use AI4Bharat Indic-Parler-TTS instead
- `--langs en hi` — generate only specific languages
- `--overwrite` — regenerate existing `.mp3` files
