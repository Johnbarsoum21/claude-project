# claude-project

3D animated videos for YouTube Shorts (9:16).

## Layout

- `repos/` — vendored third-party rendering engines/skills pulled from GitHub (code only; each engine's own `node_modules` is gitignored and reinstalled locally with `npm install`). Marketing/showcase media (galleries, trailers, thumbnails) is stripped on import to keep the repo light — only what's needed to render is kept.
- `.claude/skills/` — Claude Code skills, one per engine in `repos/`, so they can be invoked by name.
- `output/` — gitignored scratch folder for rendered MP4s. Finished videos aren't committed here (git isn't a good fit for video binaries); they're delivered directly when generated and should be uploaded to YouTube from there.

## Engines

| Engine | Source | Notes |
|---|---|---|
| `repos/explainer-video` | [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) | 133 deterministic Three.js/Canvas styles, 16:9 or 9:16, renders via Playwright + ffmpeg. Run `npm install` inside it once before rendering. |
| `repos/youtube-automation-agent` | [darkzOGx/youtube-automation-agent](https://github.com/darkzOGx/youtube-automation-agent) | Topic/repo/article → narrated video + Shorts pipeline: scripting, scene review, captions, multi-platform export packs, optional YouTube publishing (OAuth, manual approval required). Runs fully offline with no keys for local storyboards (`npm ci && npm run sample`); hosted AI providers are opt-in. MIT. |
| `repos/voicestudio` | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | Local TTS, voice cloning, dubbing and transcription (646 languages) via a REST API, for narration. Trimmed to `backend/` + `cli/` only (upstream also ships Electron/mobile/native apps, not needed here). **AGPL-3.0-only** — see `repos/voicestudio/README.md` before reusing its source elsewhere. Not installed yet: needs `uv sync` (or pip) and large `torch`/`torchaudio` downloads. |
| `repos/roblox-animation` | [wtfdivyanshh/roblox-animation-skill](https://github.com/wtfdivyanshh/roblox-animation-skill) | Blocky Roblox-style character story videos (our main format): pick character/story/location/voice, writes a scene in Three.js, times captions to a voice file (or free cartoon sounds / silent), renders via Playwright + ffmpeg. **No explicit license file** — see `repos/roblox-animation/NOTICE.md`. |

## Adding another engine

1. Clone the new repo (read-only is fine for inspection).
2. Review it before vendoring — check the license, whether it calls any external/paid service, and whether it needs anything beyond this environment before trusting it to run.
3. Copy it into `repos/<name>/`, stripped of `.git` and `node_modules`, and drop any oversized non-essential assets (demo galleries, trailers, etc.) that aren't needed to render.
4. If it ships a Claude Code skill, copy that into `.claude/skills/<name>/` too.
5. `npm install` (or the engine's equivalent) inside `repos/<name>/`.
