
Personal website about me.

- My Education (Computer Systems and Software, 3rd course, Bachelor program)
- My Interest (System Administration, DevOps, GNU/Linux, manga + anime, papercraft)
- My Achievements (Samsung Innovation Campus Certificate: Coding & Programming, Huawei's Ceftificate: OpenEuler, Cloud Technology, System Administration Red Hat)
- Completed Subjects (Web Dev, physics 1, calculus and etc)
- My extracurricular activities (Scrolling twitter, making papercrafts (anime figures), making my own Wayland Desktop Enviroments via GTK4)
- Future plans (find internships, get a work in my speciality, maybe learn hot to fix the electronics devices)

Requirements (T1 - T8):
T1: My target audience for web site is for me, hr's and teachers. 

| FR-№ |          Functional requirements           |
| :--: | :----------------------------------------: |
|  1   |      Education & Academic Background       |
|  2   |           Multilingual Switching           |
|  3   |      Safe Contact & Privacy Statement      |
|  4   |        Future Study & Career Plans         |
|  5   |         Projects & Skill Evidence          |
|  6   |  Completed Subjects & Learning Portfolio   |
|  7   |           Home Page & Navigation           |
|  8   | Achievements, Interests & Extracurriculars |

| NFR-№ | Non-Functional requirements |
| :---: | :-------------------------: |
|   1   |       Responsiveness        |
|   2   |          Usability          |
|   3   |        Accessibility        |
|   4   |     Privacy & Security      |
|   5   |    Performance & UTF - 8    |
|   6   |       Maintainability       |

User stories:
1) As a visitor (instructor, HR recruiter, or peer), I want to switch between Kazakh, Russian, Spanish and English from any main section so that I can read all essential content, navigation, and UI messages in my preferred language.
2) As an HR recruiter or university evaluator, I want to view academic background and completed subjects with accurate descriptions so that I can understand educational foundation while respecting privacy boundaries.
3) As a technical reviewer or recruiter, I want to explore certificates, technical interests, and extracurricular activities so that I can evaluate practical skills and personal initiative.
4) As an engineering recruiter or instructor, I want to inspect selected projects and skill evidence with clear context so that I can verify technical work safely.
5) As a mentor, evaluator, or recruiter, I want to read short- and medium-term study and career plans so that I understand growth direction and goals.
6) As a visitor browsing on desktop or mobile (including via keyboard or assistive tools), I want a safe contact option, a short privacy statement, and an accessible responsive layout so that I can reach out and browse comfortably without oversharing.

T2: Support 4 languages: English, Russian, Kazakh and Spanish 

###### Privacy and Ethical Risk Assessment

- **Oversharing:** Publishing a public portfolio carries the risk of accidentally exposing personal identifiers (such as home address, phone number, government IDs, academic grades, or private schedules) or third-party details without consent. To mitigate this, only approved academic, technical, and portfolio information is published, while sensitive personal records and third-party information without explicit permission are excluded.
    
- **Copyright:** Reusing third-party images, icons, code snippets, or reference material without checking licenses or attribution can violate copyright. All visual assets and code components should be original, openly licensed, or properly attributed, with vendor/institution names used strictly factually.
    
- **False Claims:** AI-assisted drafting or résumé/portfolio polish can introduce exaggerated claims or unverified metrics. Every certificate, completed subject, project, and skill claim is reviewed against actual work to ensure accuracy and honesty.
    
- **Bias in Generated Text:** Language models can produce uneven tone, stereotypes, or unnatural phrasing across languages (`KZ`, `RU`, `EN`, plus any additional language). All generated copy is manually reviewed for neutrality, clarity, and natural phrasing across every supported language.
    
- **Account Security:** Compromised developer, hosting, or email accounts—or accidental commits of passwords, tokens, or private keys—pose a major security risk. Strong passwords, two-factor authentication where available, and strict exclusion of credentials/secrets from repositories and uploaded web files are enforced.
    

### Contact Method & Privacy Note

- **Contact Email:** `fedor.hill69@gmail.com`
    
- **Why This Is Safe:** Using a dedicated email address avoids publishing a personal phone number, home address, or private account identifiers while still giving instructors, recruiters, and collaborators a direct way to reach out.
    
- **Short Privacy Note:** Messages sent to `fedor.hill69@gmail.com` are used solely to respond to relevant inquiries and are not shared publicly on the website.

Т3: Sitemap for website - 
Desktop:
![[web site desktop.png]]

Home (Start Screen - Horizontal Canvas)

