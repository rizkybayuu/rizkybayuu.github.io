# Changelog

All notable changes to the **rizkybayuu.gitlab.io** (Mirror: **rizkybayuu.github.io**) portfolio project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.0.1] - 2026-12-15

### Added
- **Frutiger NEXT Flagship Project & Migrated WebGL2 Showcase (`projects.js`, `web-src/FrutigerNext/`, `projects/FrutigerNext/`)**:
  - Prepended **Frutiger NEXT** (`WINDOWS 11 GUI FRAMEWORK`) above `ZuCompleluxe` in `PROJECTS_DATA` with `poster.jpg` (`assets/projects/frutigernext/poster.jpg`), violet accent (`#8b6cff`), technology badges (`Windows 11`, `GUI Framework`, `Rust · C/C++`, `WebGL2 Showcase`, `Open Source`), and direct navigation (`standaloneUrl: '/projects/FrutigerNext/'`).
  - Migrated the complete interactive WebGL2 showcase source (`index.html`, TypeScript/WebGL2 shaders, `Fira Sans` WOFF2 font assets, `favicon.svg`, and Vite configuration) into `web-src/FrutigerNext/` building directly into `projects/FrutigerNext/` with a subtle `← Projects` navigation link back to the portfolio.
- **ZuPather `v0.6.1.2` Release Entry (`projects.js`)**:
  - Prepended `ZuPather v0.6.1.2` (`2026-12-10`) to the `ZuPather` Release Archive & Downloads table (`buildZuPatherCatalog`) with dual GitLab and GitHub release note links plus standardized `ZuPather-v0.6.1.2-windows-x86-32bit.zip` (Windows) and `ZuPather-v0.6.1.2-linux-x86_64-64bit.tar.gz` (Linux) package links.

### Changed
- **Portfolio Version Synchronization (`index.html`, `script.js`, `catalog.js`, `projects.js`, `style.css`, `404.html`, route stubs, `README.md`, `CHANGELOG.md`)**:
  - Bumped all visible version markers, metadata tags, page titles, static directory entrypoints, and asset cache-busting query strings to `v2.0.1`, updated the Projects hero blurb to cover Rust alongside C and C++, and added `.gitignore` to exclude `web-src/**/node_modules/`.

---

## [2.0.0.1] - 2026-12-06

### Added
- **ZuPather `v0.6.1.1` Release Entry (`projects.js`)**:
  - Prepended `ZuPather v0.6.1.1` (`2026-12-06`) to the `ZuPather` Release Archive & Downloads table (`buildZuPatherCatalog`) with dual GitLab and GitHub release note links plus standardized `ZuPather-v0.6.1.1-windows-x86-32bit.zip` (Windows) and `ZuPather-v0.6.1.1-linux-x86_64-64bit.tar.gz` (Linux) package links.

### Changed
- **Hotfix Version Synchronization (`index.html`, `script.js`, `catalog.js`, `style.css`, `404.html`, route stubs, `README.md`, `CHANGELOG.md`)**:
  - Bumped all visible version markers, metadata tags, page titles, static directory entrypoints, and asset cache-busting query strings from `v2.0` to `v2.0.0.1` across both GitLab Pages and GitHub Pages builds.

---

## [2.0] - 2026-12-06

