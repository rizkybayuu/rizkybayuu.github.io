# rizkybayuu.gitlab.io / rizkybayuu.github.io (v2.0.1)

> **Version:** 2.0.1  
> **Architecture:** Frameworkless Static SPA (Vanilla HTML5, CSS3, ES6+ JavaScript) with Path-Based Routing  
> **Primary Live Deployment (GitLab Pages):** [https://rizkybayuu.gitlab.io/](https://rizkybayuu.gitlab.io/)  
> **Mirror Live Deployment (GitHub Pages):** [https://rizkybayuu.github.io/](https://rizkybayuu.github.io/)  
> **Developer:** [Rizky Bayuu](https://github.com/rizkybayuu)  
> **Repositories:** [GitLab](https://gitlab.com/rizkybayuu/rizkybayuu.gitlab.io) | [GitHub](https://github.com/rizkybayuu/rizkybayuu.github.io)  
> **Changelog:** [CHANGELOG.md](./CHANGELOG.md)

Personal portfolio and technical showcase for 3D visualization, Blender Geometry Nodes assets, VFX dynamics, audio/video post-production, Linux systems tooling, and static frontend development. Built with pure Vanilla HTML5, CSS3, and ES6+ JavaScript with zero external runtime frameworks or build steps.

---

## URL Routing & Reload Persistence

Starting in **v2.0**, every primary section and detail view resolves to a clean, reload-persistent path via the HTML5 History API (`pushState` / `replaceState` / `popstate`):

| Route | View / Section | Notes |
| :--- | :--- | :--- |
| `/` | Overview / Hero | Initial welcome sequence, rotating discipline titles, sunset sky, starfield, and meteors |
| `/works` | Works Constellation | 11-category interactive SVG constellation map |
| `/works/<category>` | Works Category Detail | Direct category view (e.g. `/works/3d-motion-graphics`, `/works/code-systems`) |
| `/skills` | Skills Matrix | Touch typing summary banner and 3 interactive SVG donut cards |
| `/skills/<section>` | Skills Detail Panel | Direct section view (`typing`, `craft`, `software`, `language`) |
| `/projects` | Projects Showcase | Flagship software engineering cards (`Frutiger NEXT`, `ZuCompleluxe`, and `ZuPather`) |
| `/projects/FrutigerNext` | Frutiger NEXT Interactive Showcase | Standalone zero-`.glb` WebGL2 stained-glass showcase built from `web-src/FrutigerNext/` (`/overview`, `/architecture`, `/modules`, `/license` scroll-spy deep-links & right-edge scrollbar included) |
| `/projects/ZuCompleluxe` | ZuCompleluxe Detail | Dedicated project hero view (`/overview` and `/downloads` deep-links included) |
| `/projects/ZuPather` | ZuPather Detail | Dedicated project hero view (`/overview` and `/downloads` deep-links included) |
| `/connect` | Connect & Profiles | Unified Instagram 3-profile card, social channels, and developer/asset marketplaces |
| `/hire` | Commissions & Inquiries | Availability tags, 5-channel inquiry switcher, works marquee, services, and workflow |
| `/support` (`/donate`) | Support & Tips | Voluntary Ko-fi support page (`ko-fi.com/rizkybayuu_/tip`), impact pillars, and project cross-links |

### Static Host Reload Architecture (GitHub Pages & GitLab Pages)
- **Root-Relative Asset Loading**: `index.html`, `style.css`, all JS modules, and local marquee thumbnails (`/assets/media/showcase/*.jpg`) load from `/` so nested routes never resolve relative to a sub-path.
- **Static Directory Entrypoints**: `works/index.html`, `skills/index.html`, `projects/index.html`, `projects/FrutigerNext/index.html` (`overview/`, `architecture/`, `modules/`, `license/`), `projects/ZuCompleluxe/index.html` (`overview/`, `download/`, `downloads/`), `projects/ZuPather/index.html` (`overview/`, `download/`, `downloads/`), `connect/index.html`, `hire/index.html`, `support/index.html`, and `donate/index.html` return HTTP `200` on reload across GitHub Pages, GitLab Pages, and local static servers, storing the requested path in `sessionStorage` and restoring it prior to first paint.
- **Deep Sub-Route Fallbacks**:
  - **GitLab Pages**: `_redirects` rewrites `/works/*`, `/skills/*`, `/projects/*`, `/connect/*`, `/hire/*`, `/support/*`, and fallback paths directly to `/index.html` with HTTP `200`.
  - **GitHub Pages**: `404.html` preserves the requested path via `sessionStorage` and redirects cleanly to `/`, while `.nojekyll` disables Jekyll processing.
- **Zero Flash & Preserved Transitions**: An inline boot script in `index.html` restores the saved route and applies `html.route-direct` before CSS load so `#hero-view` does not flash on reload, then reveals the target section with its standard transition and active background animations.

---

## Module Architecture

1. **Overview & Router ([index.html](./index.html), [script.js](./script.js), [style.css](./style.css))**:
   - Layered cosmic backdrop (`#bg-base`, `#bg-sunset`, `#bg-meteors`, `#bg-starfield`) with 105 twinkling stars, dual-source (top and right edge) 45-degree meteors, damped pointer inertia (`0.055`), and dual click ripples.
   - Synchronized typewriter engine (`typeWelcome`, `runTitleCycle`) with `ACTIVE_HOST` detection (`rizkybayuu.gitlab.io` vs `rizkybayuu.github.io`).
   - Path-based SPA router (`parseRoute`, `switchView`, `applyRouteFromLocation`, `window.RIZKYBY_ROUTER`) supporting browser Back/Forward (`popstate`), `Escape` step-back navigation, and Ctrl/Cmd/middle-click new-tab opening.
2. **Works Constellation & Detail Panels ([catalog.js](./catalog.js), [script.js](./script.js))**:
   - Responsive 11-node SVG constellation (`landscape`, `compact`, `square`, `portrait` presets) with `ResizeObserver` coordinate animation and two-tap mobile support.
   - Category detail renderer supporting Instagram, TikTok, Google Drive, SoundCloud, BlendKit, and GitHub entries across 11 slugged categories.
3. **Skills Telemetry & Live 60 WPM Simulator ([skills.js](./skills.js))**:
   - 60 WPM (`~300 CPM`, `>= 95%` accuracy) simulator with proportional speed governor, bigram timing variance, inline typo recovery, and Google Drive test proof link.
   - 3 interactive SVG donut cards covering **Craft & Disciplines** (6 domains / 34 skills), **Software & Tools** (5 toolchains / 12 applications including **Blender**, **Affinity**, Photoshop, Illustrator, GIMP, DaVinci Resolve, FL Studio, AI Agent, VS Code, GitHub, Linux Console, QEMU), and **Language Fluency** (Indonesian, Javanese, English).
4. **Projects Showcase ([projects.js](./projects.js), [project-showcase.js](./project-showcase.js), [web-src/FrutigerNext/](./web-src/FrutigerNext/))**:
   - Borderless Atmospheric Showcase presenting `Frutiger NEXT`, `ZuCompleluxe`, and `ZuPather` as alternating pure-artwork editorial rows floating directly over the starfield, featuring ambient underglow, a reactive atmospheric backdrop (`#projects-atmo-bg`), categorized badges, OS platform metadata, scrollable Android stacking, direct standalone WebGL2 showcase routing (`/projects/FrutigerNext` with clean section scroll-spy paths `/overview`, `/architecture`, `/modules`, `/license` and the uniform auto-hiding draggable right-edge scrollbar), and immersive 3-segment detail pages with dual Hero CTA buttons (`Explore Overview` + `Download`), auto-hiding draggable right-edge scrollbar, section deep-link scroll-spy (`/overview` and `/downloads`), universal hover-only Picture-in-Picture across all showcase video cards, 3D tilt hover, and earliest-to-latest GitLab/GitHub/Discord release archives.
5. **Connect Directory ([connect.js](./connect.js))**:
   - Consolidated Instagram 3-account card (`@rizkyby.art`, `@rizkyby.portfolio`, `@rizbayuu_`), YouTube (`@rizky_bayuu`), TikTok (`@rizkybayu354`), Discord (`lamp_y` clipboard copy), GitHub (`@rizkybayuu`), BlenderKit (`Author ID: 1305503`), Shutterstock (`@rizkybayuu`), and Fiverr.
6. **Commissions & Inquiries ([hire.js](./hire.js))**:
   - Availability status strip (`Indonesia UTC+7 / WIB`, `< 24h` reply), 5-toggle inquiry card (Email, WhatsApp, Fiverr, Discord, Instagram DM), 3x infinite drag-and-wheel showcase marquee, 4 service packages, 4-step collaboration workflow, and 3 working principles.
7. **Support & Tips ([support.js](./support.js))**:
   - Dedicated Ko-fi donation showcase (`https://ko-fi.com/rizkybayuu_/tip`) with clipboard URL copy action, 3 impact pillars (`Open-Source Tooling`, `3D & Procedural R&D`, `Ad-Free & Independent`), `/donate` alias redirect, and direct `Support on Ko-fi` links inside `ZuCompleluxe` and `ZuPather`.

---

## Tech Stack & Deployment

- **Markup**: Semantic HTML5 (`v2.0.1` metadata tag, dark color scheme)
- **Styles**: Vanilla CSS3 (unconstrained linear `rem` scaling without `clamp()`, CSS Grid/Flexbox, custom properties)
- **Logic**: Modular Vanilla JavaScript ES6+ (`catalog.js`, `skills.js`, `project-showcase.js`, `projects.js`, `connect.js`, `hire.js`, `support.js`, `script.js`)
- **Fonts**: Atkinson Hyperlegible & JetBrains Mono
- **Hosting**:
  - **GitLab Pages** via `.gitlab-ci.yml` + `_redirects` -> [https://rizkybayuu.gitlab.io/](https://rizkybayuu.gitlab.io/)
  - **GitHub Pages** via root static publishing + `.nojekyll` + `404.html` -> [https://rizkybayuu.github.io/](https://rizkybayuu.github.io/)

---

## Running Locally

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/` (or directly `/works/`, `/skills/`, `/projects/`, `/connect/`, `/hire/`).

---

## Attribution

Designed and engineered by **Rizky Bayuu**.  
All 3D artworks, simulations, and procedural node networks are copyrighted by the author.
