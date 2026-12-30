#!/usr/bin/env bash
# Pushes the component kit to the public repository, OneKit.
# Usage, from this folder: pnpm push "What changed"
set -euo pipefail
message="${1:?Say what changed, for example: pnpm push \"Add a date picker\"}"
cd "$(dirname "$0")"

case "$(git config remote.origin.url)" in
  */BiodunDevv/OneKit | */BiodunDevv/OneKit.git) ;;
  *)
    echo "This folder is not connected to OneKit. Nothing was sent." >&2
    exit 1
    ;;
esac
if [ "$(git branch --show-current)" != main ]; then
  echo "Switch to main first: git switch main" >&2
  exit 1
fi
git add -A
git diff --cached --quiet || git commit -m "$message"
git push origin main
echo "The public kit is updated."