### Added
- **Path-Based SPA Routing & Reload Persistence (`script.js`, `catalog.js`, `skills.js`, `projects.js`, `index.html`, `style.css`)**:
  - Added client-side History API routing (`pushState` / `replaceState` / `popstate`) mapping top-level navigation tabs to clean URLs: `/` (`hero`), `/works` (`work`), `/skills` (`skills`), `/projects` (`projects`), `/connect` (`connect`), `/hire` (`hire`, with `/hire-me` alias), and `/support` (`support`, with `/donate` alias).
  - Added deep-link sub-routes for all 11 Works constellation categories (`/works/<slug>`, e.g. `/works/3d-motion-graphics`, `/works/code-systems`), all 4 Skills detail sections (`/skills/typing`, `/skills/craft`, `/skills/software`, `/skills/language`), and flagship project pages plus section scroll-spy routes (`/projects/ZuCompleluxe`, `/projects/ZuCompleluxe/overview`, `/projects/ZuCompleluxe/downloads`, `/projects/ZuPather`, `/projects/ZuPather/overview`, `/projects/ZuPather/downloads`, with `/download` normalized to `/downloads`) and automatic fallback normalization for legacy `#hash` URLs.
  - Added static route entrypoints (`works/index.html`, `skills/index.html`, `projects/index.html`, `projects/ZuCompleluxe/index.html`, `projects/ZuCompleluxe/overview/index.html`, `projects/ZuCompleluxe/download/index.html`, `projects/ZuCompleluxe/downloads/index.html`, `projects/ZuPather/index.html`, `projects/ZuPather/overview/index.html`, `projects/ZuPather/download/index.html`, `projects/ZuPather/downloads/index.html`, `connect/index.html`, `hire/index.html`, `support/index.html`, `donate/index.html`), `404.html` SPA fallback (GitHub Pages), and `_redirects` rewrite rules (GitLab Pages) so reloading or opening any route directly persists the active view and section across both hosts.
  - Added pre-paint route restoration in `index.html` paired with `html.route-direct` in `style.css` so direct sub-route loads avoid an initial `#hero-view` flash while preserving view entrance transitions, sunset sky cycling, starfield physics, and meteor animations.
  - Added dynamic per-route `document.title` updates and native modifier/middle-click handling on `#site-nav` links (`Ctrl`/`Cmd`/middle-click opens the target path in a new tab).
- **Projects Showcase Tab (`projects.js`, `project-showcase.js`, `index.html`, `style.css`)**:
  - Added the `Projects` navigation tab positioned immediately to the right of `Skills` featuring a Borderless Atmospheric Showcase for `ZuCompleluxe` and `ZuPather` (alternating pure-artwork editorial layout with ambient underglow, reactive atmospheric backdrop, categorized color-coded badges, OS platform labels, scrollable Android layout, repository links, and extensible 3-segment detail pages at `/projects/ZuCompleluxe` and `/projects/ZuPather`).
  - Equipped detail pages with zoom-expand transitions, silent looping hero background videos, dual hero CTA buttons (`Explore Overview` + `Download`), auto-hiding draggable right-edge scrollbar (`#zc-edge-scrollbar`), alternating pure looping video sections with 3D pointer-tilt hover, lazy off-screen video hibernation, universal hover-only Picture-in-Picture (native `requestPictureInPicture` plus draggable/resizable floating fallback `#zc-pip-float`) across all 13 `ZuCompleluxe` and 8 `ZuPather` video cards, and earliest-to-latest GitLab/GitHub/Discord release archives alongside animated cosmic `Support on Ko-fi` links.
- **Support & Voluntary Tips View (`support.js`, `index.html`, `script.js`, `style.css`)**:
  - Added the `Support` navigation tab (`/support`, with `/donate` alias and static reload stubs) featuring `SUPPORT INDEPENDENT WORK`, a dark cosmic Ko-fi tip jar (`Buy Me a Coffee on Ko-fi` -> `https://ko-fi.com/rizkybayuu_/tip`), one-click URL copy feedback, 3 impact pillars, and internal router cross-links to `Projects` and `Hire Me`.

### Changed
- **Dual-Source Meteor Emitter (`script.js`, `style.css`)**:
  - Updated `spawnMeteors()` and `@keyframes meteorFall` to emit 45-degree meteors from both the top and right viewport edges (weighted by aspect ratio) so meteors remain visible across portrait Android screens as well as desktop displays.
- **Root-Relative Asset Resolution (`index.html`, `hire.js`)**:
  - Switched `style.css`, JS modules (`catalog.js`, `skills.js`, `project-showcase.js`, `projects.js`, `connect.js`, `hire.js`, `support.js`, `script.js`), and showcase marquee thumbnails (`/assets/media/showcase/*.jpg`) to root-relative paths with cache-busting query strings so assets load consistently from any nested route.
