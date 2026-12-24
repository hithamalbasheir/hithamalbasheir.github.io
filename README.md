# Portfolio

The site is `index.html` plus `img/` and `cv/`. No build step. Live at https://hithamalbasheir.github.io

## Update the CV
1. Edit `~/Documents/Projects/resume-builder/content.js` and run its `build_all.sh`.
2. Run `./update-cv.sh` (Android CV) or `./update-cv.sh product`, or `./update-cv.sh path/to/any.pdf`.
3. `git push`. GitHub Pages republishes in about a minute.

## Booking link
The booking link is `CAL`, `CAL_LINK` and `CAL_NS` near the top of the main script in `index.html`.
Clear `CAL` to hide every "Book" button. The button text says 15 minutes, matching the cal.com event.

## Hosting
GitHub Pages serves this repo (`hithamalbasheir.github.io`) from `main`. Push to publish. A custom domain can be added later in the repo's Pages settings.

## Colours
`tools/gen-colors.mjs` regenerates the Material You schemes with `@material/material-color-utilities`.
