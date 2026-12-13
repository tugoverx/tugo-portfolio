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

The only browser-storage value used by the site is the selected language (`tugoLang` in local storage); it remains in the visitor's browser. No analytics or tracking code is included. Google Fonts and the remaining Simple Icons CDN images are requested from their providers, and external project/contact links navigate to their respective sites.

## Asset notes

- `assets/credentials/highschool-transcript.webp` is about 1.03 MB; consider re-encoding it while retaining legible text.
- `assets/world-coast.svg` is about 269 KB and contains vector paths, not embedded raster data. Simplifying/minifying the SVG is optional.
- Existing WebP equivalents are used for the hero portrait, VIA logo, and Byatskhan Laa emblem. Other original clean PNG files remain in the asset folder as unreferenced source files.
- The repository does not contain `visual-v16.js` / `visual-v16.css` or the flashcard, 25-minute timer, ranking, or constellation demos mentioned in earlier task notes; no behavior was invented for absent components.

## Academic references

- [Tamkang University history](https://about.tku.edu.tw/en/history.html) and [CSIE undergraduate program](https://csie.tku.edu.tw/csie/?page_id=1810).
- [Mongolian University of Science and Technology](https://must.edu.mn/en/) and [International Business program](https://sm.must.edu.mn/en/page/159).

Program descriptions summarize published curricula; they are not claims that every course was individually completed.
