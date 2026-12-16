# Portfolio site (static, GitHub Pages)

## Put it online
1. Copy everything in this folder into the root of the repo `Solu-victoria/solu-victoria.github.io` (index.html must be at the top level).
2. Commit and push. In the repo, Settings > Pages, set the source to the main branch, root folder.
3. The site appears at https://solu-victoria.github.io

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000 (opening index.html directly also works, but use a server for the most reliable result).

## What to fill in
- Search every file for `[` to find placeholders (the browser console also lists any left on the home page).
- Text for projects, publications and the timeline lives in `js/data.js`. The page text lives in `index.html`.
- Photos and illustrations: see `assets/img/README.txt`. CV: `assets/Victoria_Ofuasia_CV.pdf`.
- Check every claim marked [ADD] against your CV before publishing. Nothing was invented, so blanks are blanks.
- The page shows research themes under each project (the `themes` field). The notes in the brief about specific labs are deliberately not shown anywhere.

## Animations (your sprite files)
- `assets/sprites/*.webp` are your GIFs cut into frame strips; `js/sprites-manifest.js` holds their sizes.
- Hero: walk cycle crosses the page while its frames loop, then she opens the laptop and types. The walk loop and the horizontal movement are separate, so speed can be changed without touching the frames (`speed=H*.6` in js/main.js).
- About: the "laptop pickup" clip plays once when scrolled into view.
- Footer: she closes the laptop, waves, then walks off to the left. The table and closed laptop stay put (cut from the last frame of the close-laptop sprite).
- Controls (bottom left): Replay, Pause, Sound, Reduce motion. The system "reduce motion" setting is respected automatically.
- Not used: `Animated_Walking_Woman_Cycle.gif` and `victoria-walk-front.webp`. They are free to use for another scene.
- Sound is off by default. Key clicks are synthesised, so there is nothing to license. Optional music: see `assets/audio/LICENSE.txt`.

## Not in the public site
No application, admissions or institution branding appears in the text, metadata or descriptions.
