/**
 * rizkybayuu.gitlab.io / rizkybayuu.github.io - Support & Voluntary Tips Controller
 * Renders dark cosmic donation showcase with direct Ko-fi CTA, link copy helper,
 * impact pillars, and internal cross-links to Projects and Hire Me.
 */

(() => {
  'use strict';

  const KOFI_URL = 'https://ko-fi.com/rizkybayuu_/tip';

  const IMPACT_PILLARS = [
    {
      id: 'open-source',
      title: 'Open-Source Tooling',
      kicker: 'SOFTWARE & ENGINES',
      accent: '#ff9d66',
      accentRgb: '255, 157, 102',
      body: 'Supports ongoing development, multi-platform builds, and release archives for ZuCompleluxe and ZuPather.',
      icon: `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      `
    },
    {
      id: 'procedural-rd',
      title: '3D & Procedural R&D',
      kicker: 'VISUAL EXPERIMENTS',
      accent: '#c07bff',
      accentRgb: '192, 123, 255',
      body: 'Helps cover render resources, Blender procedural geometry/shader studies, and public visual showcases.',
      icon: `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>
      `
    },
    {
      id: 'independent',
      title: 'Ad-Free & Independent',
      kicker: 'OPEN ACCESS',
      accent: '#7fd1ff',
      accentRgb: '127, 209, 255',
      body: 'Keeps software releases, documentation, and web showcases lightweight and free from paywalls or intrusive ads.',
      icon: `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      `
    }
  ];

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderPillarCard(p) {
    return `
      <article class="support-pillar-card" style="--pillar-accent: ${p.accent}; --pillar-accent-rgb: ${p.accentRgb};">
        <div class="support-pillar-head">
          <div class="support-pillar-icon">${p.icon}</div>
          <span class="support-pillar-kicker">${escapeHtml(p.kicker)}</span>
        </div>
        <h3 class="support-pillar-title">${escapeHtml(p.title)}</h3>
        <p class="support-pillar-body">${escapeHtml(p.body)}</p>
      </article>
    `;
  }

  function copyTextFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(ta);
  }

  function bindSupportEvents(container) {
    const copyBtn = document.getElementById('btn-copy-kofi');
    if (copyBtn) {
      let resetTimer = null;
      copyBtn.addEventListener('click', async () => {
        const copyTarget = copyBtn.getAttribute('data-copy') || KOFI_URL;
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(copyTarget);
            copied = true;
          }
        } catch (_) {}
        if (!copied) copyTextFallback(copyTarget);

        const label = copyBtn.querySelector('.support-copy-label');
        if (label) label.textContent = 'Copied link! ✓';
        copyBtn.classList.add('is-copied');

        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (label) label.textContent = 'Copy Ko-fi URL';
          copyBtn.classList.remove('is-copied');
        }, 2200);
      });
    }

    container.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        const targetView = btn.getAttribute('data-goto');
        if (targetView && window.RIZKYBY_ROUTER && typeof window.RIZKYBY_ROUTER.navigateToView === 'function') {
          e.preventDefault();
          window.RIZKYBY_ROUTER.navigateToView(targetView);
        }
      });
    });
  }

  function renderSupport() {
    const container = document.getElementById('support-content');
    if (!container) return;

    const pillarsHtml = IMPACT_PILLARS.map(renderPillarCard).join('');

    container.innerHTML = `
      <div class="support-overview-content">
        <header class="support-hero-head">
          <span class="support-hero-kicker">// SUPPORT &amp; TIPS</span>
          <h2 class="support-hero-title">SUPPORT INDEPENDENT WORK</h2>
          <p class="support-hero-sub">Voluntary tips directly help sustain open-source C/C++ tools, engine research, and independent 3D visual experiments.</p>
        </header>

        <article class="support-kofi-card">
          <div class="support-kofi-top">
            <div class="support-kofi-identity">
              <div class="support-kofi-badge" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                  <path d="M9.5 11.2c.6-.7 1.6-.6 2.1.1l.4.5.4-.5c.5-.7 1.5-.8 2.1-.1.7.7.6 1.8-.1 2.5L12 16.2l-2.4-2.5c-.7-.7-.8-1.8-.1-2.5z" fill="currentColor" stroke="none"></path>
                </svg>
              </div>
              <div class="support-kofi-titles">
                <span class="support-kofi-kicker">KO-FI · DIRECT TIP JAR</span>
                <h3 class="support-kofi-title">Buy Me a Coffee on Ko-fi</h3>
              </div>
            </div>
            <span class="support-handle-pill">${escapeHtml('ko-fi.com/rizkybayuu_/tip')}</span>
          </div>

          <p class="support-kofi-blurb">Every tip is 100% voluntary and goes straight toward active software maintenance, multi-platform builds, and creative experiments. One-time contributions work without creating an account.</p>

          <div class="support-kofi-meta" aria-label="Donation notes">
            <span class="support-meta-tag">100% Voluntary</span>
            <span class="support-meta-tag">One-Time Tip</span>
            <span class="support-meta-tag">No Account Required</span>
          </div>

          <div class="support-kofi-actions">
            <a href="${escapeHtml(KOFI_URL)}" target="_blank" rel="noopener noreferrer" class="support-cta-btn">
              <span class="kofi-cosmic-stars" aria-hidden="true">
                <span class="kofi-spark s1"></span>
                <span class="kofi-spark s2"></span>
                <span class="kofi-spark s3"></span>
                <span class="kofi-spark s4"></span>
                <span class="kofi-spark s5"></span>
              </span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                <path d="M9.5 11.2c.6-.7 1.6-.6 2.1.1l.4.5.4-.5c.5-.7 1.5-.8 2.1-.1.7.7.6 1.8-.1 2.5L12 16.2l-2.4-2.5c-.7-.7-.8-1.8-.1-2.5z" fill="currentColor" stroke="none"></path>
              </svg>
              <span>Tip on Ko-fi</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button type="button" id="btn-copy-kofi" class="support-copy-btn" data-copy="${escapeHtml(KOFI_URL)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span class="support-copy-label">Copy Ko-fi URL</span>
            </button>
          </div>
        </article>

        <section class="support-pillars-grid" aria-label="What voluntary support sustains">
          ${pillarsHtml}
        </section>

        <div class="support-alt-strip">
          <span>Prefer non-monetary support? Star repositories in</span>
          <a href="/projects" class="support-alt-link" data-goto="projects">Projects</a>
          <span>or book custom work via</span>
          <a href="/hire" class="support-alt-link" data-goto="hire">Hire Me</a>.
        </div>
      </div>
    `;

    bindSupportEvents(container);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderSupport);
  } else {
    renderSupport();
  }

  window.renderSupport = renderSupport;
})();
