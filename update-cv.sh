#!/bin/zsh
# Puts your latest CV on the site. Usage:
#   ./update-cv.sh                 copies the Android CV that resume-builder's build_all.sh writes
#   ./update-cv.sh product         copies the Product CV instead
#   ./update-cv.sh ~/path/cv.pdf   copies any PDF you give it
set -e
cd "$(dirname "$0")"
case "${1:-android}" in
  android) src="$HOME/Downloads/Resume - Android/Hitham_Elbasheir_Resume.pdf" ;;
  product) src="$HOME/Downloads/Resume - Product/Hitham_Elbasheir_Resume.pdf" ;;
  *)       src="$1" ;;
esac
[ -f "$src" ] || { echo "No CV at: $src"; echo "Build it first with ~/Documents/Projects/resume-builder/build_all.sh, or pass a PDF path."; exit 1; }
mkdir -p cv && cp "$src" cv/Hitham_Elbasheir_CV.pdf
echo "CV updated from: $src"
if git rev-parse --git-dir >/dev/null 2>&1; then
  git add cv/Hitham_Elbasheir_CV.pdf && git commit -q -m "Update CV" && echo "Committed. Run 'git push' to publish it."
fi
