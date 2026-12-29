# Voices

Whatever the choice, the video needs one audio file of the whole script, in one go, 24 to 29 seconds long. Name it `voice.mp3` (or `.wav`, `.m4a`) in the project folder.

**Cartoon talking sounds:** no file. Set `"voice": "cartoon"` in `script.json`.

**Only music and captions:** no file. Set `"voice": "silent"`.

**Their own voice:** give them the full script as one block to read aloud, and ask for the recording as an attachment. Suggest a quiet room, a playful start and a soft ending.

**ElevenLabs** (only if they picked it):
1. If its connector is available, check the credits left first and say roughly what it will use (about one credit per character). If it isn't connected, offer to connect it, or give them the script to paste on the site and attach the MP3.
2. For the viral style, choose a young, energetic voice made for social media. Offer three voices as options if they want to compare.
3. Use one narrator for everything. With a model that takes directions, add a few in brackets: `[playful, fast storytelling]` at the start, `[worried]` at the turn, `[quiet, emotional]` before the flip, `[warm]` at the end. Keep those out of `script.json`.
4. Download the audio. If this workspace blocks the download, don't work around it: give the person the link and ask them to attach the file here.
5. If the result lists exact word times, save them as `words.json`: `[["In",0.08,0.12],["this",0.16,0.32],...]`, without the bracketed directions and in the same order as `script.json`.

**Another free tool:** ask which one, with options if you know some that suit their device. If you can't run it here, give them the script and ask for the audio file.

Remind them once to check the voice tool's rules on credit and commercial use before posting.

**Length:** if the voice runs past 29 seconds, cut words from the script and make it again. Speeding it up with `ffmpeg -i voice.mp3 -af atempo=1.1 fast.mp3` is fine up to about 1.2.
