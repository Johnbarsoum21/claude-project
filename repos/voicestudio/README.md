# VoiceStudio (trimmed vendor)

Trimmed copy of [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) — only the Python `backend/` (REST API + engines) and `cli/` are kept. The upstream repo also ships an Electron desktop app, mobile app, native builds and packaging/store metadata; none of that is needed to run the backend headlessly here, so it was left out.

**License: AGPL-3.0-only.** This is more restrictive than the MIT code elsewhere in `repos/` — do not copy its source into code intended for separate (non-AGPL) distribution. Using it locally, as a service this project's own code talks to over HTTP, does not itself trigger AGPL's network-use clause for *our* code; it only governs VoiceStudio's own source. See `LICENSE` and `LICENSE-NOTICE.md`.

## Setup (not yet installed)

Requires Python ≥3.11 and `uv` (or pip) plus `torch`/`torchaudio`/`torchvision` — these are large downloads (GBs), not installed automatically when this repo was vendored.

```bash
cd repos/voicestudio
uv sync        # or: pip install -e .
python backend/main.py   # starts the REST API, default http://localhost:3900
```

Models download on first use (no model weights are bundled here).

## Use via the Claude skill

See `.claude/skills/voicestudio/SKILL.md` — it talks to the running backend's REST API (`/health`, `/openapi.json`, `/v1/audio/voices`, etc.) for TTS, voice cloning, dubbing and transcription.
