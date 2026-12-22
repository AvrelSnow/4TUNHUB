#!/usr/bin/env bash
# Renders every shot in shots.json, one clean Blender run each.
# usage: bash render-all.sh <out dir> [--preview] [shot ...]
set -e
here="$(cd "$(dirname "$0")" && pwd)"
blender="${BLENDER:-/c/Program Files/Blender Foundation/Blender 4.5/blender.exe}"
scene="${SCENE:-D:/Mechanical engineering portfolio projects/production/anim_revA/blender/reducteur_animation_final.blend}"
out="$1"; shift
flag=""; [ "$1" = "--preview" ] && { flag="--preview"; shift; }
shots="$*"
[ -z "$shots" ] && shots=$(node -e "console.log(Object.keys(require(process.argv[1]).shots).join(' '))" "$here/shots.json")
for s in $shots; do
  "$blender" -b "$scene" --python "$here/render.py" -- "$here/shots.json" "$out" "$s" $flag 2>&1 | grep -E "WROTE|Error|Traceback" || true
done
