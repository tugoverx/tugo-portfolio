# Tugo Portfolio

**Version 1.0.0**

A responsive, bilingual portfolio for Tuguldur Sakhiya, built with semantic HTML, CSS, and vanilla JavaScript.

## Features

- English and Mongolian language selection.
- Project case studies, experience, education, and selected work.
- Interactive portfolio demonstrations with keyboard and reduced-motion support.
- Static-site architecture with no framework, build step, or package dependencies.

## Run locally

From the project directory, start a local web server:

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Project structure

- `index.html` — page content, metadata, and dialogs.
- `styles.css` — layout, responsive styling, and motion preferences.
- `main.js` — language selection, navigation, dialogs, and interactions.
- `assets/` — images, fonts, icons, CVs, and academic documents.
- `background-video/background.mp4` — decorative hero video; `assets/portrait-new.webp` is its poster.

## Deployment

Deploy the project directory to any static web host. Use `index.html` as the entry point and preserve the relative paths to `assets/` and `background-video/`. No build or server-side runtime is required.

## Privacy

The selected language is stored in the visitor's browser under the `tugoLang` local-storage key. The site does not include analytics or tracking.

The `assets/` directory contains the portfolio owner's CV and academic records. These files will be publicly accessible when the site is deployed. Review them for personal information before publishing.

## Credits

Locally hosted font license notices are included in `assets/fonts/`. Brand names and marks remain the property of their respective owners.
