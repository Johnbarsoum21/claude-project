#!/usr/bin/env bash
# bash make.sh stills 1 5 12      quick test pictures at those seconds (stills.jpg)
# bash make.sh video out.mp4      the full video with sound
set -e; cd "$(dirname "$0")"
python3 timing.py
npx esbuild episode.js --bundle --outfile=bundle.js --log-level=warning
if [ "$1" = stills ]; then shift; python3 render.py stills "$@"
else OUT="${2:-video.mp4}"; python3 render.py video; python3 audio.py
 ffmpeg -y -loglevel error -f concat -i parts.txt -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
 ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "$OUT"; fi
