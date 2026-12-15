import { FrutigerScene, type LightMode, type ThemeMode } from './scene/FrutigerScene';
import wallpaperDarkUrl from './assets/wallpapers/frutigernext_dark.webp';
import wallpaperLightUrl from './assets/wallpapers/frutigernext_light.webp';

const SECTION_IDS = ['overview', 'architecture', 'modules', 'license'] as const;
type SectionId = (typeof SECTION_IDS)[number];

const DEFAULT_TITLE = 'Frutiger next — Interactive 3D & Windows 11 GUI Restoration';
const SECTION_TITLES: Record<SectionId, string> = {
  overview: 'Overview',
  architecture: 'Architecture',
  modules: 'Modules',
  license: 'License',
};

function normalizeSection(seg: string | null | undefined): SectionId | null {
  if (!seg) return null;
  const key = seg.trim().replace(/^#\/?/, '').toLowerCase();
  return (SECTION_IDS as readonly string[]).includes(key) ? (key as SectionId) : null;
}

function parsePathAndSection(rawUrl: string): { basePath: string; section: SectionId | null; search: string } {
  const url = new URL(rawUrl, window.location.origin);
  const segs = url.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const tailSec = segs.length > 0 ? normalizeSection(segs[segs.length - 1]) : null;
  const baseSegs = tailSec ? segs.slice(0, -1) : segs;
  const section = tailSec || normalizeSection(url.hash);
  const basePath = baseSegs.length > 0 ? '/' + baseSegs.join('/') : '';
  return { basePath, section, search: url.search };
}

function mountSectionUrlSync(basePath: string, initialSection: SectionId | null, initialSearch: string): void {
  const sectionsPresent = SECTION_IDS.some((id) => document.getElementById(id) !== null);
  if (!sectionsPresent) return;

  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.topnav a[data-section]'));
  const allSectionAnchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-section]'));

  let currentSection: SectionId | null = initialSection;
  let rafId = 0;
  let lockTimer: number | null = null;
  let settleTimer: number | null = null;
  let isProgrammaticScroll = false;
  let lockedSection: SectionId | null = null;
  let userInteracted = false;

  const buildSectionUrl = (section: SectionId | null): string => {
    const path = section ? `${basePath}/${section}` : (basePath || '/');
    const search = window.location.search || initialSearch || '';
    return `${path}${search}`;
  };

  allSectionAnchors.forEach((a) => {
    const raw = a.dataset.section;
    const sec = raw === 'hero' ? null : normalizeSection(raw);
    a.setAttribute('href', buildSectionUrl(sec));
  });

  const updateNavAndTitle = (section: SectionId | null): void => {
    navLinks.forEach((a) => {
      a.classList.toggle('is-active', a.dataset.section === section);
    });
    document.title = section ? `Frutiger next · ${SECTION_TITLES[section]}` : DEFAULT_TITLE;
  };

  const getElementTop = (el: HTMLElement | null): number => {
    if (!el) return 0;
    return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
  };

  const revealThroughSection = (section: SectionId | null): void => {
    if (!section) return;
    const targetIdx = SECTION_IDS.indexOf(section);
    SECTION_IDS.slice(0, targetIdx + 1).forEach((id) => {
      const secEl = document.getElementById(id);
      secEl?.querySelectorAll<HTMLElement>('.reveal').forEach((r) => r.classList.add('visible'));
    });
  };

  const detectActiveSection = (): SectionId | null => {
    const scrollY = window.scrollY;
    const clientH = window.innerHeight || document.documentElement.clientHeight;
    const scrollH = document.documentElement.scrollHeight;
    if (scrollH > clientH && scrollY + clientH >= scrollH - 28) {
      return 'license';
    }
    const probeY = scrollY + clientH * 0.42;
    for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
      const id = SECTION_IDS[i];
      const el = document.getElementById(id);
      if (el && probeY >= getElementTop(el)) {
        return id;
      }
    }
    return null;
  };

  const syncUrl = (section: SectionId | null, push: boolean): void => {
    currentSection = section;
    updateNavAndTitle(section);
    if (window.location.protocol === 'file:' || !window.history || typeof window.history.replaceState !== 'function') {
      return;
    }
    const targetUrl = buildSectionUrl(section);
    const currentUrl = window.location.pathname + window.location.search + window.location.hash;
    if (currentUrl === targetUrl) return;
    try {
      if (push && typeof window.history.pushState === 'function') {
        window.history.pushState({ section }, '', targetUrl);
      } else {
        window.history.replaceState({ section }, '', targetUrl);
      }
    } catch { /* ignore history restrictions */ }
  };

  const clearLock = (): void => {
    if (lockTimer !== null) {
      window.clearTimeout(lockTimer);
      lockTimer = null;
    }
    isProgrammaticScroll = false;
    lockedSection = null;
  };

  const getTargetTop = (section: SectionId | null): number => {
    if (!section) return 0;
    return getElementTop(document.getElementById(section));
  };

  const scrollToSection = (
    section: SectionId | null,
    opts: { push?: boolean; instant?: boolean; syncUrl?: boolean } = {}
  ): void => {
    const targetSec = normalizeSection(section);
    const targetTop = getTargetTop(targetSec);
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instant = Boolean(opts.instant) || reducedMotion;

    revealThroughSection(targetSec);

    if (opts.syncUrl !== false) {
      syncUrl(targetSec, Boolean(opts.push));
    } else {
      currentSection = targetSec;
      updateNavAndTitle(targetSec);
    }

    clearLock();
    isProgrammaticScroll = true;
    lockedSection = targetSec;
    if (instant) {
      window.scrollTo(0, targetTop);
      lockTimer = window.setTimeout(clearLock, 120);
    } else {
      lockTimer = window.setTimeout(clearLock, 1000);
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const evaluateScroll = (): void => {
    rafId = 0;
    if (isProgrammaticScroll) {
      const targetTop = getTargetTop(lockedSection);
      if (Math.abs(window.scrollY - targetTop) <= 8) {
        clearLock();
      }
      return;
    }
    const detected = detectActiveSection();
    if (detected !== currentSection) {
      syncUrl(detected, false);
    }
  };

  const onScroll = (): void => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(evaluateScroll);
  };

  const onManualInput = (e: Event): void => {
    if (e.type === 'pointerdown') {
      const bar = document.getElementById('fn-edge-scrollbar');
      const target = e.target as Node | null;
      if (!bar || !target || (target !== bar && !bar.contains(target))) return;
    } else if (e.type === 'keydown' && e instanceof KeyboardEvent) {
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        return;
      }
    }
    userInteracted = true;
    clearLock();
  };

  allSectionAnchors.forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      const raw = a.dataset.section;
      const targetSec = raw === 'hero' ? null : normalizeSection(raw);
      scrollToSection(targetSec, { push: true });
    });
  });

  window.addEventListener('popstate', () => {
    const parsed = parsePathAndSection(window.location.pathname + window.location.search + window.location.hash);
    scrollToSection(parsed.section, { syncUrl: false });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', onManualInput, { passive: true });
  window.addEventListener('touchstart', onManualInput, { passive: true });
  window.addEventListener('pointerdown', onManualInput, { passive: true });
  window.addEventListener('keydown', onManualInput, { passive: true });

  syncUrl(initialSection, false);

  if (initialSection) {
    window.requestAnimationFrame(() => {
      scrollToSection(initialSection, { instant: true, syncUrl: false });
    });
    settleTimer = window.setTimeout(() => {
      settleTimer = null;
      if (!userInteracted && currentSection) {
        const targetTop = getTargetTop(currentSection);
        if (Math.abs(window.scrollY - targetTop) > 4) {
          window.scrollTo(0, targetTop);
        }
      }
    }, 140);
    void settleTimer;
  }
}

function mountEdgeScrollbar(): () => void {
  const existing = document.getElementById('fn-edge-scrollbar');
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }

  const barEl = document.createElement('div');
  barEl.className = 'fn-edge-scrollbar is-hidden';
  barEl.id = 'fn-edge-scrollbar';
  barEl.setAttribute('aria-hidden', 'true');

  const trackEl = document.createElement('div');
  trackEl.className = 'fn-edge-track';
  const thumbEl = document.createElement('div');
  thumbEl.className = 'fn-edge-thumb';
  thumbEl.id = 'fn-edge-thumb';

  trackEl.appendChild(thumbEl);
  barEl.appendChild(trackEl);
  document.body.appendChild(barEl);

  let rafId = 0;
  let hideTimer: number | null = null;
  let isHovering = false;
  let isDragging = false;
  let dragStartY = 0;
  let dragStartScrollY = 0;
  let thumbHeight = 48;
  let maxTravel = 1;

  const getMetrics = () => {
    const clientH = window.innerHeight || document.documentElement.clientHeight;
    const scrollH = document.documentElement.scrollHeight;
    return { clientH, scrollH, maxScroll: scrollH - clientH };
  };

  const syncThumb = (): void => {
    rafId = 0;
    const { clientH, scrollH, maxScroll } = getMetrics();
    if (maxScroll <= 2) {
      barEl.classList.add('is-hidden');
      return;
    }
    barEl.classList.remove('is-hidden');
    const trackH = trackEl.clientHeight || Math.max(100, clientH - 28);
    thumbHeight = Math.max(44, Math.min(Math.round(trackH * 0.5), Math.round((clientH / scrollH) * trackH)));
    maxTravel = Math.max(1, trackH - thumbHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    thumbEl.style.height = `${thumbHeight}px`;
    thumbEl.style.transform = `translate3d(0, ${(ratio * maxTravel).toFixed(1)}px, 0)`;
  };

  const scheduleSync = (): void => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(syncThumb);
  };

  const showForScroll = (): void => {
    barEl.classList.add('is-scrolling');
    if (hideTimer !== null) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      barEl.classList.remove('is-scrolling');
      hideTimer = null;
    }, 950);
  };

  const onScroll = (): void => {
    scheduleSync();
    showForScroll();
  };

  const onEnter = (): void => {
    isHovering = true;
    barEl.classList.add('is-hovered');
    scheduleSync();
  };

  const onLeave = (): void => {
    isHovering = false;
    barEl.classList.remove('is-hovered');
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (!isDragging) return;
    const { maxScroll } = getMetrics();
    if (maxScroll <= 0) return;
    const deltaY = e.clientY - dragStartY;
    const targetY = Math.max(0, Math.min(maxScroll, dragStartScrollY + (deltaY / maxTravel) * maxScroll));
    window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
  };

  const endDrag = (): void => {
    if (!isDragging) return;
    isDragging = false;
    barEl.classList.remove('is-dragging');
    document.documentElement.classList.remove('fn-scrollbar-dragging');
    document.body.classList.remove('fn-scrollbar-dragging');
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
    if (!isHovering) {
      showForScroll();
    }
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    syncThumb();
    const { maxScroll } = getMetrics();
    if (maxScroll <= 2) return;

    if (e.target !== thumbEl) {
      const trackRect = trackEl.getBoundingClientRect();
      const clickY = e.clientY - trackRect.top;
      const ratio = Math.max(0, Math.min(1, (clickY - thumbHeight / 2) / maxTravel));
      window.scrollTo({ top: ratio * maxScroll, behavior: 'instant' as ScrollBehavior });
      syncThumb();
    }

    isDragging = true;
    dragStartY = e.clientY;
    dragStartScrollY = window.scrollY;
    barEl.classList.add('is-dragging');
    document.documentElement.classList.add('fn-scrollbar-dragging');
    document.body.classList.add('fn-scrollbar-dragging');
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  barEl.addEventListener('pointerenter', onEnter);
  barEl.addEventListener('pointerleave', onLeave);
  barEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('resize', scheduleSync, { passive: true });

  let resizeObserver: ResizeObserver | null = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(document.body);
  }

  scheduleSync();

  return () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }
    if (isDragging) {
      endDrag();
    } else {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      document.documentElement.classList.remove('fn-scrollbar-dragging');
      document.body.classList.remove('fn-scrollbar-dragging');
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    window.removeEventListener('scroll', onScroll);
    barEl.removeEventListener('pointerenter', onEnter);
    barEl.removeEventListener('pointerleave', onLeave);
    barEl.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('resize', scheduleSync);
    if (barEl.parentNode) {
      barEl.parentNode.removeChild(barEl);
    }
  };
}