- Top Bar: Avatar -> About Me (#about)
- Top Bar: Language Switcher -> KZ, RU, EN, ES
- About Me Text (Left Main Block) -> Short intro, interests (GNU/Linux, SysAdmin, DevOps, anime & manga)
- Some Info Here (Lower Left Block) -> KBTU (ВТиПО, 3rd year), high school, quick overview
- Top Grid Tile -> Education & Completed Subjects (Web Dev, Physics 1, Calculus, etc.)
- Bottom Left Grid Tile -> Achievements (Samsung Innovation Campus, Huawei certificates) & Extracurriculars (GTK4 Wayland DE, papercraft)
- Bottom Right Grid Tile -> Projects (safe links only) & Future Plans (internships, specialty role, electronics repair)
- Right Blue/Teal Gradient Button -> Scroll horizontally to next tiles / Contact & Privacy (#contact)
- Horizontal Scroll Area -> Additional tiles and Contact & Privacy (fedor.hill69@gmail.com + short privacy statement)

Mobile:

![[web site phone.png]]

Home (Mobile Start Screen - Vertical Tile Grid)

- Top Bar: Avatar -> About Me & Quick Overview (#about)
- Top Bar: Language Switcher -> KZ, RU, EN, ES
- Grid Tile 1 (About Me): Short introduction, interests (GNU/Linux, SysAdmin, DevOps, anime & manga)
- Grid Tile 2 (Education): KBTU (ВТиПО, 3rd year) & previous high school (#education)
- Grid Tile 3 (Completed Subjects): Web Dev, Physics 1, Calculus, etc. (#subjects)
- Grid Tile 4 (Achievements): Samsung Innovation Campus & Huawei certificates (#achievements)
- Grid Tile 5 (Extracurriculars): GTK4 Wayland DE, anime papercraft, etc. (#activities)
- Grid Tile 6 (Projects): Safe project links & skill evidence (#projects)
- Grid Tile 7 (Future Plans): Internships, specialty role, electronics repair (#plans)
- Grid Tile 8 (Contact & Privacy): fedor.hill69@gmail.com + short privacy statement (#contact)

Desktop and mobile:
- **Top Bar:** Features a **"Go Back Home"** button on the left (replacing the avatar) alongside the **Language Switcher** (`KZ`, `RU`, `EN`, `ES`) on the right, staying accessible across both desktop and mobile views.
- **Tile-to-Page Transition:** Clicking or activating any Metro tile on either the desktop horizontal start screen or the mobile vertical tile grid triggers a smooth transition animation (such as a fade and slide/scale reveal) into the selected section view as a dedicated page.
- **Returning to Start:** Inside any opened section view, clicking the **"Go Back Home"** button in the top bar plays a smooth return transition back to the main tile grid while preserving the active language setting.
- **Motion & Focus Handling:** Transitions use lightweight CSS animations (`transform` and `opacity`), shift keyboard focus cleanly to the opened view or return button, and disable movement automatically when `prefers-reduced-motion: reduce` is enabled.
- **Wallpaper Asset Path:** The background image is stored at `materials/wallpaper/wallpaper.png` (or `.jpg`) and applied to the root/page background across desktop and mobile views with `background-size: cover`, `background-position: center`, and `background-attachment: fixed` where appropriate.
- **Frosted Glass Tile Effect:** Tiles use semi-transparent background fill (`rgba(...)`) paired with `backdrop-filter: blur(...)` (and `-webkit-backdrop-filter` where helpful) plus subtle light/ice borders so the wallpaper shows through softly while text keeps strong contrast.
- **Contrast & Fallback:** Because frosted tiles sit over a photograph or illustration, tile text and borders use high-contrast colors/shadows and a solid/semi-opaque fallback fill for browsers where `backdrop-filter` is limited or disabled.

T5: Four - language experience 
All essential content and navigation, messages and metadata need be covered with translation

T6:
### Requirements Traceability Matrix (`AC-01` – `AC-06`)

| **User Story / Req IDs**              | **Acceptance Criterion ID** | **Criterion Summary**                                                                                                                                                                                                                            | **Mapped Test Case ID(s)** | **Result** |
| ------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ---------- |
| US-01 (FR-02, FR-07, NFR-02, NFR-05)  | AC-01                       | Switching between Kazakh (`kk`), Russian (`ru`), Spanish (`es`), and English (`en`) from any view updates all content, navigation, messages, `<html lang>`, and `<title>` in UTF-8                                                               | TC-01, TC-02, TC-12        | Pass       |
| US-02 (FR-01, FR-06, NFR-04)          | AC-02                       | Education (KBTU, ВТиПО 3rd yr, high school) and completed subjects (Web Dev, Physics 1, Calculus, etc.) render accurately with zero grades or private documents                                                                                  | TC-03, TC-09               | Pass       |
| US-03 (FR-08, NFR-03, NFR-04)         | AC-03                       | Certificates (Samsung IC, Huawei), interests (SysAdmin, DevOps, GNU/Linux, anime/manga), and extracurriculars (GTK4 Wayland DE, papercraft) render accurately without private details                                                            | TC-04, TC-09               | Pass       |
| US-04 (FR-05, NFR-04, NFR-06)         | AC-04                       | Projects and skill evidence explain what was built/learned and include only safe-to-publish public links with zero secrets or broken links                                                                                                       | TC-04, TC-06, TC-09        | Pass       |
| US-05 (FR-04, NFR-02)                 | AC-05                       | Future plans clearly present internships, specialty career roles, and hands-on electronics repair learning                                                                                                                                       | TC-05                      | Pass       |
| US-06 (FR-03, NFR-01, NFR-03, NFR-04) | AC-06                       | Desktop horizontal Metro canvas (with right blue/teal scroll control) and mobile vertical tile grid adapt cleanly, keep frosted tiles readable over wallpaper, provide `"Go Back Home"`, `fedor.hill69@gmail.com`, and a short privacy statement | TC-01, TC-05..TC-12        | Pass (Local) |

### Executed Test Cases (`TC-01` – `TC-12`)

| **Test ID** | **Category**                                     | **Test Scenario & Steps**                                                                                                                                                         | **Expected Result**                                                                                                                                                      | **Actual Result**                                                                     | **Status** |
| ----------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ---------- |
| TC-01       | Navigation & Tile-to-Page Transitions            | Click Metro tiles on desktop horizontal start canvas and mobile vertical tile grid, then click `"Go Back Home"` in the top bar                                                    | Smooth tile-to-page transition opens target view; `"Go Back Home"` animates back to the Start screen without dead ends                                                   | Tile transitions, centered header title, and `"Go back"` navigation verified in headless Chromium | Pass       |
| TC-02       | Multilingual Switching (`KZ`, `RU`, `EN`, `ES`)  | Switch across Kazakh (`kk`), Russian (`ru`), English (`en`), and Spanish (`es`) on Start and inside opened views                                                                  | Headings, tile labels, `"Go Back Home"` button, UI/validation messages, `<html lang>`, and `<title>` update in UTF-8 while keeping current view context                  | All 4 languages (`kk`, `ru`, `en`, `es`), 8 sections, and 4 liveTiles verified in Node & UTF-8 | Pass       |
| TC-03       | Education & Completed Subjects                   | Open Education and Completed Subjects view and inspect all entries                                                                                                                | KBTU (ВТиПО, 3rd year), previous high school, and completed subjects appear with accurate descriptions and zero grades or transcripts                                    | `#education` and `#subjects` rendered accurately; no grades or private documents exposed | Pass       |
| TC-04       | Achievements, Activities & Projects              | Open Achievements, Extracurriculars, and Projects views                                                                                                                           | Samsung IC & Huawei certificates, Linux/SysAdmin/DevOps/anime interests, GTK4 Wayland DE, papercraft, and safe project links render accurately                           | `#achievements`, `#activities`, `#projects`, and live-tile slides rendered accurately | Pass       |
| TC-05       | Future Plans, Contact & Privacy                  | Open Future Plans and Contact Me views                                                                                                                                            | Internships, specialty career goals, electronics repair, `fedor.hill69@gmail.com` with copy button, and GitHub profile link appear with no phone/address/private IDs     | `#plans` and `#contact` (email, Copy to clipboard, GitHub link; no form) verified | Pass       |
| TC-06       | Links & Wallpaper Asset Integrity                | Click internal tile triggers and external links; inspect loading of `materials/wallpaper/wallpaper.png` (or `.jpg`)                                                               | Zero `404` broken links or missing assets; external links use safe attributes (`rel="noopener noreferrer"`)                                                              | 2 external links checked with `rel="noopener noreferrer"`; local HTTP load clean | Pass       |
| TC-07       | Forms & Interactive Controls                     | Test language switcher buttons, theme toggle (`dark`/`light`), email action (`fedor.hill69@gmail.com`), and copy-to-clipboard button                                              | Controls respond reliably; localized messages display in the active language without console errors                                                                      | Language switcher, theme toggle, live tiles, and copy button verified | Pass       |
| TC-08       | Responsive Layouts (Desktop & Mobile)            | Inspect `1440x900` desktop 3-column Metro board and `390x844` mobile vertical tile grid                                                                                           | Desktop and mobile render cleanly with zero unintended horizontal overflow                                                                                               | CSS breakpoints (`1120px`, `720px`, `400px`) and `1440x900` Chromium render clean | Pass       |
| TC-09       | Privacy & Security Audit                         | Audit repository files, DOM, and browser storage (`localStorage`) for secrets or sensitive personal data                                                                          | No passwords, tokens, API keys, phone numbers, home addresses, or private records in code, storage, or rendered HTML                                                     | Only `portfolio_lang` and `portfolio_theme` stored in `localStorage`; zero secrets | Pass       |
| TC-10       | Accessibility, Frosted Contrast & Reduced Motion | Navigate via keyboard (`Tab`, `Enter`, `Space`), check focus rings, `alt` attributes, contrast, and `prefers-reduced-motion: reduce`                                              | Visible focus indicators, high-contrast solid tiles in dark/light themes, and instant transitions when reduced motion is active                                          | Reduced-motion CSS/JS guards, `aria-pressed`, `aria-hidden`, and turquoise focus rings verified | Pass       |
| TC-11       | Browser Compatibility                            | Test Start screen, live tile animations, theme toggle, and language switching across Chromium, Firefox, and mobile browser                                                        | Consistent layout, readable tile surfaces, and smooth transitions across browsers                                                                                        | Verified in headless Chromium; Firefox and physical mobile browser not tested here | Partial (Chromium) |
| TC-12       | Error Handling & Deployed HTTPS Site             | Test invalid URL hash/route fallback and verify live HTTPS deployment on desktop and mobile                                                                                       | Unknown hash/route falls back gracefully to Start screen; deployed site loads over HTTPS with no mixed-content or missing-asset errors                                   | Invalid hash (`#invalid-route-xyz`) fallback to `#home` verified locally; live HTTPS not tested here | Partial (Local) |


## Deployment Target: Git & GitHub Pages Preparation

Prepare this project repository so it can be tracked cleanly in Git and deployed directly to **GitHub Pages** over HTTPS (`https://<username>.github.io/<repo-name>/`) without broken paths or build failures.

### 1. Repository Structure & Entry Point
- Place `index.html` in the **root directory** of the repository (GitHub Pages serves `index.html` from `/` by default).
- Organize static assets cleanly using relative paths only:
  - `index.html`
  - `css/styles.css`
  - `js/i18n.js`, `js/content.js`, `js/app.js`
  - `materials/wallpaper/wallpaper.png` (or `.jpg`)
  - `.nojekyll` (empty file in the root directory so GitHub Pages serves all folders and files directly without Jekyll processing)
  - `README.md` (with project overview, local run instructions, live GitHub Pages URL placeholder, and licenses/attribution)
  - `.gitignore` (ignoring OS files like `.DS_Store`, `Thumbs.db`, editor folders like `.vscode/`, `.idea/`, and any temporary/local files)

### 2. Relative Paths & Case-Sensitivity Rules (Critical for GitHub Pages)
- **No leading slashes on asset URLs:** Never use root-relative paths like `/css/styles.css` or `/materials/wallpaper/wallpaper.png` because GitHub Pages hosts project sites under a subpath (`/<repo-name>/`). Always use relative paths (`css/styles.css`, `materials/wallpaper/wallpaper.png`, and inside `css/styles.css` use `../materials/wallpaper/wallpaper.png`).
- **Strict case sensitivity:** GitHub Pages runs on Linux servers where filenames are case-sensitive. Verify that every `href`, `src`, `url(...)`, and JS import matches exact file and folder casing (e.g., `materials/wallpaper/wallpaper.png`).
- **Client-side routing:** Use hash navigation (`#education`, `#achievements`, etc.) or in-memory state transitions rather than HTML5 `pushState` subpaths so refreshing or sharing links never triggers a GitHub Pages `404` page.

### 3. Security, Privacy & Licensing Checks Before Commit
- Verify zero secrets, API keys, passwords, tokens, phone numbers, home addresses, academic grades, or private IDs exist anywhere in the codebase or commit history.
- Ensure only safe contact info (`fedor.hill69@gmail.com`) and the short privacy statement are included.
- Document any reused third-party fonts, icons, or CSS snippets with their exact licenses in `README.md`.

### 4. Output Required From Agent
1. Generate/verify the complete file tree ready for `git init` / `git add .` / `git commit`.
2. Audit all file paths in HTML, CSS, and JS for GitHub Pages subpath compatibility.
3. Provide the exact Git commands to initialize, commit, push to GitHub, and enable GitHub Pages (`Settings -> Pages -> Deploy from a branch -> main / (root)`).