import { FrutigerScene, type LightMode, type PaletteMode, type ThemeMode } from './scene/FrutigerScene';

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

  const params = new URLSearchParams(window.location.search);
  const cleanMode = params.get('clean') === '1';
  if (cleanMode) {
    document.documentElement.classList.add('clean-capture');
    document.body.classList.add('wallpaper-mode');
  }

  let currentTheme: ThemeMode = params.get('theme') === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = currentTheme;

  let scene: FrutigerScene | null = null;

  if (!canvas || !isWebGLAvailable()) {
    loadingBadge?.classList.add('done');
    fallbackEl?.classList.remove('hidden');
  } else {
    scene = new FrutigerScene(canvas, {
      onLoaded: () => {
        loadingBadge?.classList.add('done');
        window.setTimeout(() => loadingBadge?.classList.add('hidden'), 400);
      },
      onError: () => {
        loadingBadge?.classList.add('done');
        fallbackEl?.classList.remove('hidden');
      },
    });
    scene.setTheme(currentTheme, true);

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
    }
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

  // Light mode buttons
  const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-mode]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode as LightMode | undefined;
      if (!mode) return;
      modeButtons.forEach((b) => b.classList.toggle('active', b === btn));
      scene?.setMode(mode);
    });
  });

  // Palette mode buttons
  const paletteButtons = document.querySelectorAll<HTMLButtonElement>('[data-palette]');
  paletteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const palette = btn.dataset.palette as PaletteMode | undefined;
      if (!palette) return;
      paletteButtons.forEach((b) => b.classList.toggle('active', b === btn));
      scene?.setPalette(palette);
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
    if (valDepth) valDepth.textContent = val.toFixed(2);
    scene?.setLightDepth(val);
  });

  sliderIntensity?.addEventListener('input', () => {
    const val = parseFloat(sliderIntensity.value);
    if (valIntensity) valIntensity.textContent = val.toFixed(2);
    scene?.setIntensity(val);
  });

  chkParallax?.addEventListener('change', () => {
    scene?.setParallax(chkParallax.checked);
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
    scene?.reset();
    modeButtons.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'cursor'));
    paletteButtons.forEach((b) => b.classList.toggle('active', b.dataset.palette === 'frutiger'));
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

  window.addEventListener('beforeunload', () => {
    scene?.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