function isWebGLAvailable(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function init(): void {
  const canvas = document.getElementById('frutiger-canvas') as HTMLCanvasElement | null;
  const loadingBadge = document.getElementById('loading-badge');
  const fallbackEl = document.getElementById('webgl-fallback');

  let savedRedirect: string | null = null;
  let fromFlight = false;
  try {
    savedRedirect = window.sessionStorage.getItem('fn_redirect');
    if (savedRedirect) window.sessionStorage.removeItem('fn_redirect');
    fromFlight = window.sessionStorage.getItem('fn_flight_enter') === '1';
    if (fromFlight) window.sessionStorage.removeItem('fn_flight_enter');
  } catch { /* ignore storage errors */ }

  if (fromFlight) {
    document.documentElement.classList.add('fn-flight-entering');
  }

  const rawEntry =
    savedRedirect && savedRedirect.startsWith('/') && !savedRedirect.startsWith('//')
      ? savedRedirect
      : window.location.pathname + window.location.search + window.location.hash;
  const parsedRoute = parsePathAndSection(rawEntry);

  const params = new URLSearchParams(parsedRoute.search || window.location.search);
  const cleanMode = params.get('clean') === '1';
  if (cleanMode) {
    document.documentElement.classList.add('clean-capture');
    document.body.classList.add('wallpaper-mode');
  }

  let currentTheme: ThemeMode = params.get('theme') === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = currentTheme;

  let currentLightMode: LightMode = 'cursor';
  let currentDepth = 0.18;
  let currentIntensity = 1.05;
  let currentParallax = true;

  const fallbackImgDark = document.getElementById('fallback-img-dark') as HTMLImageElement | null;
  const fallbackImgLight = document.getElementById('fallback-img-light') as HTMLImageElement | null;
  const hintStaticEl = document.getElementById('hint-static');
  const btn3dToggle = document.getElementById('btn-3d-toggle') as HTMLButtonElement | null;
  const label3dToggle = document.getElementById('label-3d-toggle');
  const panel3dLabel = document.getElementById('panel-3d-label');
  const chk3dEnabled = document.getElementById('chk-3d-enabled') as HTMLInputElement | null;
  const studio3dControls = document.getElementById('studio-3d-controls');

  let scene: FrutigerScene | null = null;
  let webglFailed = false;
  let fallbackLoaded = false;
  let flightSettled = !fromFlight;

  const ensureFallbackImagesLoaded = (): void => {
    if (fallbackLoaded) return;
    fallbackLoaded = true;
    if (fallbackImgDark && !fallbackImgDark.src) fallbackImgDark.src = wallpaperDarkUrl;
    if (fallbackImgLight && !fallbackImgLight.src) fallbackImgLight.src = wallpaperLightUrl;
  };

  if (fromFlight) {
    ensureFallbackImagesLoaded();
    fallbackEl?.classList.remove('hidden');
    fallbackEl?.classList.add('is-flight-bridge');
  }

  const settleFlightBridge = (fadeOutFallback: boolean): void => {
    if (flightSettled) return;
    flightSettled = true;
    document.documentElement.classList.remove('fn-flight-entering');
    if (!fallbackEl) return;
    if (fadeOutFallback) {
      fallbackEl.classList.add('is-fading');
      window.setTimeout(() => {
        fallbackEl.classList.add('hidden');
        fallbackEl.classList.remove('is-flight-bridge', 'is-fading');
      }, 400);
    } else {
      fallbackEl.classList.remove('is-flight-bridge', 'is-fading');
    }
  };

  const webglAvailableOnInit = Boolean(canvas && isWebGLAvailable());
  const param3d = params.get('3d');
  let stored3dOff = false;
  try {
    stored3dOff = window.localStorage.getItem('fn_3d_disabled') === '1';
  } catch { /* ignore storage errors */ }

  let is3DEnabled = webglAvailableOnInit && (param3d !== '0') && (param3d === '1' || !stored3dOff);

  const createSceneInstance = (): void => {
    if (!canvas || scene) return;
    if (!fromFlight) {
      loadingBadge?.classList.remove('hidden', 'done');
    } else {
      loadingBadge?.classList.add('hidden', 'done');
    }
    scene = new FrutigerScene(canvas, {
      onLoaded: () => {
        loadingBadge?.classList.add('done');
        window.setTimeout(() => loadingBadge?.classList.add('hidden'), 400);
        settleFlightBridge(true);
      },
      onError: () => {
        webglFailed = true;
        settleFlightBridge(false);
        set3DEnabled(false, false, 'unavailable');
      },
    });
    scene.setTheme(currentTheme, true);
    scene.setLightDepth(currentDepth);
    scene.setIntensity(currentIntensity);
    scene.setParallax(currentParallax);
    if (cleanMode) {
      scene.setMode('static');
      const lx = params.get('lx');
      const ly = params.get('ly');
      if (lx !== null && ly !== null) {
        const px = parseFloat(lx);
        const py = parseFloat(ly);
        if (!Number.isNaN(px) && !Number.isNaN(py)) {
          scene.setStaticLightXY(px, py);
        }
      }
    } else {
      scene.setMode(currentLightMode);
    }
  };

  const set3DEnabled = (
    enabled: boolean,
    persist = true,
    reason?: 'unavailable' | 'manual'
  ): void => {
    const canRunWebGL = webglAvailableOnInit && !webglFailed;
    const targetEnabled = canRunWebGL && enabled;
    const effectiveReason: 'unavailable' | 'manual' =
      !canRunWebGL ? 'unavailable' : (reason || 'manual');

    is3DEnabled = targetEnabled;

    if (!canRunWebGL) {
      if (btn3dToggle) btn3dToggle.disabled = true;
      if (chk3dEnabled) chk3dEnabled.disabled = true;
      if (panel3dLabel) panel3dLabel.textContent = 'Interactive 3D (Unavailable)';
    } else {
      if (btn3dToggle) btn3dToggle.disabled = false;
      if (chk3dEnabled) chk3dEnabled.disabled = false;
      if (panel3dLabel) panel3dLabel.textContent = 'Interactive 3D (WebGL)';
    }

    if (!targetEnabled) {
      if (scene) {
        scene.dispose();
        scene = null;
      }
      loadingBadge?.classList.add('done', 'hidden');
      ensureFallbackImagesLoaded();
      fallbackEl?.classList.remove('hidden');
      document.body.classList.add('mode-2d');
      studio3dControls?.classList.add('is-disabled');

      if (btn3dToggle) {
        btn3dToggle.setAttribute('aria-pressed', 'false');
        btn3dToggle.classList.add('is-off');
      }
      if (label3dToggle) {
        label3dToggle.textContent = effectiveReason === 'unavailable' ? '2D Mode' : '3D Off';
      }
      if (chk3dEnabled) chk3dEnabled.checked = false;
      if (hintStaticEl) {
        hintStaticEl.textContent =
          effectiveReason === 'unavailable'
            ? 'Static wallpaper mode (WebGL unavailable)'
            : 'Static 2D wallpaper (3D off)';
      }
      if (persist && canRunWebGL) {
        try { window.localStorage.setItem('fn_3d_disabled', '1'); } catch { /* ignore */ }
      }
    } else {
      document.body.classList.remove('mode-2d');
      if (flightSettled) {
        fallbackEl?.classList.add('hidden');
      }
      studio3dControls?.classList.remove('is-disabled');

      if (btn3dToggle) {
        btn3dToggle.setAttribute('aria-pressed', 'true');
        btn3dToggle.classList.remove('is-off');
      }
      if (label3dToggle) label3dToggle.textContent = '3D On';
      if (chk3dEnabled) chk3dEnabled.checked = true;
      if (persist) {
        try { window.localStorage.setItem('fn_3d_disabled', '0'); } catch { /* ignore */ }
      }
      createSceneInstance();
    }
  };

  set3DEnabled(is3DEnabled, false, webglAvailableOnInit ? 'manual' : 'unavailable');
  if (fromFlight && !is3DEnabled) {
    window.requestAnimationFrame(() => settleFlightBridge(false));
  } else if (fromFlight) {
    // Safety fallback in case WebGL takes longer than expected to signal onLoaded
    window.setTimeout(() => settleFlightBridge(is3DEnabled), 750);
  }

  // Light Studio collapsible dock
  const studioToggle = document.getElementById('studio-toggle') as HTMLButtonElement | null;
  const studioPanel = document.getElementById('studio-panel') as HTMLDivElement | null;

  studioToggle?.addEventListener('click', () => {
    if (!studioPanel) return;
    const isHidden = studioPanel.hasAttribute('hidden');
    if (isHidden) {
      studioPanel.removeAttribute('hidden');
      studioToggle.setAttribute('aria-expanded', 'true');
    } else {
      studioPanel.setAttribute('hidden', '');
      studioToggle.setAttribute('aria-expanded', 'false');
    }
  });

  btn3dToggle?.addEventListener('click', () => {
    if (!webglAvailableOnInit || webglFailed) return;
    set3DEnabled(!is3DEnabled, true, 'manual');
  });

  chk3dEnabled?.addEventListener('change', () => {
    if (!webglAvailableOnInit || webglFailed) {
      chk3dEnabled.checked = false;
      return;
    }
    set3DEnabled(chk3dEnabled.checked, true, 'manual');
  });

  // Light mode buttons
  const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-mode]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode as LightMode | undefined;
      if (!mode) return;
      currentLightMode = mode;
      modeButtons.forEach((b) => b.classList.toggle('active', b === btn));
      scene?.setMode(mode);
    });
  });

  // Sliders & parallax toggle
  const sliderDepth = document.getElementById('slider-depth') as HTMLInputElement | null;
  const valDepth = document.getElementById('val-depth');
  const sliderIntensity = document.getElementById('slider-intensity') as HTMLInputElement | null;
  const valIntensity = document.getElementById('val-intensity');
  const chkParallax = document.getElementById('chk-parallax') as HTMLInputElement | null;
  const btnReset = document.getElementById('btn-reset');

  sliderDepth?.addEventListener('input', () => {
    const val = parseFloat(sliderDepth.value);
    currentDepth = val;
    if (valDepth) valDepth.textContent = val.toFixed(2);
    scene?.setLightDepth(val);
  });

  sliderIntensity?.addEventListener('input', () => {
    const val = parseFloat(sliderIntensity.value);
    currentIntensity = val;
    if (valIntensity) valIntensity.textContent = val.toFixed(2);
    scene?.setIntensity(val);
  });

  chkParallax?.addEventListener('change', () => {
    currentParallax = chkParallax.checked;
    scene?.setParallax(currentParallax);
  });

  // Theme mode switcher (topbar button, Light Studio buttons & keyboard shortcut 'T')
  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  const themeToggleLabel = document.getElementById('theme-toggle-label');
  const themeButtons = document.querySelectorAll<HTMLButtonElement>('[data-theme-mode]');

  const applyTheme = (theme: ThemeMode): void => {
    currentTheme = theme;
    document.documentElement.dataset.theme = theme;
    if (themeToggleLabel) {
      themeToggleLabel.textContent = theme === 'light' ? 'Light' : 'Dark';
    }
    themeButtons.forEach((b) => b.classList.toggle('active', b.dataset.themeMode === theme));
    scene?.setTheme(theme);
  };
  applyTheme(currentTheme);

  btnThemeToggle?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.themeMode as ThemeMode | undefined;
      if (!theme) return;
      applyTheme(theme);
    });
  });

  btnReset?.addEventListener('click', () => {
    currentLightMode = 'cursor';
    currentDepth = 0.18;
    currentIntensity = 1.05;
    currentParallax = true;
    scene?.reset();
    modeButtons.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'cursor'));
    if (sliderDepth) sliderDepth.value = '0.18';
    if (valDepth) valDepth.textContent = '0.18';
    if (sliderIntensity) sliderIntensity.value = '1.05';
    if (valIntensity) valIntensity.textContent = '1.05';
    if (chkParallax) chkParallax.checked = true;
  });

  // Clean Wallpaper Mode toggle + keyboard shortcuts 'H' & 'T'
  const btnWallpaper = document.getElementById('btn-wallpaper-mode');
  const toggleWallpaperMode = (): void => {
    document.body.classList.toggle('wallpaper-mode');
  };

  btnWallpaper?.addEventListener('click', toggleWallpaperMode);
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'h' || e.key === 'H') {
      toggleWallpaperMode();
    } else if (e.key === 't' || e.key === 'T') {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    }
  });

  // Mouse & touch radial spotlight on below-the-fold glass cards
  const glassCards = document.querySelectorAll<HTMLElement>('.glass-card');
  const setCardGlow = (card: HTMLElement, clientX: number, clientY: number): void => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-x', `${clientX - rect.left}px`);
    card.style.setProperty('--card-y', `${clientY - rect.top}px`);
  };
  glassCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => setCardGlow(card, e.clientX, e.clientY));
    card.addEventListener('pointerdown', (e) => setCardGlow(card, e.clientX, e.clientY));
  });

  // Scroll reveal observer
  const reveals = document.querySelectorAll<HTMLElement>('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  const cleanupEdgeScrollbar = mountEdgeScrollbar();
  mountSectionUrlSync(parsedRoute.basePath, parsedRoute.section, parsedRoute.search);

  window.addEventListener('beforeunload', () => {
    cleanupEdgeScrollbar();
    scene?.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