- **Responsive Top Navigation Bar (`style.css`)**:
  - Added intermediate breakpoints (`max-width: 860px` and `max-width: 680px`) alongside mobile breakpoints so all 6 `#site-nav` links (`Works`, `Skills`, `Projects`, `Connect`, `Hire Me`, `Support`) remain centered on a single unclipped row from ultra-wide desktop down to narrow portrait viewports.
- **Interruptible View Transitions & Idempotent Sky Initialization (`script.js`)**:
  - Replaced the rigid `isTransitioning` lock in `switchView()` with cancellable transition timers and idempotent `triggerSunset()` / `ensureHeroStarted()` lifecycle guards so rapid navigation, browser Back/Forward history traversal, and direct deep-links into `/` never stall or duplicate background particle loops.
- **Professional Technical Tone & Version Synchronization (`index.html`, `script.js`, `catalog.js`, `skills.js`, `projects.js`, `connect.js`, `hire.js`, `support.js`, `README.md`, `CHANGELOG.md`)**:
  - Refined UI copy, section headers, and repository documentation to match the objective engineering style used in `ZuCompleluxe` and `ZuPather`, fixed software capitalization (`GitHub`, `QEMU`), and bumped all version markers to `v2.0` across both GitLab Pages and GitHub Pages mirrors (`.nojekyll` added on `rizkybayuu.github.io`).

### Fixed
- **Consolidated `Escape` Key Step-Back Behavior (`script.js`)**:
  - Unified `Escape` key handling inside `initRouter()` so pressing `Escape` while `#work-detail`, `#skills-detail`, or `#projects-detail` is open closes only the active detail panel (returning to `/works`, `/skills`, or `/projects`) instead of simultaneously triggering a transition back to `/`.

---

## [v1.0] - 2026-11-21

### Frameworkless Sunset Cosmic Portfolio, Constellation Showcase, Skills Telemetry & GitLab Pages Launch (v1.0)

#### Added
- **Zero-Framework Dark-Scheme HTML5 Shell & Explicit Versioning (`index.html`, `style.css`)**:
  - Built frameworkless single-page architecture locked to dark theme (`class="dark"`, `color-scheme: dark`), embedding an inline SVG sunset orb favicon and preconnecting **Atkinson Hyperlegible** (UI) + **JetBrains Mono** (technical display & live telemetry).
  - Added explicit `v1.0` version markers across `<meta name="version" content="v1.0">`, runtime global `window.RIZKYBY_VERSION`, visible fixed viewport tag (`#site-version`), dynamic title (`rizkybayuu.gitlab.io · v1.0`), and cache-busting `?v=1.0` query strings on stylesheets and scripts.
  - Added single-row `nowrap` fixed top navigation (`#site-nav`) with radial glow active underlines, mobile/Android touch feedback, deferred post-welcome reveal, and automatic swap to centered `Back` button mode (`#nav-back`) inside sub-detail views.
  - Enforced unconstrained linear `rem` lockup typography scaling (`--scale-title: 3.85rem`, strictly zero `clamp()` thresholds) alongside fullscreen no-scroll lockup rules and mobile media breakpoints.
