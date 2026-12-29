---
name: blocky-animation
description: Make a bright 30-second vertical blocky 3D (Roblox-style) story video with captions, music and voice. Use when someone shares this skill or its GitHub link, or asks for a blocky or Roblox-style animation, Reel, Short or TikTok.
---

# Blocky animation maker

> Vendored at `repos/roblox-animation/` in this project (its `scripts/` dir holds `setup.sh`, `engine.js`, etc. referenced below). Run `bash repos/roblox-animation/scripts/setup.sh <project-dir>` to set up a new episode's working folder, not inside the skill folder itself.

The person picks from menus. You do everything else and hand back a finished MP4. No paid account is needed.

## 1. Ask with options, never with open questions

Use the question tool (AskUserQuestion or similar) if you have one. Otherwise print short numbered lists.

Ask all four in one go: **character, story, location, voice**. For each, show the first three choices from [references/menus.md](references/menus.md), and make the fourth **"More options"**. If they pick "More options", ask only that question again with the next three, and "More options" again until the list ends. The last page also offers **"My own idea"**. Accept anything they type at any time.

Extra rules for the answers:
- **"Me, from my photo"**: ask for one clear front-facing photo of themselves. Turn hair, brows, glasses and clothes into a blocky cartoon. Ask whether they want their real skin tone or a brighter toy-like color; don't choose for them. Never put the photo in the project folder or on GitHub.
- **Reference pictures**: copy the general style only. Don't recreate logos, brand clothing or known characters.
- **Voice**: use only the one they picked. Never sign up for, connect or spend credits on a voice service unless they chose it. For ElevenLabs or another tool, follow [references/voice.md](references/voice.md).
- Don't ask about anything else. Choose the second location, side characters, colors and camera yourself. Keep every scene bright: blue sky, sunlight, strong colors, nothing gloomy.

After the last answer, start at once. Don't wait for approval of a plan.

## 2. Set up

```bash
bash scripts/setup.sh ./my-video
```

This copies the kit to `my-video` and installs what it needs (Node, Python and ffmpeg must exist). Work in `my-video`, not in the skill folder.

## 3. Write the script

Edit `script.json`. One narrator tells it in the first person, like a childhood memory. Aim for 75 to 95 words, 12 to 15 short lines:

1. **Rule** (first 3 seconds): "In this town, ..." and the impossible rule. Show it happening straight away.
2. **Two quick examples**, the second much bigger than the first.
3. **The cost**: the rule goes wrong.
4. **The flip** (last 5 seconds): a short, warm line that changes what the rule meant.

Each line has an `id`, its `text`, and optionally `mouth`: the character whose lips move (`hero`, `mom`, `teacher` or any name you use in `talk()`). Set `voice` to `cartoon` or `silent`; it is ignored when a voice file is present.

## 4. Add the voice

Put the audio in the folder as `voice.mp3`, `voice.wav` or `voice.m4a`. `timing.py` finds when each word is spoken, and the captions, lips, music and scenes follow it. Get the voice **before** animating, so you render only once.

## 5. Animate

- `episode.js` is a complete example ("Every Lie Makes You Taller"). To make that story, change only the hero on the `const boy=` line.
- For any other story, copy `episode-template.js` over `episode.js`, set `HERO`, `PLACE_A`, `PLACE_B`, and write the acting. It must show what the words say: build the story's own props and effects, don't leave the template's generic poses.
- Helpers and examples are in [references/animating.md](references/animating.md).

## 6. Check, then render once

```bash
bash make.sh stills              # 12 pictures across the video, in stills.jpg
bash make.sh stills 2.5 7 14     # or chosen seconds
bash make.sh video my-video.mp4  # full 1080x1920 video with sound, a few minutes
```

Look at `stills.jpg` before rendering. Fix it if a face is hidden or cut off, a prop covers the speaker, a caption sits on a face, or a scene looks dark. Run the video render in the foreground with a long timeout.

## 7. Hand it over

Send the MP4 with one short line on what it is. If you can't listen to audio, say so and ask them to play it once with sound. Then offer three next steps as options: change something, another language, or a new episode with the same character.
