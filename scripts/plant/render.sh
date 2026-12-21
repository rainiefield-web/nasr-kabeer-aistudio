#!/usr/bin/env bash
# Offline only. The web bundle uses the independent fast-start MP4s in public/line.
# Requires g++ with C++17 and FFmpeg with libx264 and libwebp.
set -euo pipefail
cd "$(dirname "$0")"
workdir=$(mktemp -d)
trap 'rm -rf "$workdir"' EXIT
dst=../../public/line
mkdir -p "$dst"
if [[ -z "${MASTERS:-}" ]]; then
  g++ -std=c++17 -O3 -ffast-math line.cpp -o "$workdir/plant"
fi
for i in $(seq "${1:-0}" "${2:-13}"); do
  if [[ -z "${MASTERS:-}" ]]; then
    "$workdir/plant" "$i" 144 | ffmpeg -nostdin -loglevel error -f rawvideo -pix_fmt rgb24 -s 1600x900 -r 24 -i - \
      -an -c:v libx264 -vf 'scale=1280:720:flags=lanczos,format=yuv420p' -preset veryfast -crf 18 -g 24 "$workdir/$i.mp4"
  fi
  src="${MASTERS:-$workdir}/$i.mp4"
  for size in 1152 736; do
    crf=24; cap=1480k
    if [[ $size == 736 ]]; then crf=25; cap=590k; fi
    ffmpeg -nostdin -loglevel error -i "$src" -an -c:v libx264 -threads 4 -vf "scale=$size:-2:flags=lanczos,format=yuv420p" \
      -preset medium -crf "$crf" -maxrate "$cap" -bufsize "$cap" -g 48 -movflags +faststart -y "$dst/p$i-$size.mp4"
  done
  ffmpeg -nostdin -loglevel error -ss 2.8 -i "$src" -vf scale=960:-2 -frames:v 1 -quality 79 -y "$dst/step-$i.webp"
  du -h "$dst"/p"$i"-*.mp4
done