- **Interactive Cosmic Sunset Sky, Pointer Physics & Easing Typewriter (`script.js`, `style.css`)**:
  - Added layered fixed backdrop (`#bg-base`, `#bg-sunset`, `#bg-meteors`, `#bg-starfield`) featuring a 32-second `skyPaletteShift` cycle across amber sunset, twilight coral/magenta, deep amethyst purple, and dusk twilight blue without green hues.
  - Added damped pointer-tracking physics (`0.055` lerp inertia) dynamically brightening nearby stars within a 260px cursor radius across the 105 twinkling stars (`spawnStars`), while respecting `prefers-reduced-motion`.
  - Added 45-degree falling shooting-star generator (`spawnMeteors`) and dual-color left/right click ripple emitter (`spawnRipple`) with `contextmenu` suppression.
  - Built multi-stage typewriter engine (`typeWelcome` -> nav reveal + sky activation -> continuous `runTitleCycle`) alternating 9 discipline titles (`ACTIVE_HOST`, `3d visualization`, `motion & vfx`, `procedural design`, `isometric dioramas`, `creative engineering`, `graphic & print`, `sound & video`, `linux & systems`) and subtitles using sine/quadratic ease-in-out keystroke latency (`40ms`-`270ms`), `38ms` synchronized backspacing, and uncropped vertical subtitle transitions (`750ms ease-out` / `420ms ease-in`).
- **Interactive 11-Star Constellation Map & Category Showcase (`script.js`, `catalog.js`, `index.html`, `style.css`)**:
  - Built SVG constellation network (`<svg class="constellation-svg">` with `#starline-glow` Gaussian filter) connecting Spatial/3D, Code & Systems, and Sensory/Media clusters across 4 responsive coordinate presets (`landscape`, `compact`, `square`, `portrait`) synced via `ResizeObserver`, `visualViewport`, and smooth `520ms` SVG coordinate animation (`animateSvgLines`).
  - Implemented in-place circular-to-rectangular star preview expansion (`rememberRatio`, `warmBigThumbs` upgrade from `=s400` to `=s800` Google Drive thumbnails, viewport `MARGIN: 12px` edge clamping, and smart left/center/right directional `.node-info` floating captions) with full two-tap touch interaction on Android/mobile devices.
  - Populated 11 portfolio disciplines in `window.RIZKYBY_CATALOG`: **3D Motion Graphics** (5 Instagram reels/scenes), **Realistic 3D Render** (6 photoreal/archviz/automotive/still-life renders), **Isometric** (11 consecutive miniature diorama studies), **Surrealism** (4 dreamscapes), **Astronomy** (3 cosmic simulations), **VFX & Dynamics** (3 Instagram/TikTok destruction & assembly works), **Procedural Modeling** (1 Geometry Nodes reel + 8 BlendKit assets with CDN thumbnails), **Audio & Music** (SoundCloud synthwave track + Drive vocal engineering), **Code & Systems** (*RizkybyMONITOR*, *SkyRetail POS Suite*, *Writepath Creative Suite*, VM/OS installations + 3 Drive screenshot strips, and live site entry), **Graphic Design** (2 procedural Blender/Affinity raster dither pipelines + *YEARBOOK 25* & *Magazine Perfecta* PDFs), and **Video Editing** (Drive aftermovie + TikTok vertical cut).
  - Implemented bare/naked detail panel renderer (`renderDetail`, `buildItem`, `buildAsset`) supporting dark Instagram embeds (`--ig-fill` aspect zoom scaling), responsive TikTok `ResizeObserver` `--tt-zoom` scaling, SoundCloud visual player, Google Drive `/preview` frames, `Escape` / nav dismissal, and deferred 360ms `iframe` DOM teardown.
- **Skills Matrix, Interactive SVG Donuts & Live 60 WPM Simulator (`skills.js`, `index.html`, `style.css`)**:
  - Added compact Touch Typing banner (`renderCompactTyping`, `60 WPM`, `~300 CPM`, `0-120+` gauge) opening `#sd-detail-typing` with certified Google Drive typing proof link and live real-time humanized typing simulator (`startSimulator`, `runSimulationParagraph`).
  - Built proportional speed governor (`200ms`/char mean target for `60.0 WPM`), bigram acceleration (`COMMON_BIGRAMS`), tricky-word lookahead (`getWordDetails`), adjacent-key single typos (`typoState = 1`) and 2-key overrun compound typos (`typoState = 2/3`), zero-shift `span` coloring, 2-line autoscroll stage, and rolling `WPM` / `CPM` / `ACC >= 95.0%` telemetry.
  - Built 3 interactive SVG donut cards (`renderDonutCard`, `attachDonutInteractions`, `describeArc`) with hover slice highlight, live center score, and dynamic status strip across **Craft & Disciplines** (6 domains, 34 competencies, avg 74), **Software & Tools** (5 toolchains, 12 tools: `Blender` `92`, `Adobe Photoshop` `71`, `Adobe Illustrator` `73`, unified `Affinity` `83`, `GIMP` `63`, `DaVinci Resolve` `71`, `FL Studio` `62`, `AI Agent` `86`, `VS Code` `78`, `Github` `74`, `Linux Console` `81`, `Qemu` `74`), and **Language Fluency** (`Indonesian` `91`, `Javanese` `86`, `English` `66`), plus two-tap touch navigation into `#sd-detail-craft`, `#sd-detail-software`, and `#sd-detail-language`.
