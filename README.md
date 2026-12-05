# Fedor Hill — Personal Portfolio Website

A static, multilingual (`KZ`, `RU`, `EN`, `ES`) Metro-inspired personal portfolio website built with semantic HTML5, modern CSS (frosted-glass tiles, horizontal desktop canvas, and vertical mobile tile grid), and vanilla JavaScript.

**Live GitHub Pages URL:** [https://fedor-hill.github.io/Fedor-Hill/](https://fedor-hill.github.io/Fedor-Hill/)

## Overview

- **Target Audience:** Instructors, HR recruiters, mentors, and peers.
- **Sections:** About Me, Education (KBTU, Computer Systems & Software / ВТиПО, 3rd year), Completed Subjects, Achievements (Samsung Innovation Campus & Huawei certificates), Extracurricular Activities (GTK4 Wayland DE, anime papercraft), Projects & Skill Evidence, Future Plans, and Safe Contact & Privacy.
- **Languages:** Kazakh (`kk`), Russian (`ru`), English (`en`), and Spanish (`es`) in UTF-8, updating all UI labels, section content, validation messages, `<html lang>`, and `<title>`.
- **Privacy by Design:** Zero tracking scripts, zero personal phone numbers, home addresses, grades, or private documents. Only the active UI language preference is saved in `localStorage`.

## Repository Structure

```text
.
├── index.html                  # Root entry point for GitHub Pages
├── css/
│   └── styles.css              # Responsive Metro layout, frosted glass, reduced motion
├── js/
│   ├── i18n.js                 # Multilingual UI strings & language persistence (kk/ru/en/es)
│   ├── content.js              # Localized section content & safe public links
│   └── app.js                  # Hash routing, tile-to-page transitions, contact composer
├── materials/
│   └── wallpaper/
│       └── wallpaper.jpg       # Background wallpaper asset
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
├── .gitignore                  # Excludes OS, editor, and temporary files
└── README.md
```

## Run Locally

Because the site uses pure static assets and relative paths, any static HTTP server works:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in your browser.

## GitHub Pages Deployment

In the repository settings on GitHub:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `master` (or `main`) and folder `/ (root)`, then click **Save**.

## Licenses & Attribution

- **Source Code & UI Assets:** All HTML, CSS, JavaScript, and inline SVG icons/avatar graphics in this repository are original works created for this portfolio.
- **External Dependencies:** None (zero third-party CSS frameworks, JS libraries, or external font CDNs).
- **Third-Party Names:** University and certificate issuer names (KBTU, Samsung Innovation Campus, Huawei, OpenEuler, Red Hat) are referenced strictly factually to describe completed education and certifications.
- **Wallpaper Asset:** Local background image stored at `materials/wallpaper/wallpaper.jpg`.
