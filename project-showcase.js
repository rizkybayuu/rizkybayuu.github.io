/**
 * rizkybayuu.gitlab.io / rizkybayuu.github.io - Clean Editorial Video Showcase
 * Renders pure looping muted video frames (zero HUD overlays, zero controls, zero badges)
 * paired with factual, repo-grounded technical descriptions in alternating split rows
 * and balanced multi-video strips with IntersectionObserver autoplay/pause.
 */

(() => {
  'use strict';

  const SUPPORTS_NATIVE_JS_PIP = Boolean(
    typeof document !== 'undefined'
    && document.pictureInPictureEnabled
    && typeof HTMLVideoElement !== 'undefined'
    && typeof HTMLVideoElement.prototype.requestPictureInPicture === 'function'
  );

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function renderVideoBox(src, poster, aspect, altLabel, accentRgb) {
    const vars = accentRgb ? `--vid-accent-rgb: ${escapeHtml(accentRgb)};` : '';
    const disablePipAttr = SUPPORTS_NATIVE_JS_PIP ? '' : ' disablePictureInPicture';
    return `
      <div class="zc-vid-box" style="aspect-ratio: ${escapeHtml(aspect)}; ${vars}">
        <video class="zc-vid-el"
          data-src="${escapeHtml(src)}"
          poster="${escapeHtml(poster)}"
          aria-label="${escapeHtml(altLabel)}"
          muted
          loop
          playsinline
          preload="none"
          disableRemotePlayback${disablePipAttr}></video>
        <button type="button" class="zc-vid-pip-btn" aria-label="Picture-in-Picture" title="Picture-in-Picture">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2"></rect>
            <rect x="12" y="10" width="8" height="6" rx="1" fill="currentColor" stroke="none"></rect>
          </svg>
        </button>
        <div class="zc-vid-pip-placeholder" role="button" tabindex="0" aria-label="Return video from Picture-in-Picture">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2.5"></rect>
            <path d="M7 9l4 4m0 0V9.5m0 3.5H7.5"></path>
            <rect x="13" y="13" width="6.5" height="4.8" rx="1" fill="currentColor" stroke="none"></rect>
          </svg>
          <span>This video is playing in Picture-in-Picture mode.</span>
        </div>
      </div>
    `;
  }

  function renderSplitRow(item, reversed, aspect) {
    const videoHtml = renderVideoBox(item.src, item.poster, aspect, item.title, item.accentRgb);
    const copyHtml = `
      <div class="zc-split-copy">
        <span class="zc-split-kicker">${escapeHtml(item.kicker)}</span>
        <h3 class="zc-split-title">${escapeHtml(item.title)}</h3>
        <p class="zc-split-desc">${escapeHtml(item.desc)}</p>
      </div>
    `;
    return `
      <div class="zc-split-row${reversed ? ' is-reversed' : ''}">
        ${videoHtml}
        ${copyHtml}
      </div>
    `;
  }

  function renderZuCompleluxeShowcase() {
    const menuClip = {
      kicker: 'zumawebploader.dll · zumawebpplayer.dll · zumatransition.dll',
      title: 'Animated WebP Loading & Main Menu',
      src: '/assets/projects/zucompleluxe/showcase/webp_menu.mp4',
      poster: '/assets/projects/zucompleluxe/showcase/webp_menu.jpg',
      desc: 'Streams multi-frame WebP assets for LoadingScreen and MainMenu via a RIFF ANMF decoder with asynchronous double-buffered swaps. Screen transitions use Hybrid Time-Warp playback synced to 30-frame checkpoints, paired with <CompositeButton> trigger-mask hit testing in layout.xml.'
    };

    const gameplayClips = [
      {
        title: 'Multi-Curve Desert Temple',
        src: '/assets/projects/zucompleluxe/showcase/gameplay_1.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/gameplay_1.jpg'
      },
      {
        title: 'Priority Tunnels & Dual Skulls',
        src: '/assets/projects/zucompleluxe/showcase/gameplay_2.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/gameplay_2.jpg'
      },
      {
        title: 'Affinity Light & Cavern Flow',
        src: '/assets/projects/zucompleluxe/showcase/gameplay_3.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/gameplay_3.jpg'
      }
    ];

    const featurePairs = [
      {
        reversed: true,
        kicker: 'zumacolorblind.dll',
        title: 'Colorblind Mode',
        src: '/assets/projects/zucompleluxe/showcase/colorblind.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/colorblind.jpg',
        desc: 'Loads _baSymbol.jpg and _baDotSymbol.jpg once into memory to render high-contrast outlined symbol overlays with color-matched glow over track balls, shot bullets, powerup spheres, the frog mouth ball, and back-dot indicators while keeping original sphere colors intact.'
      },
      {
        reversed: false,
        kicker: 'zumaextraoption.dll',
        title: '3-D Visual Acceleration',
        src: '/assets/projects/zucompleluxe/showcase/visual_3d.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/visual_3d.jpg',
        desc: "Replaces PopCap's legacy Direct3D 7 option with a CPUID-dispatched SSE2 and scalar 2x2 bilinear rotation renderer running in system RAM. Avoids Direct3D 7 VRAM overflows and WDDM lock stalls while keeping rotated rolling balls, shadows, additive glows, and spinning menu elements active."
      },
      {
        reversed: true,
        kicker: 'zumawebpplayer.dll · zumadisplay.dll · zumaextraoption.dll',
        title: 'Animated WebP Options & Hardware Cursor',
        src: '/assets/projects/zucompleluxe/showcase/webp_cursor.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/webp_cursor.jpg',
        desc: 'Adds persistent Animated WebP and Colorblind Mode checkboxes to the in-game Options dialog synced to properties/zucomplexconf.ini, alongside native 32-bit ARGB Win32 HCURSOR generation in zumadisplay.dll that replaces legacy DirectDraw software cursor blits.'
      },
      {
        reversed: false,
        kicker: 'zumatestingkit.dll',
        title: 'Developer Mode & Testing Kit',
        src: '/assets/projects/zucompleluxe/showcase/dev_testingkit.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/dev_testingkit.jpg',
        desc: 'Opt-in testing module activated only when zumatest.log is present in the game folder. Injects the zero-disk DevTester profile with locked Rename/Delete buttons, unlocks all Adventure stages and Gauntlet maps to Sun God rank, unveils Secret Temple 5 (Stage 13: "The Void"), adds a custom DevTester Guide, and enables middle-click instant stage completion.'
      },
      {
        reversed: true,
        kicker: 'zumacplxcredit.dll',
        title: 'Extra Credits — ZuCompleluxe Project',
        src: '/assets/projects/zucompleluxe/showcase/extra_credits.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/extra_credits.jpg',
        desc: 'Appends custom ZuCompleluxe Project credits to the in-game credits screen covering development, 2D concept/UI art, audio, handcrafted spheres, tutorial authorship, and beta testing, ending with interactive Tutorial, GitHub, and GitLab stone buttons.'
      }
    ];

    const skinClips = [
      {
        label: 'Day',
        accentRgb: '255, 184, 102',
        src: '/assets/projects/zucompleluxe/showcase/skin_day.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/skin_day.jpg'
      },
      {
        label: 'Sunset',
        accentRgb: '255, 126, 110',
        src: '/assets/projects/zucompleluxe/showcase/skin_sunset.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/skin_sunset.jpg'
      },
      {
        label: 'Night',
        accentRgb: '192, 123, 255',
        src: '/assets/projects/zucompleluxe/showcase/skin_night.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/skin_night.jpg'
      },
      {
        label: 'Storm',
        accentRgb: '127, 209, 255',
        src: '/assets/projects/zucompleluxe/showcase/skin_storm.mp4',
        poster: '/assets/projects/zucompleluxe/showcase/skin_storm.jpg'
      }
    ];

    return `
      <div class="zc-editorial-stack">
        ${renderSplitRow(menuClip, false, '16 / 9')}

        <section class="zc-group-block" id="zc-sec-gameplay" aria-label="Widescreen Multi-Curve Gameplay">
          <div class="zc-split-copy">
            <span class="zc-split-kicker">zumaextracurve.dll · zumaextracolor.dll · zumapriority.dll · zumablends.dll</span>
            <h3 class="zc-split-title">Widescreen Multi-Curve Gameplay</h3>
            <p class="zc-split-desc">Runs Zuma Deluxe at arbitrary custom resolutions such as 1200x675 with up to 10 concurrent ball curves and skulls, 12 ball colors with dynamic color-ramp balancing (zumacolorramp.dll), Priority 0–20 depth layering, 33 Affinity blend modes, and unconstrained ZPV1 float32 curve paths.</p>
          </div>
          <div class="zc-group-grid cols-3">
            ${gameplayClips.map(c => renderVideoBox(c.src, c.poster, '16 / 9', c.title, null)).join('')}
          </div>
        </section>

        ${featurePairs.map(item => renderSplitRow(item, item.reversed, '16 / 9')).join('')}

        <section class="zc-group-block" id="zc-sec-skins" aria-label="Map Skins and Conditional Variants">
          <div class="zc-split-copy">
            <span class="zc-split-kicker">zumaextraskin.dll</span>
            <h3 class="zc-split-title">Map Skins &amp; Conditional Variants</h3>
            <p class="zc-split-desc">Supports parameterized level variants via &lt;Variant&gt;, &lt;StageProgression var1..var13&gt;, &lt;SkinSwitcher&gt;, and conditional when="..." sprite and cutout filtering, with per-profile variant unlocks saved in userdata/variants.ini.</p>
          </div>
          <div class="zc-group-grid cols-2">
            ${skinClips
              .map(s => `
                <div class="zc-skin-item" style="--vid-accent-rgb: ${escapeHtml(s.accentRgb)};">
                  ${renderVideoBox(s.src, s.poster, '16 / 9', `${s.label} skin preset`, s.accentRgb)}
                  <div class="zc-skin-label">
                    <span class="zc-skin-dot" aria-hidden="true"></span>
                    <span>${escapeHtml(s.label)}</span>
                  </div>
                </div>
              `)
              .join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderZuPatherShowcase() {
    const workflowRows = [
      {
        kicker: 'LEVEL IO · .zupath',
        title: 'New, Open, Save & Close Canvas',
        src: '/assets/projects/zupather/showcase/project_io.mp4',
        poster: '/assets/projects/zupather/showcase/project_io.jpg',
        desc: 'Stores working level projects as non-destructive JSON files (.zupath), preserving Bézier control anchors, tangent handles, frog anchors, coin waypoints, cutout overlays, sprites, and background alpha masks across Clay modal dialogs.'
      },
      {
        kicker: 'EXTRAVAR · when="..."',
        title: 'Map Variants & Layer Compositing',
        src: '/assets/projects/zupather/showcase/map_variants.mp4?v=2',
        poster: '/assets/projects/zupather/showcase/map_variants.jpg',
        desc: 'Authors and previews conditional when="..." level variants (day, sunset, night, storm) with numbered Alt+1..9 / Alt+0 shortcuts, BgAlpha masking, streaming animated WebP playback, and live 33 Affinity blend modes.'
      },
      {
        kicker: 'CURV · ZPV1',
        title: 'Zuma Curve Editor (Deluxe & Revenge)',
        src: '/assets/projects/zupather/showcase/curve_editor.mp4?v=2',
        poster: '/assets/projects/zupather/showcase/curve_editor.jpg',
        desc: 'Edits 1 to 10 concurrent Bézier curve tracks with Draw, Priority (0–20), Tunnel, and Clump/Loose spacing controls. Resamples trajectories at exact Δs = 1.0px arc-length increments with drift-free delta quantization and optional ZPV1 float32 portal trailers.'
      },
      {
        kicker: 'STAGE OBJECTS',
        title: 'Element Mode (Frog & Coins)',
        src: '/assets/projects/zupather/showcase/element_mode.mp4',
        poster: '/assets/projects/zupather/showcase/element_mode.jpg',
        desc: 'Positions the central Frog shooter anchor and Treasure Point coin waypoints directly on the stage canvas with strict selection locking for hidden layers and transactional undo/redo history.'
      },
      {
        kicker: 'CANVAS & LAYOUT',
        title: 'Canvas Mode & Resizing',
        src: '/assets/projects/zupather/showcase/canvas_mode.mp4',
        poster: '/assets/projects/zupather/showcase/canvas_mode.jpg',
        desc: 'Configures stage dimensions (640x480, 800x600, 1200x675, or custom sizes), background image fit and 9-anchor alignment, and optional synchronized scaling across elements, curves, and overlays.'
      },
      {
        kicker: 'ENGINE SYNCHRONIZER',
        title: 'Import Canvas from Zuma Folder',
        src: '/assets/projects/zupather/showcase/import_folder.mp4',
        poster: '/assets/projects/zupather/showcase/import_folder.jpg',
        desc: 'Reads existing stages directly from a linked Zuma Deluxe folder—parsing levels.xml declarations, binary .dat trajectories, sprites, and cutouts—while protecting vanilla StageProgression levels and generating levels.xml.bak backups on export.'
      },
      {
        kicker: 'PHYSICS SIMULATION',
        title: 'Rolling Ball Preview Mode',
        src: '/assets/projects/zupather/showcase/rolling_balls.mp4',
        poster: '/assets/projects/zupather/showcase/rolling_balls.jpg',
        desc: 'Simulates uniform-velocity 2D (Ctrl+L) and 3D (Ctrl+Shift+D) rolling balls along active curves to inspect pacing and skull rotation, adapting automatically from 6 vanilla spheres up to 256 baBall* sprites found in the linked game folder.'
      },
      {
        kicker: 'ACCESSIBILITY PREVIEW',
        title: 'Colorblind Symbol Preview',
        src: '/assets/projects/zupather/showcase/colorblind_preview.mp4',
        poster: '/assets/projects/zupather/showcase/colorblind_preview.jpg',
        desc: "Overlays high-contrast colorblind symbols onto simulated rolling balls inside the editor viewport, matching ZuCompleluxe's zumacolorblind.dll rendering so multi-color track readability can be checked before export."
      }
    ];

    return `
      <div class="zc-editorial-stack">
        ${workflowRows.map((item, idx) => renderSplitRow(item, idx % 2 === 1, '816 / 600')).join('')}
      </div>
    `;
  }

  function renderShowcaseHtml(projectKey) {
    if (projectKey === 'zucompleluxe') return renderZuCompleluxeShowcase();
    if (projectKey === 'zupather') return renderZuPatherShowcase();
    return '';
  }

  let playObserver = null;
  let warmObserver = null;
  let heroObserver = null;
  let cleanupFns = [];
  let activeFloatPip = null;

  function isVideoInPiP(vid) {
    if (!vid) return false;
    return Boolean(document.pictureInPictureElement === vid || vid.dataset.pipActive === '1');
  }

  function attachVideoSrc(vid) {
    if (!vid) return;
    if (!vid.getAttribute('src')) {
      const ds = vid.getAttribute('data-src');
      if (ds) {
        vid.setAttribute('src', ds);
        try { vid.load(); } catch (_) {}
      }
    }
  }

  function detachVideoSrc(vid, force) {
    if (!vid) return;
    if (!force && isVideoInPiP(vid)) return;
    try { vid.pause(); } catch (_) {}
    if (vid.hasAttribute('src')) {
      vid.removeAttribute('src');
      try { vid.load(); } catch (_) {}
    }
  }

  function closeFloatingPiP(resumeInline) {
    const cur = activeFloatPip;
    if (!cur) return;
    activeFloatPip = null;

    if (cur.sourceVid && cur.floatVid) {
      try {
        if (Number.isFinite(cur.floatVid.currentTime) && cur.sourceVid.readyState >= 1) {
          cur.sourceVid.currentTime = cur.floatVid.currentTime;
        }
      } catch (_) {}
    }
    if (cur.sourceBox) cur.sourceBox.classList.remove('is-pip-active');
    if (cur.sourceVid) delete cur.sourceVid.dataset.pipActive;
    if (typeof cur.cleanup === 'function') cur.cleanup();
    if (resumeInline !== false && typeof cur.onReturn === 'function') {
      cur.onReturn();
    }
  }

  function openFloatingPiP(box, vid, onReturnCallback) {
    if (!box || !vid) return;
    closeFloatingPiP(true);

    attachVideoSrc(vid);
    const srcUrl = vid.getAttribute('data-src') || vid.getAttribute('src');
    if (!srcUrl) return;

    const startTime = Number.isFinite(vid.currentTime) ? vid.currentTime : 0;
    try { vid.pause(); } catch (_) {}

    vid.dataset.pipActive = '1';
    box.classList.add('is-pip-active');
    box.classList.remove('is-tilting');
    box.style.setProperty('--rx', '0deg');
    box.style.setProperty('--ry', '0deg');

    const pipEl = document.createElement('div');
    pipEl.id = 'zc-pip-float';
    pipEl.className = 'zc-pip-float';
    pipEl.setAttribute('role', 'dialog');
    pipEl.setAttribute('aria-label', vid.getAttribute('aria-label') || 'Picture-in-Picture');
    pipEl.style.aspectRatio = box.style.aspectRatio || '16 / 9';

    const compStyle = window.getComputedStyle(box);
    const accent = compStyle.getPropertyValue('--project-accent').trim() || '#ff9d66';
    const accentRgb = compStyle.getPropertyValue('--vid-accent-rgb').trim()
      || compStyle.getPropertyValue('--project-accent-rgb').trim()
      || '255, 157, 102';
    pipEl.style.setProperty('--project-accent', accent);
    pipEl.style.setProperty('--project-accent-rgb', accentRgb);

    const floatVid = document.createElement('video');
    floatVid.className = 'zc-pip-video';
    floatVid.muted = true;
    floatVid.loop = true;
    floatVid.playsInline = true;
    floatVid.autoplay = true;
    floatVid.setAttribute('muted', '');
    floatVid.setAttribute('loop', '');
    floatVid.setAttribute('playsinline', '');
    floatVid.disableRemotePlayback = true;
    floatVid.disablePictureInPicture = true;
    floatVid.setAttribute('disablepictureinpicture', '');
    floatVid.poster = vid.getAttribute('poster') || '';

    const controls = document.createElement('div');
    controls.className = 'zc-pip-controls';
    controls.innerHTML = `
      <button type="button" class="zc-pip-ctrl-btn" data-pip-action="return" aria-label="Back to card" title="Return to card">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2"></rect>
          <polyline points="14 9 9 14 14 14"></polyline>
          <line x1="9" y1="14" x2="9" y2="9"></line>
        </svg>
      </button>
      <button type="button" class="zc-pip-ctrl-btn is-close" data-pip-action="close" aria-label="Close Picture-in-Picture" title="Close (Esc)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

    const bottomBar = document.createElement('div');
    bottomBar.className = 'zc-pip-bottom';
    bottomBar.innerHTML = `
      <input type="range" class="zc-pip-seek" min="0" max="1000" step="1" value="0" aria-label="Seek video" />
      <div class="zc-pip-transport">
        <div class="zc-pip-transport-left">
          <button type="button" class="zc-pip-mini-btn" data-pip-action="rew5" aria-label="Rewind 5 seconds" title="-5s">-5s</button>
          <button type="button" class="zc-pip-mini-btn is-play" data-pip-action="toggle" aria-label="Pause or play" title="Play / Pause">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1"></rect>
              <rect x="14" y="5" width="4" height="14" rx="1"></rect>
            </svg>
          </button>
          <button type="button" class="zc-pip-mini-btn" data-pip-action="fwd5" aria-label="Forward 5 seconds" title="+5s">+5s</button>
        </div>
        <span class="zc-pip-time">0:00 / 0:00</span>
      </div>
    `;

    const seekInput = bottomBar.querySelector('.zc-pip-seek');
    const timeLabel = bottomBar.querySelector('.zc-pip-time');

    const formatPipTime = sec => {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const total = Math.floor(sec);
      const mins = Math.floor(total / 60);
      const secs = total % 60;
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const resizeTL = document.createElement('div');
    resizeTL.className = 'zc-pip-resize-tl';
    resizeTL.setAttribute('aria-hidden', 'true');

    const resizeBR = document.createElement('div');
    resizeBR.className = 'zc-pip-resize-br';
    resizeBR.setAttribute('aria-hidden', 'true');

    pipEl.appendChild(floatVid);
    pipEl.appendChild(controls);
    pipEl.appendChild(bottomBar);
    pipEl.appendChild(resizeTL);
    pipEl.appendChild(resizeBR);
    document.body.appendChild(pipEl);

    let isSeeking = false;

    const syncToggleIcon = () => {
      const btn = bottomBar.querySelector('[data-pip-action="toggle"]');
      if (!btn) return;
      btn.innerHTML = floatVid.paused
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="7,5 19,12 7,19"></polygon></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';
    };

    const syncTimeUi = () => {
      const dur = floatVid.duration;
      const cur = floatVid.currentTime || 0;
      if (timeLabel) {
        timeLabel.textContent = `${formatPipTime(cur)} / ${formatPipTime(dur)}`;
      }
      if (seekInput && !isSeeking && Number.isFinite(dur) && dur > 0) {
        const ratio = Math.max(0, Math.min(1, cur / dur));
        seekInput.value = String(Math.round(ratio * 1000));
        seekInput.style.setProperty('--pip-progress', `${(ratio * 100).toFixed(1)}%`);
      }
    };

    const onSeekInput = () => {
      if (!seekInput) return;
      isSeeking = true;
      const dur = floatVid.duration;
      const ratio = Number(seekInput.value) / 1000;
      seekInput.style.setProperty('--pip-progress', `${(ratio * 100).toFixed(1)}%`);
      if (Number.isFinite(dur) && dur > 0) {
        try { floatVid.currentTime = ratio * dur; } catch (_) {}
        if (timeLabel) {
          timeLabel.textContent = `${formatPipTime(floatVid.currentTime)} / ${formatPipTime(dur)}`;
        }
      }
    };

    const onSeekChange = () => {
      isSeeking = false;
      syncTimeUi();
    };

    floatVid.addEventListener('loadedmetadata', () => {
      try {
        if (startTime > 0 && startTime < (floatVid.duration || Infinity)) {
          floatVid.currentTime = startTime;
        }
      } catch (_) {}
      syncTimeUi();
      const p = floatVid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }, { once: true });
    floatVid.addEventListener('play', syncToggleIcon);
    floatVid.addEventListener('pause', syncToggleIcon);
    floatVid.addEventListener('timeupdate', syncTimeUi);
    if (seekInput) {
      seekInput.addEventListener('input', onSeekInput);
      seekInput.addEventListener('change', onSeekChange);
    }
    floatVid.src = srcUrl;
    try { floatVid.load(); } catch (_) {}

    let mode = null;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let origW = 460;
    let origH = 260;

    const pinToLeftTop = () => {
      const r = pipEl.getBoundingClientRect();
      pipEl.style.left = `${Math.round(r.left)}px`;
      pipEl.style.top = `${Math.round(r.top)}px`;
      pipEl.style.right = 'auto';
      pipEl.style.bottom = 'auto';
      return r;
    };

    const onPointerMove = e => {
      if (!mode) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (mode === 'drag') {
        const w = pipEl.offsetWidth || origW;
        const h = pipEl.offsetHeight || origH;
        const nextLeft = Math.max(8, Math.min(vw - w - 8, origLeft + dx));
        const nextTop = Math.max(8, Math.min(vh - h - 8, origTop + dy));
        pipEl.style.left = `${Math.round(nextLeft)}px`;
        pipEl.style.top = `${Math.round(nextTop)}px`;
      } else if (mode === 'resize-br') {
        const maxW = Math.min(760, vw - origLeft - 8);
        const nextW = Math.max(260, Math.min(maxW, origW + dx));
        pipEl.style.width = `${Math.round(nextW)}px`;
      } else if (mode === 'resize-tl') {
        const anchorRight = origLeft + origW;
        const anchorBottom = origTop + origH;
        const maxW = Math.min(760, anchorRight - 8);
        const nextW = Math.max(260, Math.min(maxW, origW - dx));
        pipEl.style.width = `${Math.round(nextW)}px`;
        const nextH = pipEl.offsetHeight || Math.round(nextW * (origH / Math.max(1, origW)));
        pipEl.style.left = `${Math.max(8, Math.round(anchorRight - nextW))}px`;
        pipEl.style.top = `${Math.max(8, Math.round(anchorBottom - nextH))}px`;
      }
    };

    const stopInteraction = () => {
      if (!mode) return;
      mode = null;
      pipEl.classList.remove('is-dragging');
      document.body.classList.remove('zc-pip-dragging');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopInteraction);
      window.removeEventListener('pointercancel', stopInteraction);
    };

    const onPointerDown = e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('.zc-pip-ctrl-btn, .zc-pip-bottom')) return;

      const rect = pinToLeftTop();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      origW = rect.width;
      origH = rect.height;

      if (e.target === resizeTL || resizeTL.contains(e.target)) {
        mode = 'resize-tl';
      } else if (e.target === resizeBR || resizeBR.contains(e.target)) {
        mode = 'resize-br';
      } else {
        mode = 'drag';
      }

      e.preventDefault();
      pipEl.classList.add('is-dragging');
      document.body.classList.add('zc-pip-dragging');
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', stopInteraction);
      window.addEventListener('pointercancel', stopInteraction);
    };

    const onControlsClick = e => {
      const btn = e.target.closest('[data-pip-action]');
      if (!btn) return;
      e.stopPropagation();
      const action = btn.getAttribute('data-pip-action');
      if (action === 'toggle') {
        if (floatVid.paused) {
          const p = floatVid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          try { floatVid.pause(); } catch (_) {}
        }
      } else if (action === 'rew5') {
        try {
          floatVid.currentTime = Math.max(0, (floatVid.currentTime || 0) - 5);
          syncTimeUi();
        } catch (_) {}
      } else if (action === 'fwd5') {
        try {
          const maxDur = Number.isFinite(floatVid.duration) ? floatVid.duration : Infinity;
          floatVid.currentTime = Math.min(maxDur, (floatVid.currentTime || 0) + 5);
          syncTimeUi();
        } catch (_) {}
      } else if (action === 'return' || action === 'close') {
        closeFloatingPiP(true);
      }
    };

    const onKeyDown = e => {
      if (e.key === 'Escape') {
        closeFloatingPiP(true);
      }
    };

    const onWindowResize = () => {
      if (pipEl.style.left && pipEl.style.left !== 'auto') {
        const rect = pipEl.getBoundingClientRect();
        const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
        const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
        pipEl.style.left = `${Math.max(8, Math.min(maxLeft, rect.left))}px`;
        pipEl.style.top = `${Math.max(8, Math.min(maxTop, rect.top))}px`;
      }
    };

    pipEl.addEventListener('pointerdown', onPointerDown);
    controls.addEventListener('click', onControlsClick);
    bottomBar.addEventListener('click', onControlsClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onWindowResize, { passive: true });

    activeFloatPip = {
      el: pipEl,
      floatVid,
      sourceBox: box,
      sourceVid: vid,
      onReturn: onReturnCallback,
      cleanup: () => {
        stopInteraction();
        pipEl.removeEventListener('pointerdown', onPointerDown);
        controls.removeEventListener('click', onControlsClick);
        bottomBar.removeEventListener('click', onControlsClick);
        if (seekInput) {
          seekInput.removeEventListener('input', onSeekInput);
          seekInput.removeEventListener('change', onSeekChange);
        }
        floatVid.removeEventListener('timeupdate', syncTimeUi);
        document.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onWindowResize);
        try { floatVid.pause(); } catch (_) {}
        if (floatVid.hasAttribute('src')) {
          floatVid.removeAttribute('src');
          try { floatVid.load(); } catch (_) {}
        }
        if (pipEl.parentNode) {
          pipEl.parentNode.removeChild(pipEl);
        }
      }
    };
  }

  function unmountTheaters() {
    closeFloatingPiP(false);
    if (playObserver) {
      playObserver.disconnect();
      playObserver = null;
    }
    if (warmObserver) {
      warmObserver.disconnect();
      warmObserver = null;
    }
    if (heroObserver) {
      heroObserver.disconnect();
      heroObserver = null;
    }
    cleanupFns.forEach(fn => {
      try { fn(); } catch (_) {}
    });
    cleanupFns = [];

    if (document.pictureInPictureElement &&
        document.pictureInPictureElement.classList &&
        document.pictureInPictureElement.classList.contains('zc-vid-el')) {
      try { document.exitPictureInPicture().catch(() => {}); } catch (_) {}
    }

    document.querySelectorAll('.zc-vid-el').forEach(v => detachVideoSrc(v, true));
  }

  function mountTheaters(rootEl) {
    unmountTheaters();
    if (!rootEl) return;

    const videos = Array.from(rootEl.querySelectorAll('.zc-vid-el'));
    const boxes = Array.from(rootEl.querySelectorAll('.zc-vid-box'));
    const heroSec = rootEl.querySelector('#zc-seg-hero');
    const heroVid = rootEl.querySelector('#zc-vid-loop');

    const reducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const finePointer = Boolean(
      window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );

    if (finePointer && !reducedMotion && boxes.length) {
      boxes.forEach(box => {
        let rafId = 0;
        let lastX = 0.5;
        let lastY = 0.5;

        const applyTilt = () => {
          rafId = 0;
          const rx = ((0.5 - lastY) * 13).toFixed(2);
          const ry = ((lastX - 0.5) * 15).toFixed(2);
          const gx = (lastX * 100).toFixed(1);
          const gy = (lastY * 100).toFixed(1);
          box.style.setProperty('--rx', `${rx}deg`);
          box.style.setProperty('--ry', `${ry}deg`);
          box.style.setProperty('--gx', `${gx}%`);
          box.style.setProperty('--gy', `${gy}%`);
        };

        const onMove = e => {
          if (box.classList.contains('is-pip-active')) return;
          const rect = box.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          lastX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          lastY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
          if (!box.classList.contains('is-tilting')) {
            box.classList.add('is-tilting');
          }
          if (!rafId) {
            rafId = window.requestAnimationFrame(applyTilt);
          }
        };

        const onLeave = () => {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          box.classList.remove('is-tilting');
          box.style.setProperty('--rx', '0deg');
          box.style.setProperty('--ry', '0deg');
          box.style.setProperty('--gx', '50%');
          box.style.setProperty('--gy', '30%');
        };

        box.addEventListener('pointermove', onMove, { passive: true });
        box.addEventListener('pointerleave', onLeave);
        cleanupFns.push(() => {
          if (rafId) window.cancelAnimationFrame(rafId);
          box.removeEventListener('pointermove', onMove);
          box.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    if (reducedMotion || typeof window.IntersectionObserver !== 'function') {
      return;
    }

    const visibleShowcase = new Set();
    let heroVisible = true;

    const safePlayVideo = vid => {
      if (!vid || document.hidden) return;
      if (activeFloatPip && activeFloatPip.sourceVid === vid) return;
      attachVideoSrc(vid);
      try {
        vid.muted = true;
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) {}
    };

    const toggleVideoPiP = (box, vid, forceFallback) => {
      if (!box || !vid) return;

      if (box.classList.contains('is-pip-active')) {
        if (document.pictureInPictureElement === vid && typeof document.exitPictureInPicture === 'function') {
          document.exitPictureInPicture().catch(() => {});
        } else if (activeFloatPip && activeFloatPip.sourceVid === vid) {
          closeFloatingPiP(true);
        }
        return;
      }

      const useNative = !forceFallback
        && document.pictureInPictureEnabled
        && typeof vid.requestPictureInPicture === 'function'
        && !vid.disablePictureInPicture;

      if (useNative) {
        closeFloatingPiP(true);
        attachVideoSrc(vid);
        try {
          vid.muted = true;
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}

        const launchNative = () => {
          vid.requestPictureInPicture().catch(() => {
            openFloatingPiP(box, vid, () => {
              if (visibleShowcase.has(vid)) safePlayVideo(vid);
            });
          });
        };

        if (vid.readyState >= 1) {
          launchNative();
        } else {
          vid.addEventListener('loadedmetadata', launchNative, { once: true });
        }
        return;
      }

      openFloatingPiP(box, vid, () => {
        if (visibleShowcase.has(vid)) safePlayVideo(vid);
      });
    };

    boxes.forEach(box => {
      const vid = box.querySelector('.zc-vid-el');
      const pipBtn = box.querySelector('.zc-vid-pip-btn');
      const placeholder = box.querySelector('.zc-vid-pip-placeholder');
      if (!vid) return;

      if (!SUPPORTS_NATIVE_JS_PIP) {
        vid.disablePictureInPicture = true;
        vid.setAttribute('disablepictureinpicture', '');
      }

      const onEnterNative = () => {
        vid.dataset.pipActive = '1';
        box.classList.add('is-pip-active');
        box.classList.remove('is-tilting');
        box.style.setProperty('--rx', '0deg');
        box.style.setProperty('--ry', '0deg');
      };

      const onLeaveNative = () => {
        delete vid.dataset.pipActive;
        box.classList.remove('is-pip-active');
        if (!visibleShowcase.has(vid) && !vid.paused) {
          try { vid.pause(); } catch (_) {}
        }
      };

      const onPipBtnClick = e => {
        e.preventDefault();
        e.stopPropagation();
        toggleVideoPiP(box, vid, Boolean(e.altKey));
      };

      const onBoxDblClick = e => {
        if (e.target && e.target.closest('.zc-vid-pip-btn, .zc-vid-pip-placeholder')) return;
        toggleVideoPiP(box, vid, Boolean(e.altKey));
      };

      const onPlaceholderClick = e => {
        e.stopPropagation();
        toggleVideoPiP(box, vid);
      };

      const onPlaceholderKey = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleVideoPiP(box, vid);
        }
      };

      vid.addEventListener('enterpictureinpicture', onEnterNative);
      vid.addEventListener('leavepictureinpicture', onLeaveNative);
      if (pipBtn) pipBtn.addEventListener('click', onPipBtnClick);
      box.addEventListener('dblclick', onBoxDblClick);
      if (placeholder) {
        placeholder.addEventListener('click', onPlaceholderClick);
        placeholder.addEventListener('keydown', onPlaceholderKey);
      }

      cleanupFns.push(() => {
        vid.removeEventListener('enterpictureinpicture', onEnterNative);
        vid.removeEventListener('leavepictureinpicture', onLeaveNative);
        if (pipBtn) pipBtn.removeEventListener('click', onPipBtnClick);
        box.removeEventListener('dblclick', onBoxDblClick);
        if (placeholder) {
          placeholder.removeEventListener('click', onPlaceholderClick);
          placeholder.removeEventListener('keydown', onPlaceholderKey);
        }
      });
    });

    const observerRoot = rootEl;

    if (videos.length) {
      playObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const vid = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            visibleShowcase.add(vid);
            safePlayVideo(vid);
          } else {
            visibleShowcase.delete(vid);
            if (!isVideoInPiP(vid) && !vid.paused) {
              try { vid.pause(); } catch (_) {}
            }
          }
        });
      }, { root: observerRoot, rootMargin: '40px 0px', threshold: [0, 0.15] });

      warmObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const vid = entry.target;
          if (!entry.isIntersecting) {
            visibleShowcase.delete(vid);
            if (!isVideoInPiP(vid)) {
              detachVideoSrc(vid, false);
            }
          }
        });
      }, { root: observerRoot, rootMargin: '450px 0px', threshold: 0 });

      videos.forEach(v => {
        playObserver.observe(v);
        warmObserver.observe(v);
      });
    }

    if (heroSec && heroVid) {
      heroObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          heroVisible = Boolean(entry.isIntersecting && entry.intersectionRatio >= 0.05);
          if (!heroVid.classList.contains('is-visible')) return;
          if (heroVisible && !document.hidden) {
            try {
              heroVid.muted = true;
              const p = heroVid.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (_) {}
          } else if (!heroVid.paused) {
            try { heroVid.pause(); } catch (_) {}
          }
        });
      }, { root: observerRoot, threshold: [0, 0.05] });

      heroObserver.observe(heroSec);
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (heroVid && !heroVid.paused) {
          try { heroVid.pause(); } catch (_) {}
        }
        videos.forEach(v => {
          if (!isVideoInPiP(v) && !v.paused) {
            try { v.pause(); } catch (_) {}
          }
        });
      } else {
        if (heroVid && heroVisible && heroVid.classList.contains('is-visible')) {
          try {
            heroVid.muted = true;
            const p = heroVid.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (_) {}
        }
        visibleShowcase.forEach(safePlayVideo);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    cleanupFns.push(() => document.removeEventListener('visibilitychange', onVisibilityChange));
  }

  window.RIZKYBY_SHOWCASE = {
    renderShowcaseHtml,
    renderSectionHtml: renderShowcaseHtml,
    mountTheaters,
    unmountTheaters,
    closeFloatingPiP: () => closeFloatingPiP(true)
  };
})();