- **Connect Network Hub (`connect.js`, `style.css`)**:
  - Added unified 3-account Instagram card (`@rizkyby.art`, `@rizkyby.portfolio`, `@rizbayuu_`), 3-column Social Channels row (`YouTube @rizky_bayuu`, `TikTok @rizkybayu354`, `Discord lamp_y` clipboard copy button with feedback badge), and `3+1` Creator & Marketplace grid (`GitHub @rizkybayuu`, `BlenderKit Author ID: 1305503`, `Shutterstock @rizkybayuu`, and centered `Fiverr` card).
- **Client Onboarding, 5-Toggle Inquiry Hub & Works Marquee (`hire.js`, `assets/media/showcase/*.jpg`, `style.css`)**:
  - Added 3-tag availability strip (`AVAILABLE FOR COMMISSIONS`, `Indonesia (UTC+7 / WIB)`, `Avg. Reply: < 24h`) and compact 5-toggle inquiry card defaulting to **Email** (`rizkybayus354@gmail.com`) alongside **WhatsApp**, **Fiverr Escrow**, **Discord**, and **Instagram DM** with symmetrical 50/50 open/copy actions (`copyTextToClipboard`).
  - Added 3x seamless infinite horizontal works marquee (`initMarqueeScroller`) across 12 curated Instagram showcase works with local compressed `.jpg` thumbnails (`assets/media/showcase/`), pointer dragging with velocity inertia, wheel horizontal scrolling, hover pause, and `> 6px` drag-vs-click separation.
  - Added 2x2 Services & Deliverables grid (4 commercial packages), 4-step Collaboration Workflow roadmap, and 3 Working Principles cards.
- **GitLab Pages Deployment Pipeline & Repository Documentation (`.gitlab-ci.yml`, `README.md`, `CHANGELOG.md`, `assets/media/README.md`)**:
  - Added lightweight `alpine:latest` GitLab CI/CD workflow (`.gitlab-ci.yml`) publishing the clean static bundle to `public/` on every push to `main` (`https://rizkybayuu.gitlab.io/`).
  - Documented complete external Google Drive media catalog (`assets/media/README.md`), lightweight vector placeholder (`assets/media/thumbnail.svg`), and dual-host deployment instructions (`README.md`).

#### Changed
- **Host & Brand Adaptability (`script.js`, `catalog.js`, `index.html`, `skills.js`, `README.md`)**:
  - Added dynamic host detection (`ACTIVE_HOST`) so the portfolio seamlessly identifies itself as `rizkybayuu.gitlab.io` when served on GitLab Pages and `rizkybayuu.github.io` on GitHub Pages, with mutual cross-links inside **Code & Systems**.
  - Standardized creative design software naming to unified `Affinity` across `skills.js`, `README.md`, and `CHANGELOG.md`.

#### Fixed
- **CI Artifact Hygiene & Mobile Asset Freshness (`.gitlab-ci.yml`, `index.html`)**:
  - Excluded non-public `.git`, `node_modules`, `public/`, and internal `AGENTS.md` context files from published GitLab Pages artifacts while forcing fresh CSS/JS fetches on mobile via `?v=1.0` cache busting.
