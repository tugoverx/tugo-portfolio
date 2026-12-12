# TUGO.DEV — Portfolio

A responsive, bilingual (English / Mongolian) portfolio built with HTML, CSS, and JavaScript. Images and personal academic documents are supplied by the portfolio owner; project links point to the original work.

## Run locally

1. Open a terminal in the `Tugo_Portfolio` folder.
2. Place your working MP4 video at `background-video/background.mp4` (or `background.mp4` beside `index.html`). The animated gradient fallback is used when the MP4 is absent or cannot be decoded.
3. Run `python -m http.server 8000`.
4. Open `http://localhost:8000/` and use `Ctrl+Shift+R` to refresh after replacing an older version.

The background video loops muted and becomes dimmer as you scroll. The animated gradient remains available when the MP4 is absent or cannot be decoded.

## V11 changes

- Replaced the top-left branding with a large **icon-only** monogram (`assets/tugo-mark.svg`).
- Moved the portrait to the **left** of the intro text on desktop; both stack naturally on mobile.
- Rebuilt the two university cards with larger centered insignias, prominent program titles, dates, founding history, and clear descriptions of each program's curriculum.
- Used the real ШУТИС crest source, removed the CSS collision that displayed fallback text over the logo, and included `assets/must-badge-fallback.webp`, a crop from the owner's screenshot, for offline use. The online emblem is loaded from the university website.
- Rebuilt **Documents & awards** as a compact, seamlessly repeating carousel, with category titles above the documents: Academic degree, Scholarships, General education, and Professional certification.
- Document carousel **pauses on hover and keyboard focus**. The Pause/Resume button also makes the strip manually scrollable on touch devices. Clicking an original document opens the same full-size document dialog.
- Kept the Presidential Scholarship ceremony photograph as a separate link, without using space for a large photo card.
- Expanded the bilingual academic copy and preserved your correct personal record: first year of International Business Management at ШУТИС before taking up the scholarship to study in Taiwan.

## Academic program references

- [Tamkang University history](https://about.tku.edu.tw/en/history.html), founding in 1950.
- [Tamkang CSIE undergraduate program](https://csie.tku.edu.tw/csie/?page_id=1810) and [international programs](https://english.tku.edu.tw/InternationalPrograms.asp), department history and curriculum.
- [Mongolian University of Science and Technology](https://must.edu.mn/en/), historical origins in 1959.
- [MUST International Business program](https://sm.must.edu.mn/en/page/159), management, international trade, economic environment, and cross-cultural business.

The academic program descriptions summarize the schools' published curricula, not a claim that every course was individually completed.

## Publishing and privacy

The source includes the owner's supplied CV, degree documents, scholarships, certificates, and school transcript. **Review or redact personal identifiers, grades, signatures, and document numbers before publicly hosting** the website. All personal and organizational names are included only as authorized for this portfolio.

## Technology

Static HTML / CSS / vanilla JavaScript. No build step or paid dependencies. The document carousel (V14) recycles a single set of original DOM nodes with a `requestAnimationFrame` driver, so it loops seamlessly without duplicating documents. No background.mp4 is bundled.


## V12: Auto-scroll scholarship / document gallery and glass design system

- Entire Documents & awards strip auto-scrolls continuously with two *identical* long sets. The gallery never shows a horizontal scrollbar. It pauses on mouse hover or keyboard focus; selecting a document still opens the existing full-size modal.
- Removed the academic-degree, scholarships, general-education, and professional-certification headings above documents. Each card retains its precise document title.
- Removed the manually controlled Pause/Resume button. Hovering or focusing is sufficient.
- Added `glass-v12.css` and `glass-v12.js`, implementing a cohesive dark glass design language using frosted floating navigation, translucent cards, rim-light buttons, subtle iridescent edge highlights, softened popups, and an animated ambient backdrop.
- Design reference: https://www.aicssanimations.com/directory/Glass-Effects (inspired patterns, not copied source), and https://medium.com/@kukuhsatrio920/build-a-clean-infinite-logo-slider-with-just-html-css-and-a-touch-of-javascript-794ee5b7358b (duplicated track/50% translation).
- All original project artwork, education information, translations, and user-uploaded assets are preserved.
- The video folder remains empty for your local `background.mp4`.


## V13 patch (six final fixes)

- Impact metrics are now separate animated glass panels with hover depth.
- Project status labels translate to ҮЙЛЧИЛГЭЭНД / НИЙТЛЭГДСЭН.
- Hackathon quote fits one line on desktop with responsive sizing.
- Presidential ceremony photo link was removed from the page. The original file remains bundled.
- Document rail uses WAAPI for seamless continuous autoplay and pauses only when a card is hovered, focused, or viewed full-size. CSS fallback remains in place.
- Download CV contrast corrected with light glass background and dark readable text.


## V14 — five originals, no duplicate documents

- Displays exactly five original certificate/document cards, one instance each. The extra repeated HTML cards have been removed.
- The academic archive uses a single set of **original DOM nodes** that are repositioned as they move, so it continues auto-scrolling indefinitely without duplicating documents.
- Hover or keyboard focus pauses movement. Clicking a document retains the original full-size dialog.
- On devices requesting reduced motion, the strip is stationary and swipeable instead.
- Larger, better spaced cards with comfortable image cropping and a narrower focused viewing area.


## V16 — Interactive project visuals

- Added a bilingual, keyboard-accessible skills/project constellation that highlights technologies and opens the existing project case studies.
- Added small local-only flashcard, focus-timer, and ranking interactions; they do not send or persist user input.
- Added page-to-page screenshot reveal controls for the VIA ESG and Brillify homepage/interior-page screenshots. These are not presented as redesign before/after comparisons.
- Added a documented 60% outreach-growth metric and context to the Mongolia–Taiwan route graphic.
- Kept the site dependency-free and honored reduced-motion preferences for the new interactions.
