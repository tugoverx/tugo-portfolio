# TUGO.DEV — Portfolio

A responsive, bilingual (English / Mongolian) portfolio built with static HTML, CSS, and vanilla JavaScript. No build system, framework, or package manager is required.

## Run locally

1. Open a terminal in the `Tugo_Portfolio` folder.
2. Run `python -m http.server 8000`.
3. Visit `http://localhost:8000/`.

The hero video is bundled at `background-video/background.mp4` (about 9.1 MB). To replace it, overwrite that file with a silent, looping MP4 using the same path. The page also tries `background.mp4` beside `index.html`, then displays its animated gradient fallback if video playback is unavailable. Compress the video with a local tool such as FFmpeg or HandBrake (H.264, no audio, and a resolution/bitrate appropriate for a decorative background) before publishing.

## File structure

- `index.html` — semantic page markup, static CV links, SEO metadata, and dialogs.
- `styles.css` — all site styles, including the consolidated glass, polish, and document-gallery styling.
- `main.js` — language selection, navigation, dialogs, image fallbacks, skill marquee, and motion behavior.
- `assets/` — self-hosted site and project imagery, logos, CVs, and academic documents.
- `background-video/background.mp4` — decorative hero video.

Serve these files directly from any static host. There is no build or deployment step.

## Privacy and publishing

The site includes the owner's CV, diploma, scholarship records, certificates, and high-school transcript. These files are served publicly with the site. **Review or redact personal identifiers, grades, signatures, and document numbers before deployment.**

The only browser-storage value used by the site is the selected language (`tugoLang` in local storage); it remains in the visitor's browser. No analytics or tracking code is included. Google Fonts are requested from Google; the Simple Icons SVGs are self-hosted. External project/contact links navigate to their respective sites.

## Asset notes

- `assets/credentials/highschool-transcript.webp` is about 1.03 MB. A local quality-90 re-encode saved only about 2%, so the original remains unchanged; revisit if a better source or document-specific optimizer is available.
- `assets/world-coast.svg` is about 269 KB and contains vector paths, not embedded raster data. Simplifying/minifying the SVG is optional.
- The five local BRAT, Liquid Chrome, and MUST images use WebP replacements, reducing their combined size from about 2.39 MB to 308 KB (about 87%).
- `assets/icons/brands/` contains self-hosted [Simple Icons](https://github.com/simple-icons/simple-icons) SVGs ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)); the represented brand names and marks remain subject to their owners' trademark rights.
- The oversized `taiwan-moe-clean.png`, `byatskhan-laa-clean.png`, `presidential-2100-clean.png`, `via-logo-clean.png`, and `azure-ai900-badge-clean.png` files are unreferenced source images; corresponding WebP assets are present in `assets/`. The page uses local optimized imagery instead of these PNG sources.

## Academic references

- [Tamkang University history](https://about.tku.edu.tw/en/history.html) and [CSIE undergraduate program](https://csie.tku.edu.tw/csie/?page_id=1810).
- [Mongolian University of Science and Technology](https://must.edu.mn/en/) and [International Business program](https://sm.must.edu.mn/en/page/159).

Program descriptions summarize published curricula; they are not claims that every course was individually completed.

## V16 — Interactive project visuals

- Added a bilingual, keyboard-accessible skills/project constellation that highlights technologies and opens the existing project case studies.
- Added small local-only flashcard, focus-timer, and ranking interactions; they do not send or persist user input.
- Added page-to-page screenshot reveal controls for the VIA ESG and Brillify homepage/interior-page screenshots. These are not presented as redesign before/after comparisons.
- Added a documented 60% outreach-growth metric and context to the Mongolia–Taiwan route graphic.
- The V16 interactions are consolidated into `main.js` and `styles.css`; no versioned patch files are loaded.
