/**
 * rizkybayuu.gitlab.io / rizkybayuu.github.io - Projects Showcase
 * Borderless Atmospheric Showcase (alternating pure-artwork rows floating directly
 * over the starfield with a reactive ambient backdrop, pure 2D CSS, /projects/<slug>
 * detail routing, and 3-segment ZuCompleluxe showcase with release traceback).
 */

(() => {
  'use strict';

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  const PROJECTS_DATA = [
    {
      slug: 'FrutigerNext',
      name: 'Frutiger NEXT',
      role: 'WINDOWS 11 GUI FRAMEWORK',
      shortDesc: 'Non-destructive Windows 11 to Windows XP / Frutiger Aero GUI restoration',
      blurb: 'Clean-room, non-destructive Windows 11 to Windows XP / Frutiger Aero GUI restoration framework powered by Hybrid Rust + C11/C++17 sidecars and Bring-Your-Own-ISO extraction, paired with an interactive zero-GLB WebGL2 showcase.',
      standaloneUrl: '/projects/FrutigerNext/',
      thumb: '/assets/projects/frutigernext/poster.jpg',
      accent: '#8b6cff',
      accentRgb: '139, 108, 255',
      badges: [
        { label: 'Windows 11', kind: 'scope' },
        { label: 'GUI Framework', kind: 'role' },
        { label: 'Rust · C/C++', kind: 'tech' },
        { label: 'WebGL2 Showcase', kind: 'tech' },
        { label: 'Open Source', kind: 'license' }
      ],
      platforms: 'Windows 11 · WebGL2 Showcase',
      repos: [
        { label: 'GitLab', url: 'https://gitlab.com/rizkybayuu/FrutigerNext' },
        { label: 'GitHub', url: 'https://github.com/rizkybayuu/FrutigerNext' }
      ]
    },
    {
      slug: 'ZuCompleluxe',
      name: 'ZuCompleluxe',
      role: 'ENGINE EXPANSION',
      shortDesc: 'Engine expansion patcher for Zuma Deluxe',
      blurb: 'Engine expansion patcher and cross-platform native runtime for Zuma Deluxe, extending curve tracks, ball colors, custom resolutions, blend modes, and modding capabilities.',
      thumb: '/assets/projects/zucompleluxe/loading_poster.jpg',
      media: {
        loadingPoster: '/assets/projects/zucompleluxe/loading_poster.jpg',
        mmscreenPoster: '/assets/projects/zucompleluxe/mmscreen_poster.jpg',
        transitionMp4: '/assets/projects/zucompleluxe/transition.mp4',
        transitionWebm: '/assets/projects/zucompleluxe/transition.webm',
        loopMp4: '/assets/projects/zucompleluxe/mmscreen_loop.mp4',
        loopWebm: '/assets/projects/zucompleluxe/mmscreen_loop.webm'
      },
      accent: '#ff9d66',
      accentRgb: '255, 157, 102',
      badges: [
        { label: 'Zuma Deluxe', kind: 'game' },
        { label: 'Engine Expansion', kind: 'role' },
        { label: 'Cross-Platform', kind: 'scope' },
        { label: 'Open Source', kind: 'license' }
      ],
      platforms: 'Windows · Linux · Android',
      repos: [
        { label: 'GitLab (Lite)', url: 'https://gitlab.com/rizkybayuu/ZuCompleluxe-lite' },
        { label: 'GitHub (Lite)', url: 'https://github.com/rizkybayuu/ZuCompleluxe-lite' }
      ]
    },
    {
      slug: 'ZuPather',
      name: 'ZuPather',
      role: 'LEVEL EDITOR',
      shortDesc: 'Zuma level editor, path maker & layout suite',
      blurb: "Standalone level editor, vector path maker, and layout suite for Zuma Deluxe and Zuma's Revenge, prioritized for Zuma Deluxe patched with ZuCompleluxe.",
      thumb: '/assets/projects/zupather/splash.jpg',
      media: {
        heroPoster: '/assets/projects/zupather/hero_poster.jpg',
        loopMp4: '/assets/projects/zupather/hero_loop.mp4',
        loopWebm: '/assets/projects/zupather/hero_loop.webm'
      },
      accent: '#c07bff',
      accentRgb: '192, 123, 255',
      badges: [
        { label: 'Zuma', kind: 'game' },
        { label: 'Level Editor', kind: 'role' },
        { label: 'Modding Tool', kind: 'tech' },
        { label: 'Desktop App', kind: 'scope' },
        { label: 'Open Source', kind: 'license' }
      ],
      platforms: 'Windows · Linux',
      repos: [
        { label: 'GitLab', url: 'https://gitlab.com/rizkybayuu/ZuPather' },
        { label: 'GitHub', url: 'https://github.com/rizkybayuu/ZuPather' }
      ]
    }
  ];

  function parseTagParts(tag) {
    return String(tag || '')
      .replace(/^v/i, '')
      .split('.')
      .map(part => {
        const n = parseInt(part, 10);
        return Number.isFinite(n) ? n : 0;
      });
  }

  function compareReleaseTags(a, b) {
    const pa = parseTagParts(a);
    const pb = parseTagParts(b);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const va = pa[i] || 0;
      const vb = pb[i] || 0;
      if (va !== vb) return va - vb;
    }
    return String(a).localeCompare(String(b));
  }

  function classifyReleaseAsset(name, url) {
    const urlBase = url ? String(url).split('?')[0].split('/').pop() : '';
    const raw = (urlBase || String(name || '')).trim();
    const labelText = String(name || '');
    if (!raw || /\.(asc|sig|json)$/i.test(raw) || /^(SHA256SUMS|KEYS)/i.test(raw) || /GPG\s+(Public Key|Signature)/i.test(labelText)) {
      return null;
    }
    if (/(windows|win32).*\.zip$/i.test(raw)) {
      return { os: 'windows', label: '.zip' };
    }
    if (/\.AppImage$/i.test(raw)) {
      return { os: 'linux', label: '.AppImage' };
    }
    if (/linux.*\.tar\.gz$/i.test(raw)) {
      return { os: 'linux', label: '.tar.gz' };
    }
    if (/android.*\.apk$/i.test(raw)) {
      return { os: 'android', label: '.apk' };
    }
    if (/android.*\.zip$/i.test(raw)) {
      return { os: 'android', label: '.zip' };
    }
    if (/(mac(os)?|darwin).*\.(zip|dmg|tar\.gz)$/i.test(raw)) {
      return { os: 'macos', label: raw.endsWith('.dmg') ? '.dmg' : '.zip' };
    }
    if (/\.ipa$/i.test(raw) || /\b(ios|iphoneos)\b.*\.(ipa|zip)$/i.test(raw)) {
      return { os: 'ios', label: /\.ipa$/i.test(raw) ? '.ipa' : '.zip' };
    }
    return null;
  }

  const OS_KEYS = ['windows', 'linux', 'android', 'macos', 'ios'];

  function createEmptyAssets() {
    return {
      windows: { gitlab: null, github: null, discord: null },
      linux: { gitlab: null, github: null, discord: null },
      android: { gitlab: null, github: null, discord: null },
      macos: { gitlab: null, github: null, discord: null },
      ios: { gitlab: null, github: null, discord: null }
    };
  }

  function makeGitLabReleaseEntry(repoName, prefix, tag, date, multiOs) {
    const encodedProject = encodeURIComponent(`rizkybayuu/${repoName}`);
    const base = `https://gitlab.com/api/v4/projects/${encodedProject}/packages/generic/${repoName}/${tag}`;
    const assets = createEmptyAssets();
    if (multiOs) {
      assets.windows.gitlab = { label: '.zip', url: `${base}/${prefix}-${tag}-windows-x86-32bit.zip` };
      assets.linux.gitlab = { label: '.tar.gz', url: `${base}/${prefix}-${tag}-linux-x86_64-64bit.tar.gz` };
      assets.android.gitlab = { label: '.zip', url: `${base}/${prefix}-${tag}-android-arm64-v8a_x86_64-64bit.zip` };
    } else {
      assets.windows.gitlab = { label: '.zip', url: `${base}/${prefix}-${tag}-windows.zip` };
    }
    return {
      tag,
      date,
      releaseUrls: {
        gitlab: `https://gitlab.com/rizkybayuu/${repoName}/-/releases/${tag}`,
        github: null
      },
      assets
    };
  }

  function makeGitHubReleaseEntry(repoName, prefix, tag, date, hasWindowsZip) {
    const assets = createEmptyAssets();
    if (hasWindowsZip) {
      assets.windows.github = {
        label: '.zip',
        url: `https://github.com/rizkybayuu/${repoName}/releases/download/${tag}/${prefix}-${tag}-windows.zip`
      };
    }
    return {
      tag,
      date,
      releaseUrls: {
        gitlab: null,
        github: `https://github.com/rizkybayuu/${repoName}/releases/tag/${tag}`
      },
      assets
    };
  }

  function makeDualMultiOsReleaseEntry(repoName, prefix, tag, date) {
    const encodedProject = encodeURIComponent(`rizkybayuu/${repoName}`);
    const glBase = `https://gitlab.com/api/v4/projects/${encodedProject}/packages/generic/${repoName}/${tag}`;
    const ghBase = `https://github.com/rizkybayuu/${repoName}/releases/download/${tag}`;
    const assets = createEmptyAssets();

    assets.windows.gitlab = { label: '.zip', url: `${glBase}/${prefix}-${tag}-windows-x86-32bit.zip` };
    assets.windows.github = { label: '.zip', url: `${ghBase}/${prefix}-${tag}-windows-x86-32bit.zip` };
    assets.linux.gitlab = { label: '.tar.gz', url: `${glBase}/${prefix}-${tag}-linux-x86_64-64bit.tar.gz` };
    assets.linux.github = { label: '.tar.gz', url: `${ghBase}/${prefix}-${tag}-linux-x86_64-64bit.tar.gz` };
    assets.android.gitlab = { label: '.zip', url: `${glBase}/${prefix}-${tag}-android-arm64-v8a_x86_64-64bit.zip` };
    assets.android.github = { label: '.zip', url: `${ghBase}/${prefix}-${tag}-android-arm64-v8a_x86_64-64bit.zip` };

    return {
      tag,
      date,
      releaseUrls: {
        gitlab: `https://gitlab.com/rizkybayuu/${repoName}/-/releases/${tag}`,
        github: `https://github.com/rizkybayuu/${repoName}/releases/tag/${tag}`
      },
      assets
    };
  }

  function buildEditionCatalog(repoName, prefix, isFull) {
    const dualMulti = [
      ['v0.8.1', '2026-12-06']
    ];

    const glMulti = [
      ['v0.8.0.4', '2026-11-29'],
      ['v0.8.0.3', '2026-11-28'],
      ['v0.8.0.2', '2026-11-28'],
      ['v0.8.0.1', '2026-11-28'],
      ['v0.8', '2026-11-27']
    ];
    const glWinOnly = [
      ['v0.7.4', '2026-11-24'],
      ['v0.7.3', '2026-11-20']
    ];
    const discordAssets = createEmptyAssets();
    if (!isFull) {
      discordAssets.windows.discord = {
        label: '.zip',
        url: 'https://cdn.discordapp.com/attachments/1364050219968233595/1572328968625856692/ZuCompleluxe-lite-v0.7.2-windows.zip?ex=6b150b36&is=6b13b9b6&hm=c04b5772e7e4c56ff4bc3b9cc232b31ef61e8ee95254cf5255a28c198214b1a1&'
      };
    }
    const discordRelease = {
      tag: 'v0.7.2',
      date: '2026-11-18',
      discordOnly: !isFull,
      releaseUrls: { gitlab: null, github: null },
      assets: discordAssets
    };

    const ghWinOnly = [
      ['v0.7.1', '2026-11-14'],
      ['v0.7', '2026-11-13'],
      ['v0.6.2', '2026-11-08'],
      ['v0.6.1.2', '2026-11-06'],
      ['v0.6.1.1', '2026-11-06'],
      ['v0.6.1', '2026-11-06'],
      ['v0.6.0.7', '2026-11-05'],
      ['v0.6.0.6', '2026-11-05'],
      ['v0.6.0.5', '2026-11-05'],
      ['v0.6.0.4', '2026-11-04'],
      ['v0.6.0.3', '2026-11-04'],
      ['v0.6.0.2', '2026-11-04'],
      ['v0.6.0.1', '2026-11-03'],
      ['v0.6', '2026-11-03'],
      ['v0.5.1.4', '2026-10-24'],
      ['v0.5.1.3', '2026-10-24'],
      ['v0.5.1.2', '2026-10-23'],
      ['v0.5.1.1', '2026-10-23']
    ];
    const ghNoAssets = [
      ['v0.5.1', '2026-10-22'],
      ['v0.5.0', '2026-10-22'],
      ['v0.4.2', '2026-10-19'],
      ['v0.4.1.1', '2026-10-18'],
      ['v0.4.1', '2026-10-18'],
      ['v0.4.0.1', '2026-10-18'],
      ['v0.4', '2026-10-18']
    ];
    const earlyEntries = [
      ['v0.3.0.3', '2026-10-16'],
      ['v0.3.0.2', '2026-10-16'],
      ['v0.3.0.1', '2026-10-15'],
      ['v0.3.0', '2026-10-15'],
      ['v0.2.0', '2026-10-14'],
      ['v0.1.1', '2026-10-14'],
      ['v0.1', '2026-10-13']
    ].map(([t, d]) => (
      isFull
        ? makeGitHubReleaseEntry(repoName, prefix, t, d, false)
        : { tag: t, date: d, releaseUrls: { gitlab: null, github: null }, assets: createEmptyAssets() }
    ));

    return [
      ...dualMulti.map(([t, d]) => makeDualMultiOsReleaseEntry(repoName, prefix, t, d)),
      ...glMulti.map(([t, d]) => makeGitLabReleaseEntry(repoName, prefix, t, d, true)),
      ...glWinOnly.map(([t, d]) => makeGitLabReleaseEntry(repoName, prefix, t, d, false)),
      discordRelease,
      ...ghWinOnly.map(([t, d]) => makeGitHubReleaseEntry(repoName, prefix, t, d, true)),
      ...ghNoAssets.map(([t, d]) => makeGitHubReleaseEntry(repoName, prefix, t, d, false)),
      ...earlyEntries
    ].sort((a, b) => compareReleaseTags(b.tag, a.tag));
  }

  function buildZuPatherCatalog() {
    const dualGlGhStd = [
      ['v0.6.1.2', '2026-12-10'],
      ['v0.6.1.1', '2026-12-06']
    ];
    const dualGlGhLegacy = [
      ['v0.6.1', '2026-12-05'],
      ['v0.6', '2026-12-05']
    ];
    const glWinMac = [
      ['v0.5.3', '2026-11-24'],
      ['v0.5.2', '2026-11-20']
    ];
    const ghWinMac = [
      ['v0.4.1.1', '2026-11-08'],
      ['v0.4.1', '2026-11-08'],
      ['v0.4', '2026-11-07'],
      ['v0.3.0.2', '2026-11-03'],
      ['v0.3.0.1', '2026-11-03'],
      ['v0.3.0', '2026-11-03'],
      ['v0.2.0', '2026-10-27']
    ];
    const ghWin = [
      ['v0.1.6', '2026-10-26'],
      ['v0.1.5', '2026-10-23'],
      ['v0.1.4.1', '2026-10-20'],
      ['v0.1.4', '2026-10-19'],
      ['v0.1.3', '2026-10-17'],
      ['v0.1.2', '2026-10-17'],
      ['v0.1.1.1', '2026-10-16'],
      ['v0.1.1', '2026-10-16']
    ];
    const ghWin32 = [
      ['v0.1.0.1', '2026-10-16'],
      ['v0.1.0', '2026-10-16']
    ];

    const list = [];

    dualGlGhStd.forEach(([tag, date]) => {
      const encodedProject = encodeURIComponent('rizkybayuu/ZuPather');
      const glBase = `https://gitlab.com/api/v4/projects/${encodedProject}/packages/generic/ZuPather/${tag}`;
      const ghBase = `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}`;
      const assets = createEmptyAssets();
      assets.windows.gitlab = { label: '.zip', url: `${glBase}/ZuPather-${tag}-windows-x86-32bit.zip` };
      assets.windows.github = { label: '.zip', url: `${ghBase}/ZuPather-${tag}-windows-x86-32bit.zip` };
      assets.linux.gitlab = { label: '.tar.gz', url: `${glBase}/ZuPather-${tag}-linux-x86_64-64bit.tar.gz` };
      assets.linux.github = { label: '.tar.gz', url: `${ghBase}/ZuPather-${tag}-linux-x86_64-64bit.tar.gz` };
      list.push({
        tag,
        date,
        releaseUrls: {
          gitlab: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}`,
          github: `https://github.com/rizkybayuu/ZuPather/releases/tag/${tag}`
        },
        assets
      });
    });

    dualGlGhLegacy.forEach(([tag, date]) => {
      const assets = createEmptyAssets();
      assets.windows.gitlab = { label: '.zip', url: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}/downloads/ZuPather-${tag}-windows.zip` };
      assets.windows.github = { label: '.zip', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-windows.zip` };
      assets.linux.gitlab = { label: '.tar.gz', url: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}/downloads/ZuPather-${tag}-linux.tar.gz` };
      assets.linux.github = { label: '.tar.gz', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-linux.tar.gz` };
      list.push({
        tag,
        date,
        releaseUrls: {
          gitlab: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}`,
          github: `https://github.com/rizkybayuu/ZuPather/releases/tag/${tag}`
        },
        assets
      });
    });

    glWinMac.forEach(([tag, date]) => {
      const assets = createEmptyAssets();
      assets.windows.gitlab = { label: '.zip', url: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}/downloads/ZuPather-${tag}-windows.zip` };
      assets.macos.gitlab = { label: '.zip', url: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}/downloads/ZuPather-${tag}-macos.zip` };
      list.push({
        tag,
        date,
        releaseUrls: {
          gitlab: `https://gitlab.com/rizkybayuu/ZuPather/-/releases/${tag}`,
          github: null
        },
        assets
      });
    });

    list.push({
      tag: 'v0.5.1',
      date: '2026-11-15',
      releaseUrls: { gitlab: null, github: null },
      assets: createEmptyAssets()
    });

    const v05Assets = createEmptyAssets();
    v05Assets.windows.discord = {
      label: '.zip',
      url: 'https://cdn.discordapp.com/attachments/1364050219968233595/1570985475605397554/ZuPather-v0.5-windows.zip?ex=6b156dfc&is=6b141c7c&hm=e7f729701992dbaa4a65a82b72353c3c4606d171530af1e8ea7c6cbadaf10a42&'
    };
    v05Assets.macos.discord = {
      label: '.zip',
      url: 'https://cdn.discordapp.com/attachments/1364050219968233595/1570985475253215384/ZuPather-v0.5-macos.zip?ex=6b156dfc&is=6b141c7c&hm=5847a2f8af9e00e69ff8c65393e28206704c35304989438b73690ef33e67966e&'
    };
    list.push({
      tag: 'v0.5',
      date: '2026-11-13',
      discordOnly: true,
      releaseUrls: {
        gitlab: null,
        github: 'https://github.com/rizkybayuu/ZuPather/releases/tag/v0.5'
      },
      assets: v05Assets
    });

    ghWinMac.forEach(([tag, date]) => {
      const assets = createEmptyAssets();
      assets.windows.github = { label: '.zip', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-windows.zip` };
      assets.macos.github = { label: '.zip', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-macos.zip` };
      list.push({
        tag,
        date,
        releaseUrls: { gitlab: null, github: `https://github.com/rizkybayuu/ZuPather/releases/tag/${tag}` },
        assets
      });
    });

    ghWin.forEach(([tag, date]) => {
      const assets = createEmptyAssets();
      assets.windows.github = { label: '.zip', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-windows.zip` };
      list.push({
        tag,
        date,
        releaseUrls: { gitlab: null, github: `https://github.com/rizkybayuu/ZuPather/releases/tag/${tag}` },
        assets
      });
    });

    ghWin32.forEach(([tag, date]) => {
      const assets = createEmptyAssets();
      assets.windows.github = { label: '.zip', url: `https://github.com/rizkybayuu/ZuPather/releases/download/${tag}/ZuPather-${tag}-win32.zip` };
      list.push({
        tag,
        date,
        releaseUrls: { gitlab: null, github: `https://github.com/rizkybayuu/ZuPather/releases/tag/${tag}` },
        assets
      });
    });

    return list.sort((a, b) => compareReleaseTags(b.tag, a.tag));
  }

  const ZC_LITE_FALLBACK_RELEASES = buildEditionCatalog('ZuCompleluxe-lite', 'ZuCompleluxe-lite', false);
  const ZC_FULL_RELEASES = buildEditionCatalog('ZuCompleluxe', 'ZuCompleluxe', true);
  const ZP_FALLBACK_RELEASES = buildZuPatherCatalog();
  let liteReleasesCache = ZC_LITE_FALLBACK_RELEASES;
  let zpReleasesCache = ZP_FALLBACK_RELEASES;
  let liteFetchPromise = null;
  let zpFetchPromise = null;

  function cloneAssetsMap(src) {
    const out = createEmptyAssets();
    if (!src) return out;
    OS_KEYS.forEach(osKey => {
      if (src[osKey]) {
        out[osKey].gitlab = src[osKey].gitlab || null;
        out[osKey].github = src[osKey].github || null;
        out[osKey].discord = src[osKey].discord || null;
      }
    });
    return out;
  }

  function mergeLiveReleases(baseList, liveEntries) {
    const byTag = new Map();
    baseList.forEach(item => {
      byTag.set(item.tag, {
        tag: item.tag,
        date: item.date,
        discordOnly: Boolean(item.discordOnly),
        releaseUrls: {
          gitlab: (item.releaseUrls && item.releaseUrls.gitlab) || null,
          github: (item.releaseUrls && item.releaseUrls.github) || null
        },
        assets: cloneAssetsMap(item.assets)
      });
    });

    liveEntries.forEach(live => {
      const prev = byTag.get(live.tag);
      if (!prev) {
        byTag.set(live.tag, {
          tag: live.tag,
          date: live.date,
          discordOnly: false,
          releaseUrls: {
            gitlab: (live.releaseUrls && live.releaseUrls.gitlab) || null,
            github: (live.releaseUrls && live.releaseUrls.github) || null
          },
          assets: cloneAssetsMap(live.assets)
        });
        return;
      }
      const mergedReleaseUrls = {
        gitlab: (live.releaseUrls && live.releaseUrls.gitlab) || prev.releaseUrls.gitlab,
        github: (live.releaseUrls && live.releaseUrls.github) || prev.releaseUrls.github
      };
      if (prev.discordOnly) {
        byTag.set(live.tag, {
          tag: live.tag,
          date: live.date || prev.date,
          discordOnly: true,
          releaseUrls: mergedReleaseUrls,
          assets: prev.assets
        });
        return;
      }
      const mergedAssets = createEmptyAssets();
      OS_KEYS.forEach(osKey => {
        const liveSlot = live.assets && live.assets[osKey] ? live.assets[osKey] : {};
        const prevSlot = prev.assets[osKey];
        mergedAssets[osKey] = {
          gitlab: liveSlot.gitlab || prevSlot.gitlab,
          github: liveSlot.github || prevSlot.github,
          discord: liveSlot.discord || prevSlot.discord
        };
      });
      byTag.set(live.tag, {
        tag: live.tag,
        date: live.date || prev.date,
        discordOnly: false,
        releaseUrls: mergedReleaseUrls,
        assets: mergedAssets
      });
    });

    return Array.from(byTag.values()).sort((a, b) => compareReleaseTags(b.tag, a.tag));
  }

  function fetchRepoReleaseHistory(glProjectPath, ghRepoPath, fallbackList) {
    const glUrl = `https://gitlab.com/api/v4/projects/${encodeURIComponent(glProjectPath)}/releases?per_page=100`;
    const ghUrl = `https://api.github.com/repos/${ghRepoPath}/releases?per_page=100`;

    const glReq = fetch(glUrl, { headers: { Accept: 'application/json' } })
      .then(r => (r.ok ? r.json() : []))
      .then(items => (Array.isArray(items) ? items : []).map(rel => {
        const assets = createEmptyAssets();
        const links = (rel.assets && Array.isArray(rel.assets.links)) ? rel.assets.links : [];
        links.forEach(link => {
          const url = link.direct_asset_url || link.url;
          const info = classifyReleaseAsset(link.name, url);
          if (!info || !url) return;
          if (!assets[info.os].gitlab || info.label === '.tar.gz') {
            assets[info.os].gitlab = { label: info.label, url };
          }
        });
        const glReleasePage = (rel._links && rel._links.self) || `https://gitlab.com/${glProjectPath}/-/releases/${rel.tag_name}`;
        return {
          tag: rel.tag_name,
          date: (rel.released_at || rel.created_at || '').slice(0, 10),
          releaseUrls: { gitlab: glReleasePage, github: null },
          assets
        };
      }))
      .catch(() => []);

    const ghReq = fetch(ghUrl, { headers: { Accept: 'application/vnd.github+json' } })
      .then(r => (r.ok ? r.json() : []))
      .then(items => (Array.isArray(items) ? items : []).map(rel => {
        const assets = createEmptyAssets();
        const list = Array.isArray(rel.assets) ? rel.assets : [];
        list.forEach(asset => {
          const info = classifyReleaseAsset(asset.name, asset.browser_download_url);
          if (!info || !asset.browser_download_url) return;
          if (!assets[info.os].github || info.label === '.tar.gz') {
            assets[info.os].github = { label: info.label, url: asset.browser_download_url };
          }
        });
        const ghReleasePage = rel.html_url || `https://github.com/${ghRepoPath}/releases/tag/${rel.tag_name}`;
        return {
          tag: rel.tag_name,
          date: (rel.published_at || rel.created_at || '').slice(0, 10),
          releaseUrls: { gitlab: null, github: ghReleasePage },
          assets
        };
      }))
      .catch(() => []);

    return Promise.all([glReq, ghReq])
      .then(([glItems, ghItems]) => {
        const combined = [...ghItems, ...glItems].filter(item => item && item.tag);
        return combined.length ? mergeLiveReleases(fallbackList, combined) : fallbackList;
      })
      .catch(() => fallbackList);
  }

  function fetchLiteReleaseHistory() {
    if (liteFetchPromise) return liteFetchPromise;
    liteFetchPromise = fetchRepoReleaseHistory('rizkybayuu/ZuCompleluxe-lite', 'rizkybayuu/ZuCompleluxe-lite', ZC_LITE_FALLBACK_RELEASES)
      .then(list => {
        liteReleasesCache = list;
        return list;
      });
    return liteFetchPromise;
  }

  function fetchZuPatherReleaseHistory() {
    if (zpFetchPromise) return zpFetchPromise;
    zpFetchPromise = fetchRepoReleaseHistory('rizkybayuu/ZuPather', 'rizkybayuu/ZuPather', ZP_FALLBACK_RELEASES)
      .then(list => {
        zpReleasesCache = list;
        return list;
      });
    return zpFetchPromise;
  }

  const SLUG_MAP = PROJECTS_DATA.reduce((acc, p) => {
    acc[p.slug.toLowerCase()] = p.slug;
    return acc;
  }, {});

  function resolveSlug(input) {
    if (!input) return null;
    const key = String(input).trim().toLowerCase();
    return SLUG_MAP[key] || null;
  }

  function renderPill(badge, index) {
    return `
      <span class="deck-pill" data-kind="${escapeHtml(badge.kind)}" style="--i: ${index};">
        <span class="deck-pill-dot" aria-hidden="true"></span>
        <span>${escapeHtml(badge.label)}</span>
      </span>
    `;
  }

  let projectsDetailOpen = false;
  let activeProjectSlug = null;

  function renderDefaultProjectDetail(project) {
    const classSlug = project.slug.toLowerCase();
    const badgesHtml = project.badges
      .map((b, i) => renderPill(b, i))
      .join('');
    const reposHtml = project.repos
      .map(r => `
        <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="pd-repo-btn">
          <span>${escapeHtml(r.label)}</span>
          <span aria-hidden="true">↗</span>
        </a>
      `)
      .join('');

    return `
      <div class="pd-content-wrapper pd-project-${escapeHtml(classSlug)}" style="--project-accent: ${project.accent}; --project-accent-rgb: ${project.accentRgb};">
        <div class="pd-hero-media">
          <img src="${escapeHtml(project.thumb)}" alt="${escapeHtml(project.name)} preview" loading="eager" decoding="async" class="pd-hero-img" />
          <div class="pd-hero-overlay"></div>
        </div>

        <header class="pd-head">
          <div class="pd-kicker">${escapeHtml(project.role)}</div>
          <h2 class="pd-title">${escapeHtml(project.name)}</h2>
          <p class="pd-subtitle">${escapeHtml(project.shortDesc)}</p>
          <p class="pd-blurb">${escapeHtml(project.blurb)}</p>
          <div class="pd-tags">${badgesHtml}</div>
        </header>

        <div class="pd-meta-grid">
          <div class="pd-meta-cell">
            <span class="pd-meta-label">Platforms</span>
            <span class="pd-meta-val">${escapeHtml(project.platforms)}</span>
          </div>
          <div class="pd-meta-cell">
            <span class="pd-meta-label">Route</span>
            <span class="pd-meta-val pd-mono">/projects/${escapeHtml(project.slug)}</span>
          </div>
        </div>

        <div class="pd-actions-row">
          ${reposHtml}
        </div>

        <div class="pd-stage-card">
          <div class="pd-stage-kicker">// PROJECT PAGE</div>
          <p class="pd-stage-note">Dedicated UI layout for <strong>${escapeHtml(project.name)}</strong> is routed at <code>/projects/${escapeHtml(project.slug)}</code>.</p>
        </div>
      </div>
    `;
  }

  let zcState = {
    edition: 'lite',
    handoffTimer: null,
    flightTimers: [],
    flightEl: null,
    scrollbarCleanup: null,
    sectionSyncCleanup: null,
    scrollToSection: null
  };

  function cleanupZuCompleluxeState() {
    if (window.RIZKYBY_SHOWCASE && typeof window.RIZKYBY_SHOWCASE.unmountTheaters === 'function') {
      window.RIZKYBY_SHOWCASE.unmountTheaters();
    }
    if (typeof zcState.sectionSyncCleanup === 'function') {
      zcState.sectionSyncCleanup();
      zcState.sectionSyncCleanup = null;
    }
    zcState.scrollToSection = null;
    if (typeof zcState.scrollbarCleanup === 'function') {
      zcState.scrollbarCleanup();
      zcState.scrollbarCleanup = null;
    }
    if (zcState.handoffTimer) {
      window.clearTimeout(zcState.handoffTimer);
      zcState.handoffTimer = null;
    }
    zcState.flightTimers.forEach(t => window.clearTimeout(t));
    zcState.flightTimers = [];
    if (zcState.flightEl && zcState.flightEl.parentNode) {
      zcState.flightEl.parentNode.removeChild(zcState.flightEl);
    }
    zcState.flightEl = null;

    const transVid = document.getElementById('zc-vid-transition');
    const loopVid = document.getElementById('zc-vid-loop');
    [transVid, loopVid].forEach(v => {
      if (v) {
        try { v.pause(); } catch (_) {}
      }
    });
  }

  const ZC_OS_COLUMNS = ['windows', 'linux', 'android', 'macos', 'ios'];
  const ZP_OS_COLUMNS = ['windows', 'linux', 'macos'];
  const OS_COLUMN_LABELS = {
    windows: 'Windows',
    linux: 'Linux',
    android: 'Android',
    macos: 'macOS',
    ios: 'iOS'
  };

  function getLockSvg() {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`;
  }

  function getGitLabSvg() {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.65 14.39 12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z"/></svg>`;
  }

  function getGitHubSvg() {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
  }

  function getDiscordSvg() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37A19.8 19.8 0 0 0 15.42 2.84a.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.26a18.27 18.27 0 0 0-5.46 0 12.64 12.64 0 0 0-.62-1.26.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.68 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.11 13.11 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>`;
  }

  const HOST_META = {
    gitlab: { name: 'GitLab', cls: 'is-gitlab', icon: getGitLabSvg },
    github: { name: 'GitHub', cls: 'is-github', icon: getGitHubSvg },
    discord: { name: 'Discord', cls: 'is-discord', icon: getDiscordSvg }
  };

  function renderHostButton(asset, hostKey, isFull) {
    if (!asset || !asset.url) return '';
    const meta = HOST_META[hostKey] || HOST_META.gitlab;
    const iconHtml = meta.icon();

    if (isFull) {
      return `
        <a href="${escapeHtml(asset.url)}" target="_blank" rel="noopener noreferrer" class="zc-dl-btn ${meta.cls} is-locked" title="Private ${meta.name} release — requires authorized beta access to download">
          ${getLockSvg()}
          ${iconHtml}
          <span>${escapeHtml(asset.label)}</span>
        </a>
      `;
    }
    return `
      <a href="${escapeHtml(asset.url)}" target="_blank" rel="noopener noreferrer" class="zc-dl-btn ${meta.cls}" title="Download from ${meta.name}">
        ${iconHtml}
        <span>${escapeHtml(asset.label)}</span>
      </a>
    `;
  }

  function renderReleaseAssetCell(slot, isFull) {
    const hostKeys = ['gitlab', 'github', 'discord'].filter(k => Boolean(slot && slot[k] && slot[k].url));
    if (!hostKeys.length) {
      return `<span class="zc-dl-na" aria-label="Not available">—</span>`;
    }
    return `
      <div class="zc-dl-cell-group">
        ${hostKeys.map(k => renderHostButton(slot[k], k, isFull)).join('')}
      </div>
    `;
  }

  function renderReleaseHostLinks(releaseUrls) {
    const urls = releaseUrls || {};
    const links = [];
    if (urls.gitlab) {
      links.push(`
        <a href="${escapeHtml(urls.gitlab)}" target="_blank" rel="noopener noreferrer" class="zc-rel-host-link is-gitlab" title="View release notes on GitLab" aria-label="View release on GitLab">
          ${getGitLabSvg()}
        </a>
      `);
    }
    if (urls.github) {
      links.push(`
        <a href="${escapeHtml(urls.github)}" target="_blank" rel="noopener noreferrer" class="zc-rel-host-link is-github" title="View release notes on GitHub" aria-label="View release on GitHub">
          ${getGitHubSvg()}
        </a>
      `);
    }
    return links.length ? `<span class="zc-rel-host-links">${links.join('')}</span>` : '';
  }

  function renderEditionNoticeHtml(edition) {
    if (edition === 'full') {
      return `
        <span class="zc-notice-icon">${getLockSvg()}</span>
        <div>
          <strong>Private Closed Beta · Access Required</strong> — Full Edition is currently in closed beta testing alongside the upcoming <em>Zuma Compleluxe</em> mod and is not open to the public yet. Release packages across private GitLab and GitHub repositories (Windows <code>.zip</code>, Linux <code>.tar.gz</code>, Android <code>.zip</code>, and planned macOS / iOS builds) are listed for authorized testers and cannot be downloaded without repository access.
        </div>
      `;
    }
    return `
      <span class="zc-notice-icon" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </span>
      <div>
        <strong>Public Open-Source Archive</strong> — Complete release traceback down to the initial Lite release with GitLab, GitHub, and Discord mirrors side by side per OS. Platforms marked with <code>—</code> were not published in that build.
      </div>
    `;
  }

  function hasAnyReleaseAsset(rel) {
    if (!rel || !rel.assets) return false;
    return OS_KEYS.some(osKey => {
      const slot = rel.assets[osKey];
      return Boolean(slot && (slot.gitlab || slot.github || slot.discord));
    });
  }

  function renderReleaseTableHtml(releases, options = {}) {
    const isFull = Boolean(options.isFull);
    const columns = Array.isArray(options.columns) && options.columns.length ? options.columns : ZC_OS_COLUMNS;
    const foundLatest = releases.findIndex(hasAnyReleaseAsset);
    const latestIdx = foundLatest >= 0 ? foundLatest : 0;

    const headersHtml = columns
      .map(col => `<div class="zc-dl-th" role="columnheader">${escapeHtml(OS_COLUMN_LABELS[col] || col)}</div>`)
      .join('');

    const rowsHtml = releases.map((rel, idx) => {
      let badgeHtml = '';
      if (idx === latestIdx) {
        badgeHtml = `<span class="zc-latest-pill">Latest</span>`;
      } else if (idx < latestIdx) {
        badgeHtml = `<span class="zc-pending-pill">Changelog</span>`;
      }
      const hostLinksHtml = renderReleaseHostLinks(rel.releaseUrls);
      const osCellsHtml = columns.map(col => {
        const label = OS_COLUMN_LABELS[col] || col;
        return `<div class="zc-dl-td" role="cell" data-label="${escapeHtml(label)}">${renderReleaseAssetCell(rel.assets[col], isFull)}</div>`;
      }).join('');

      return `
        <div class="zc-dl-row" role="row">
          <div class="zc-dl-td" role="cell" data-label="Release">
            <div class="zc-rel-cell">
              <div class="zc-rel-top">
                <span class="zc-rel-tag">${escapeHtml(rel.tag)}</span>
                ${badgeHtml}
              </div>
              <div class="zc-rel-meta-row">
                <span class="zc-rel-date">${escapeHtml(rel.date || '—')}</span>
                ${hostLinksHtml}
              </div>
            </div>
          </div>
          ${osCellsHtml}
        </div>
      `;
    }).join('');

    return `
      <div class="zc-dl-grid zc-dl-cols-${columns.length + 1}" role="table">
        <div class="zc-dl-head" role="rowgroup">
          <div class="zc-dl-head-row" role="row">
            <div class="zc-dl-th" role="columnheader">Release</div>
            ${headersHtml}
          </div>
        </div>
        <div class="zc-dl-body" role="rowgroup">
          ${rowsHtml}
        </div>
      </div>
    `;
  }

  function updateZuCompleluxeDownloads(edition) {
    zcState.edition = edition === 'full' ? 'full' : 'lite';
    const releases = zcState.edition === 'full' ? ZC_FULL_RELEASES : liteReleasesCache;
    const noticeEl = document.getElementById('zc-edition-notice');
    const wrapEl = document.getElementById('zc-dl-table-wrap');
    const summaryEl = document.getElementById('zc-dl-summary');

    document.querySelectorAll('.zc-edition-tab').forEach(btn => {
      const active = btn.getAttribute('data-edition') === zcState.edition;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (noticeEl) {
      noticeEl.classList.toggle('is-private', zcState.edition === 'full');
      noticeEl.innerHTML = renderEditionNoticeHtml(zcState.edition);
    }

    if (summaryEl && releases.length) {
      const newest = releases[0].tag;
      const oldest = releases[releases.length - 1].tag;
      summaryEl.textContent = `${releases.length} releases · ${newest} → ${oldest}`;
    }

    if (wrapEl) {
      wrapEl.innerHTML = renderReleaseTableHtml(releases, {
        isFull: zcState.edition === 'full',
        columns: ZC_OS_COLUMNS
      });
    }
  }

  function renderZuCompleluxeDetail(project) {
    const badgesHtml = project.badges.map((b, i) => renderPill(b, i)).join('');
    const m = project.media || {};
    const initialEdition = 'lite';
    const initialReleases = liteReleasesCache;
    const newest = initialReleases[0] ? initialReleases[0].tag : '';
    const oldest = initialReleases[initialReleases.length - 1] ? initialReleases[initialReleases.length - 1].tag : '';

    return `
      <div class="zc-page" style="--project-accent: ${project.accent}; --project-accent-rgb: ${project.accentRgb};">
        <section class="zc-seg-hero" id="zc-seg-hero">
          <div class="zc-hero-media" id="zc-hero-media">
            <video id="zc-vid-transition" class="zc-hero-video zc-vid-transition is-visible" muted playsinline preload="auto" poster="${escapeHtml(m.loadingPoster || project.thumb)}" disableRemotePlayback disablePictureInPicture>
              <source src="${escapeHtml(m.transitionWebm)}" type="video/webm">
              <source src="${escapeHtml(m.transitionMp4)}" type="video/mp4">
            </video>
            <video id="zc-vid-loop" class="zc-hero-video zc-vid-loop" muted playsinline loop preload="auto" poster="${escapeHtml(m.mmscreenPoster || project.thumb)}" disableRemotePlayback disablePictureInPicture>
              <source src="${escapeHtml(m.loopWebm)}" type="video/webm">
              <source src="${escapeHtml(m.loopMp4)}" type="video/mp4">
            </video>
            <div class="zc-hero-scrim" aria-hidden="true"></div>
          </div>

          <div class="zc-hero-copy" id="zc-hero-copy">
            <span class="zc-hero-kicker">${escapeHtml(project.role)}</span>
            <h1 class="zc-hero-title">${escapeHtml(project.name)}</h1>
            <p class="zc-hero-sub">${escapeHtml(project.shortDesc)}</p>
            <div class="zc-hero-tags">${badgesHtml}</div>
            <div class="zc-hero-actions">
              <button type="button" class="zc-scroll-cue" id="zc-scroll-cue" data-scroll-to="zc-seg-overview">
                <span>Explore Overview</span>
                <span class="zc-scroll-arrow" aria-hidden="true">↓</span>
              </button>
              <button type="button" class="zc-scroll-cue is-download" id="zc-download-cue" data-scroll-to="zc-seg-downloads">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download</span>
              </button>
            </div>
          </div>
        </section>

        <section class="zc-seg-overview" id="zc-seg-overview">
          <div class="zc-seg-inner">
            <header class="zc-seg-head">
              <span class="zc-seg-kicker">01 · OVERVIEW</span>
              <h2 class="zc-seg-title">Engine Expansion for Zuma Deluxe</h2>
            </header>

            <div class="zc-overview-prose">
              <p><strong>ZuCompleluxe</strong> is a pure-C dynamic PE patching framework, AOB/Capstone structural binary analyzer, and native cross-platform runtime for retail <em>Zuma Deluxe</em>. Rather than modifying original assets destructively, all engine extensions live inside dedicated PE code caves (with untouched commercial dependencies such as <code>bass.dll</code> and automatic handling of optional DRM stubs) paired with modular sidecar libraries behind the mandatory pre-launch gatekeeper (<code>zumadllchecker.dll</code>) and airtight zero-dependency fallbacks.</p>
              <p>Built around native Win32 Execution on Windows (XP SP3+) alongside a W^X Patch-Time AOT ELF64 binary translator (<code>libzuma_aot.so</code>) on Linux (<code>x86_64</code> AppImage) and Android (unified <code>arm64-v8a</code> + <code>x86_64</code> Single-APK) with zero Wine, Box64, or runtime JIT overhead, it powers turnkey <code>1200x675</code> widescreen HD gameplay and serves as the foundational engine for the upcoming <em>Zuma Compleluxe</em> total conversion mod.</p>
            </div>

            <div class="zc-arch-strip" aria-label="ZuCompleluxe technical highlights">
              <div class="zc-arch-stat">
                <span class="zc-arch-val">21 Sidecars</span>
                <span class="zc-arch-lbl">Modular Isolation</span>
                <span class="zc-arch-note">17 core in Lite · Zero-dependency fallback</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">1–10 · 12</span>
                <span class="zc-arch-lbl">Curves &amp; Colors</span>
                <span class="zc-arch-note">Dynamic color ramp &amp; ZPV1 portals</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">33 Modes</span>
                <span class="zc-arch-lbl">Affinity Blending</span>
                <span class="zc-arch-note">Hardware blend · SSE2 · Priority 0–20</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">3 Platforms</span>
                <span class="zc-arch-lbl">Native Runtimes</span>
                <span class="zc-arch-note">WinXP+ · Linux AppImage · Android APK</span>
              </div>
            </div>

            ${window.RIZKYBY_SHOWCASE ? window.RIZKYBY_SHOWCASE.renderShowcaseHtml('zucompleluxe') : ''}

            <div class="zc-edition-compare">
              <div class="zc-edition-box">
                <div class="zc-edition-box-head">
                  <h3 class="zc-edition-box-title">Lite Edition</h3>
                  <span class="zc-edition-chip">Public Core</span>
                </div>
                <p>Open-source core runtime bundling 17 core sidecar DLLs with multi-curve/12-color gameplay, 33 Affinity blend modes, custom resolutions, colorblind mode, DevTester Kit, and automatic WebP-to-PNG asset conversion.</p>
              </div>
              <div class="zc-edition-box is-full-box">
                <div class="zc-edition-box-head">
                  <h3 class="zc-edition-box-title">Full Edition</h3>
                  <span class="zc-edition-chip">Private Beta</span>
                </div>
                <p>Enables all 21 sidecar DLLs—adding <code>zumawebploader</code>, <code>zumawebpplayer</code>, <code>zumaoverlay</code>, and <code>zumatransition</code> for full animated WebP streaming, Hybrid Time-Warp screen transitions, and turnkey <code>1200x675</code> HD content.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="zc-seg-downloads" id="zc-seg-downloads">
          <div class="zc-seg-inner">
            <header class="zc-seg-head">
              <span class="zc-seg-kicker">02 · DOWNLOADS</span>
              <h2 class="zc-seg-title">Release Archive &amp; Downloads</h2>
              <p class="zc-seg-lead">Complete release traceback from latest builds back to the earliest release across GitLab, GitHub, and Discord mirrors. Missing platform packages are marked with <code>—</code>.</p>
            </header>

            <div class="zc-dl-controls">
              <div class="zc-edition-switch" role="tablist" aria-label="Select ZuCompleluxe edition">
                <button type="button" class="zc-edition-tab is-active" data-edition="lite" role="tab" aria-selected="true">
                  <span>Lite Edition</span>
                  <span class="zc-tab-badge">Public</span>
                </button>
                <button type="button" class="zc-edition-tab" data-edition="full" role="tab" aria-selected="false">
                  <span>Full Edition</span>
                  <span class="zc-tab-badge">Private Beta</span>
                </button>
              </div>
              <span class="zc-dl-summary" id="zc-dl-summary">${initialReleases.length} releases · ${escapeHtml(newest)} → ${escapeHtml(oldest)}</span>
            </div>

            <div class="zc-edition-notice" id="zc-edition-notice" role="status">
              ${renderEditionNoticeHtml(initialEdition)}
            </div>

            <div class="zc-dl-table-shell" id="zc-dl-table-wrap">
              ${renderReleaseTableHtml(initialReleases, { isFull: false, columns: ZC_OS_COLUMNS })}
            </div>

            <div class="zc-repo-links-row">
              <a href="https://gitlab.com/rizkybayuu/ZuCompleluxe-lite" target="_blank" rel="noopener noreferrer" class="pd-repo-btn">
                <span>GitLab Repository (Lite)</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/rizkybayuu/ZuCompleluxe-lite" target="_blank" rel="noopener noreferrer" class="pd-repo-btn">
                <span>GitHub Repository (Lite)</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://ko-fi.com/rizkybayuu_/tip" target="_blank" rel="noopener noreferrer" class="pd-repo-btn pd-kofi-btn">
                <span class="kofi-cosmic-stars" aria-hidden="true">
                  <span class="kofi-spark s1"></span>
                  <span class="kofi-spark s2"></span>
                  <span class="kofi-spark s3"></span>
                  <span class="kofi-spark s4"></span>
                  <span class="kofi-spark s5"></span>
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                  <path d="M9.5 11.2c.6-.7 1.6-.6 2.1.1l.4.5.4-.5c.5-.7 1.5-.8 2.1-.1.7.7.6 1.8-.1 2.5L12 16.2l-2.4-2.5c-.7-.7-.8-1.8-.1-2.5z" fill="currentColor" stroke="none"></path>
                </svg>
                <span>Support on Ko-fi</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  const ZC_SECTION_TO_ID = {
    overview: 'zc-seg-overview',
    downloads: 'zc-seg-downloads'
  };

  function normalizeProjectSection(sec) {
    if (!sec) return null;
    const key = String(sec).toLowerCase();
    if (key === 'overview') return 'overview';
    if (key === 'download' || key === 'downloads') return 'downloads';
    return null;
  }

  function bindScrollCue(defaultTargetId) {
    const cues = document.querySelectorAll('#projects-detail .zc-scroll-cue');
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!cues.length) return;
    cues.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-scroll-to') || defaultTargetId;
        const targetSec = targetId === 'zc-seg-overview'
          ? 'overview'
          : (targetId === 'zc-seg-downloads' ? 'downloads' : null);
        if (targetSec && typeof zcState.scrollToSection === 'function') {
          zcState.scrollToSection(targetSec, { push: true });
          return;
        }
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  /**
   * Auto-hiding draggable right-edge scrollbar for #projects-detail.
   * Appears on right-edge hover, active scroll, or drag, then fades out smoothly.
   */
  function mountEdgeScrollbar(detailEl, project) {
    if (!detailEl) return null;

    const existing = document.getElementById('zc-edge-scrollbar');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    const barEl = document.createElement('div');
    barEl.className = 'zc-edge-scrollbar is-hidden';
    barEl.id = 'zc-edge-scrollbar';
    barEl.setAttribute('aria-hidden', 'true');
    barEl.style.setProperty('--project-accent', (project && project.accent) || '#ff9d66');
    barEl.style.setProperty('--project-accent-rgb', (project && project.accentRgb) || '255, 157, 102');

    const trackEl = document.createElement('div');
    trackEl.className = 'zc-edge-track';
    const thumbEl = document.createElement('div');
    thumbEl.className = 'zc-edge-thumb';
    thumbEl.id = 'zc-edge-thumb';

    trackEl.appendChild(thumbEl);
    barEl.appendChild(trackEl);
    document.body.appendChild(barEl);

    let rafId = 0;
    let hideTimer = null;
    let isHovering = false;
    let isDragging = false;
    let dragStartY = 0;
    let dragStartScrollTop = 0;
    let thumbHeight = 48;
    let maxTravel = 1;

    function syncThumb() {
      rafId = 0;
      const clientH = detailEl.clientHeight;
      const scrollH = detailEl.scrollHeight;
      const maxScroll = scrollH - clientH;
      if (maxScroll <= 2) {
        barEl.classList.add('is-hidden');
        return;
      }
      barEl.classList.remove('is-hidden');
      const trackH = trackEl.clientHeight || Math.max(100, window.innerHeight - 28);
      thumbHeight = Math.max(44, Math.min(Math.round(trackH * 0.5), Math.round((clientH / scrollH) * trackH)));
      maxTravel = Math.max(1, trackH - thumbHeight);
      const ratio = Math.max(0, Math.min(1, detailEl.scrollTop / maxScroll));
      thumbEl.style.height = `${thumbHeight}px`;
      thumbEl.style.transform = `translate3d(0, ${(ratio * maxTravel).toFixed(1)}px, 0)`;
    }

    function scheduleSync() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncThumb);
    }

    function showForScroll() {
      barEl.classList.add('is-scrolling');
      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        barEl.classList.remove('is-scrolling');
        hideTimer = null;
      }, 950);
    }

    function onScroll() {
      scheduleSync();
      showForScroll();
    }

    function onEnter() {
      isHovering = true;
      barEl.classList.add('is-hovered');
      scheduleSync();
    }

    function onLeave() {
      isHovering = false;
      barEl.classList.remove('is-hovered');
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      const maxScroll = detailEl.scrollHeight - detailEl.clientHeight;
      if (maxScroll <= 0) return;
      const deltaY = e.clientY - dragStartY;
      detailEl.scrollTop = Math.max(0, Math.min(maxScroll, dragStartScrollTop + (deltaY / maxTravel) * maxScroll));
    }

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      barEl.classList.remove('is-dragging');
      document.body.classList.remove('zc-scrollbar-dragging');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      if (!isHovering) {
        showForScroll();
      }
    }

    function onPointerDown(e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      syncThumb();
      const maxScroll = detailEl.scrollHeight - detailEl.clientHeight;
      if (maxScroll <= 2) return;

      if (e.target !== thumbEl) {
        const trackRect = trackEl.getBoundingClientRect();
        const clickY = e.clientY - trackRect.top;
        const ratio = Math.max(0, Math.min(1, (clickY - thumbHeight / 2) / maxTravel));
        detailEl.scrollTop = ratio * maxScroll;
        syncThumb();
      }

      isDragging = true;
      dragStartY = e.clientY;
      dragStartScrollTop = detailEl.scrollTop;
      barEl.classList.add('is-dragging');
      document.body.classList.add('zc-scrollbar-dragging');
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    detailEl.addEventListener('scroll', onScroll, { passive: true });
    barEl.addEventListener('pointerenter', onEnter);
    barEl.addEventListener('pointerleave', onLeave);
    barEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', scheduleSync, { passive: true });

    let resizeObserver = null;
    if (window.ResizeObserver && detailEl.firstElementChild) {
      resizeObserver = new window.ResizeObserver(scheduleSync);
      resizeObserver.observe(detailEl.firstElementChild);
    }

    scheduleSync();

    return function cleanupEdgeScrollbar() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
      if (isDragging) {
        endDrag();
      } else {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', endDrag);
        window.removeEventListener('pointercancel', endDrag);
        document.body.classList.remove('zc-scrollbar-dragging');
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      detailEl.removeEventListener('scroll', onScroll);
      barEl.removeEventListener('pointerenter', onEnter);
      barEl.removeEventListener('pointerleave', onLeave);
      barEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', scheduleSync);
      if (barEl.parentNode) {
        barEl.parentNode.removeChild(barEl);
      }
    };
  }

  /**
   * Synchronizes /projects/<Slug>(/overview|/downloads) with active scroll section
   * and restores scroll position when landing or reloading directly on a section URL.
   */
  function mountSectionUrlSync(detailEl, canonicalSlug, initialSection, instantSection) {
    if (!detailEl || !canonicalSlug) return null;
    const overviewEl = document.getElementById('zc-seg-overview');
    const downloadsEl = document.getElementById('zc-seg-downloads');
    if (!overviewEl && !downloadsEl) return null;

    let currentSection = normalizeProjectSection(initialSection);
    let rafId = 0;
    let lockTimer = null;
    let settleTimer = null;
    let isProgrammaticScroll = false;
    let lockedSection = null;
    let userInteracted = false;

    function getElementOffsetInDetail(el) {
      if (!el) return 0;
      const detailRect = detailEl.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      return Math.max(0, Math.round(elRect.top - detailRect.top + detailEl.scrollTop));
    }

    function detectActiveSection() {
      const ov = document.getElementById('zc-seg-overview');
      const dl = document.getElementById('zc-seg-downloads');
      const scrollTop = detailEl.scrollTop;
      const clientH = detailEl.clientHeight || window.innerHeight;
      const scrollH = detailEl.scrollHeight;
      if (dl && scrollH > clientH && scrollTop + clientH >= scrollH - 28) {
        return 'downloads';
      }
      const probeY = scrollTop + clientH * 0.45;
      if (dl && probeY >= getElementOffsetInDetail(dl)) return 'downloads';
      if (ov && probeY >= getElementOffsetInDetail(ov)) return 'overview';
      return null;
    }

    function syncUrl(section, push) {
      currentSection = section;
      if (window.RIZKYBY_ROUTER && typeof window.RIZKYBY_ROUTER.syncSubRoute === 'function') {
        window.RIZKYBY_ROUTER.syncSubRoute('projects', canonicalSlug, {
          section: section || null,
          replace: !push
        });
      }
    }

    function clearLock() {
      if (lockTimer) {
        window.clearTimeout(lockTimer);
        lockTimer = null;
      }
      isProgrammaticScroll = false;
      lockedSection = null;
    }

    function getTargetTop(section) {
      const normalized = normalizeProjectSection(section);
      if (!normalized) return 0;
      const targetEl = document.getElementById(ZC_SECTION_TO_ID[normalized]);
      return getElementOffsetInDetail(targetEl);
    }

    function scrollToSection(section, opts = {}) {
      const targetSec = normalizeProjectSection(section);
      const targetTop = getTargetTop(targetSec);
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const instant = Boolean(opts.instant) || reducedMotion;

      if (opts.syncUrl !== false) {
        syncUrl(targetSec, Boolean(opts.push));
      } else {
        currentSection = targetSec;
      }

      clearLock();
      isProgrammaticScroll = true;
      lockedSection = targetSec;
      if (instant) {
        detailEl.scrollTop = targetTop;
        lockTimer = window.setTimeout(clearLock, 120);
      } else {
        lockTimer = window.setTimeout(clearLock, 1000);
        if (typeof detailEl.scrollTo === 'function') {
          detailEl.scrollTo({ top: targetTop, behavior: 'smooth' });
        } else {
          detailEl.scrollTop = targetTop;
        }
      }
    }

    function evaluateScroll() {
      rafId = 0;
      if (isProgrammaticScroll) {
        const targetTop = getTargetTop(lockedSection);
        if (Math.abs(detailEl.scrollTop - targetTop) <= 8) {
          clearLock();
        }
        return;
      }
      const detected = detectActiveSection();
      if (detected !== currentSection) {
        syncUrl(detected, false);
      }
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluateScroll);
    }

    function onManualInput(e) {
      if (e.type === 'pointerdown') {
        const bar = document.getElementById('zc-edge-scrollbar');
        if (!bar || (e.target !== bar && !bar.contains(e.target))) return;
      } else if (e.type === 'keydown') {
        if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
          return;
        }
      }
      userInteracted = true;
      clearLock();
    }

    detailEl.addEventListener('scroll', onScroll, { passive: true });
    detailEl.addEventListener('wheel', onManualInput, { passive: true });
    detailEl.addEventListener('touchstart', onManualInput, { passive: true });
    window.addEventListener('pointerdown', onManualInput, { passive: true });
    window.addEventListener('keydown', onManualInput, { passive: true });

    zcState.scrollToSection = scrollToSection;

    if (currentSection) {
      const restoreRaf = window.requestAnimationFrame(() => {
        scrollToSection(currentSection, { instant: Boolean(instantSection), syncUrl: false });
      });
      settleTimer = window.setTimeout(() => {
        settleTimer = null;
        if (!userInteracted && currentSection) {
          const targetTop = getTargetTop(currentSection);
          if (Math.abs(detailEl.scrollTop - targetTop) > 4) {
            detailEl.scrollTop = targetTop;
          }
        }
      }, 140);
      zcState.flightTimers.push(settleTimer);
      void restoreRaf;
    }

    return function cleanupSectionUrlSync() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clearLock();
      if (settleTimer) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      detailEl.removeEventListener('scroll', onScroll);
      detailEl.removeEventListener('wheel', onManualInput);
      detailEl.removeEventListener('touchstart', onManualInput);
      window.removeEventListener('pointerdown', onManualInput);
      window.removeEventListener('keydown', onManualInput);
      if (zcState.scrollToSection === scrollToSection) {
        zcState.scrollToSection = null;
      }
    };
  }

  let standaloneFlightActive = false;
  let standaloneFlightEl = null;
  let standaloneFlightBackdrop = null;
  let standaloneFlightTimers = [];

  function cleanupStandaloneFlight() {
    standaloneFlightActive = false;
    standaloneFlightTimers.forEach(id => window.clearTimeout(id));
    standaloneFlightTimers = [];
    if (standaloneFlightEl && standaloneFlightEl.parentNode) {
      standaloneFlightEl.parentNode.removeChild(standaloneFlightEl);
    }
    standaloneFlightEl = null;
    if (standaloneFlightBackdrop && standaloneFlightBackdrop.parentNode) {
      standaloneFlightBackdrop.parentNode.removeChild(standaloneFlightBackdrop);
    }
    standaloneFlightBackdrop = null;
  }

  window.addEventListener('pageshow', cleanupStandaloneFlight);

  function openStandaloneProjectWithFlight(project, sourceRect) {
    if (!project || !project.standaloneUrl) return false;
    if (standaloneFlightActive) return true;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sourceRect || sourceRect.width <= 0 || sourceRect.height <= 0 || reducedMotion) {
      window.location.assign(project.standaloneUrl);
      return true;
    }

    cleanupStandaloneFlight();
    standaloneFlightActive = true;
    try {
      window.sessionStorage.setItem('fn_flight_enter', '1');
    } catch (_) {}

    const backdrop = document.createElement('div');
    backdrop.className = 'zc-flight-backdrop';
    document.body.appendChild(backdrop);
    standaloneFlightBackdrop = backdrop;

    const poster = document.createElement('div');
    poster.className = 'zc-flight-stage';
    poster.style.left = `${sourceRect.left}px`;
    poster.style.top = `${sourceRect.top}px`;
    poster.style.width = `${sourceRect.width}px`;
    poster.style.height = `${sourceRect.height}px`;
    poster.style.borderRadius = '22px';
    poster.innerHTML = `<img src="${escapeHtml(project.thumb)}" alt="" />`;
    document.body.appendChild(poster);
    standaloneFlightEl = poster;

    void poster.offsetWidth;

    const t1 = window.setTimeout(() => {
      if (standaloneFlightBackdrop) {
        standaloneFlightBackdrop.classList.add('is-active');
      }
      if (standaloneFlightEl) {
        standaloneFlightEl.style.left = '0px';
        standaloneFlightEl.style.top = '0px';
        standaloneFlightEl.style.width = `${window.innerWidth}px`;
        standaloneFlightEl.style.height = `${window.innerHeight}px`;
        standaloneFlightEl.style.borderRadius = '0px';
      }
    }, 16);

    const t2 = window.setTimeout(() => {
      window.location.assign(project.standaloneUrl);
    }, 520);

    standaloneFlightTimers.push(t1, t2);
    return true;
  }

  function runHeroZoomFlight(posterUrl, sourceRect, onArrive) {
    const heroMedia = document.getElementById('zc-hero-media');
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sourceRect || sourceRect.width <= 0 || !heroMedia || reducedMotion) {
      onArrive(reducedMotion);
      return;
    }

    const poster = document.createElement('div');
    poster.className = 'zc-flight-stage';
    poster.style.left = `${sourceRect.left}px`;
    poster.style.top = `${sourceRect.top}px`;
    poster.style.width = `${sourceRect.width}px`;
    poster.style.height = `${sourceRect.height}px`;
    poster.style.borderRadius = '22px';
    poster.innerHTML = `<img src="${escapeHtml(posterUrl)}" alt="" />`;
    document.body.appendChild(poster);
    zcState.flightEl = poster;

    const targetRect = heroMedia.getBoundingClientRect();
    void poster.offsetWidth;

    const t1 = window.setTimeout(() => {
      if (!zcState.flightEl) return;
      zcState.flightEl.style.left = `${targetRect.left}px`;
      zcState.flightEl.style.top = `${targetRect.top}px`;
      zcState.flightEl.style.width = `${targetRect.width}px`;
      zcState.flightEl.style.height = `${targetRect.height}px`;
      zcState.flightEl.style.borderRadius = '0px';
    }, 16);

    const t2 = window.setTimeout(() => {
      onArrive(false);
      if (zcState.flightEl) {
        zcState.flightEl.style.opacity = '0';
        const t3 = window.setTimeout(() => {
          if (zcState.flightEl && zcState.flightEl.parentNode) {
            zcState.flightEl.parentNode.removeChild(zcState.flightEl);
          }
          zcState.flightEl = null;
        }, 220);
        zcState.flightTimers.push(t3);
      }
    }, 520);

    zcState.flightTimers.push(t1, t2);
  }

  function initZuCompleluxePage(detailEl, sourceRect, initialSection) {
    const heroCopy = document.getElementById('zc-hero-copy');
    const transVid = document.getElementById('zc-vid-transition');
    const loopVid = document.getElementById('zc-vid-loop');

    bindScrollCue('zc-seg-overview');
    if (window.RIZKYBY_SHOWCASE && typeof window.RIZKYBY_SHOWCASE.mountTheaters === 'function') {
      window.RIZKYBY_SHOWCASE.mountTheaters(detailEl);
    }

    detailEl.querySelectorAll('.zc-edition-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const ed = tab.getAttribute('data-edition');
        updateZuCompleluxeDownloads(ed);
      });
    });

    fetchLiteReleaseHistory().then(() => {
      if (projectsDetailOpen && activeProjectSlug === 'ZuCompleluxe' && zcState.edition === 'lite') {
        updateZuCompleluxeDownloads('lite');
      }
    });

    if (loopVid) {
      try { loopVid.load(); } catch (_) {}
    }

    let handedOff = false;
    function handoffToLoop() {
      if (handedOff) return;
      handedOff = true;
      if (zcState.handoffTimer) {
        window.clearTimeout(zcState.handoffTimer);
        zcState.handoffTimer = null;
      }
      if (loopVid) {
        try {
          loopVid.currentTime = 0;
          const p = loopVid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}
        loopVid.classList.add('is-visible');
      }
      if (transVid) {
        const fadeTimer = window.setTimeout(() => {
          transVid.classList.remove('is-visible');
          try { transVid.pause(); } catch (_) {}
        }, 90);
        zcState.flightTimers.push(fadeTimer);
      }
    }

    if (initialSection) {
      if (heroCopy) heroCopy.classList.add('is-entered');
      handoffToLoop();
      return;
    }

    runHeroZoomFlight('/assets/projects/zucompleluxe/loading_poster.jpg', sourceRect, (reducedMotion) => {
      if (heroCopy) heroCopy.classList.add('is-entered');
      if (reducedMotion || !transVid) {
        handoffToLoop();
        return;
      }
      transVid.addEventListener('ended', handoffToLoop, { once: true });
      transVid.addEventListener('timeupdate', () => {
        if (transVid.duration && transVid.currentTime >= transVid.duration - 0.035) {
          handoffToLoop();
        }
      });
      transVid.addEventListener('error', handoffToLoop, { once: true });

      try {
        transVid.currentTime = 0;
        const playPromise = transVid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => handoffToLoop());
        }
      } catch (_) {
        handoffToLoop();
      }
      zcState.handoffTimer = window.setTimeout(handoffToLoop, 1650);
    });
  }

  function updateZuPatherDownloads() {
    const releases = zpReleasesCache;
    const wrapEl = document.getElementById('zp-dl-table-wrap');
    const summaryEl = document.getElementById('zp-dl-summary');

    if (summaryEl && releases.length) {
      const newest = releases[0].tag;
      const oldest = releases[releases.length - 1].tag;
      summaryEl.textContent = `${releases.length} releases · ${newest} → ${oldest}`;
    }

    if (wrapEl) {
      wrapEl.innerHTML = renderReleaseTableHtml(releases, {
        isFull: false,
        columns: ZP_OS_COLUMNS
      });
    }
  }

  function renderZuPatherDetail(project) {
    const badgesHtml = project.badges.map((b, i) => renderPill(b, i)).join('');
    const m = project.media || {};
    const initialReleases = zpReleasesCache;
    const newest = initialReleases[0] ? initialReleases[0].tag : '';
    const oldest = initialReleases[initialReleases.length - 1] ? initialReleases[initialReleases.length - 1].tag : '';

    return `
      <div class="zc-page" style="--project-accent: ${project.accent}; --project-accent-rgb: ${project.accentRgb};">
        <section class="zc-seg-hero" id="zc-seg-hero">
          <div class="zc-hero-media" id="zc-hero-media">
            <img src="${escapeHtml(project.thumb)}" alt="${escapeHtml(project.name)} splash" loading="eager" decoding="async" class="zc-hero-still" />
            <video id="zc-vid-loop" class="zc-hero-video zc-vid-loop" muted playsinline loop preload="auto" poster="${escapeHtml(m.heroPoster || project.thumb)}" disableRemotePlayback disablePictureInPicture>
              <source src="${escapeHtml(m.loopWebm || '/assets/projects/zupather/hero_loop.webm')}" type="video/webm" />
              <source src="${escapeHtml(m.loopMp4 || '/assets/projects/zupather/hero_loop.mp4')}" type="video/mp4" />
            </video>
            <div class="zc-hero-scrim" aria-hidden="true"></div>
          </div>

          <div class="zc-hero-copy" id="zc-hero-copy">
            <span class="zc-hero-kicker">${escapeHtml(project.role)}</span>
            <h1 class="zc-hero-title">${escapeHtml(project.name)}</h1>
            <p class="zc-hero-sub">${escapeHtml(project.shortDesc)}</p>
            <div class="zc-hero-tags">${badgesHtml}</div>
            <div class="zc-hero-actions">
              <button type="button" class="zc-scroll-cue" id="zc-scroll-cue" data-scroll-to="zc-seg-overview">
                <span>Explore Overview</span>
                <span class="zc-scroll-arrow" aria-hidden="true">↓</span>
              </button>
              <button type="button" class="zc-scroll-cue is-download" id="zc-download-cue" data-scroll-to="zc-seg-downloads">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download</span>
              </button>
            </div>
          </div>
        </section>

        <section class="zc-seg-overview" id="zc-seg-overview">
          <div class="zc-seg-inner">
            <header class="zc-seg-head">
              <span class="zc-seg-kicker">01 · OVERVIEW</span>
              <h2 class="zc-seg-title">Precision Level Editor &amp; Curve Suite</h2>
            </header>

            <div class="zc-overview-prose">
              <p><strong>ZuPather</strong> is an open-source C11 vector path editor, multi-layer stage composer, and binary <code>.dat</code> (<code>CURV</code>) curve compiler engineered for <em>Zuma Deluxe</em> and <em>Zuma's Revenge</em>, built with deep engine parity for <em>ZuCompleluxe</em> multi-curve levels.</p>
              <p>Compiled natively on Windows (Win32 GDI/DIB) and Linux (GTK3/Cairo AppImage) with zero Electron, Qt, or .NET overhead and declarative <code>nicbarker/clay</code> HUDs, it combines Affinity/AI/PSD/SVG vector ingestion, conditional <code>when="..."</code> map variants, live rolling physics, and a full headless CLI (<code>svg2dat</code>, <code>dat2svg</code>, <code>info</code>, <code>genxml</code>).</p>
            </div>

            <div class="zc-arch-strip" aria-label="ZuPather technical highlights">
              <div class="zc-arch-stat">
                <span class="zc-arch-val">Δs = 1.0px</span>
                <span class="zc-arch-lbl">Arc-Length Step</span>
                <span class="zc-arch-note">Drift-free relative delta quantization</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">1–10 Paths</span>
                <span class="zc-arch-lbl">Curve Authoring</span>
                <span class="zc-arch-note">Priority 0–20 &amp; ZPV1 float32 portals</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">33 Modes</span>
                <span class="zc-arch-lbl">Affinity Blending</span>
                <span class="zc-arch-note">Live ExtraVar variants &amp; WebP loops</span>
              </div>
              <div class="zc-arch-stat">
                <span class="zc-arch-val">C11 Native</span>
                <span class="zc-arch-lbl">Win &amp; Linux</span>
                <span class="zc-arch-note">Clay UI · Headless CLI · Zero Electron</span>
              </div>
            </div>

            ${window.RIZKYBY_SHOWCASE ? window.RIZKYBY_SHOWCASE.renderShowcaseHtml('zupather') : ''}

            <div class="zc-feature-grid">
              <article class="zc-feature-card">
                <h3 class="zc-feature-title">Binary CURV + ZPV1 Format</h3>
                <p class="zc-feature-body">Resamples paths at exact <code>Δs = 1.0px</code> increments with drift-free delta quantization and unconstrained float32 <code>ZPV1</code> portal trailers.</p>
              </article>
              <article class="zc-feature-card">
                <h3 class="zc-feature-title">Vector Import &amp; Headless CLI</h3>
                <p class="zc-feature-body">Parses Affinity, Adobe AI/EPS, Photoshop PSD, and SVG paths alongside automation commands (<code>svg2dat</code>, <code>dat2svg</code>, <code>info</code>, <code>genxml</code>).</p>
              </article>
              <article class="zc-feature-card">
                <h3 class="zc-feature-title">Standalone Native C11 Binary</h3>
                <p class="zc-feature-body">Ships with zero Electron or Qt dependencies across WinXP SP3+ GDI and Linux GTK3/Cairo AppImage with embedded fonts and safe <code>levels.xml</code> locks.</p>
              </article>
            </div>
          </div>
        </section>

        <section class="zc-seg-downloads" id="zc-seg-downloads">
          <div class="zc-seg-inner">
            <header class="zc-seg-head">
              <span class="zc-seg-kicker">02 · DOWNLOADS</span>
              <h2 class="zc-seg-title">Release Archive &amp; Downloads</h2>
              <p class="zc-seg-lead">Complete release traceback from the latest builds back to the earliest release across GitLab, GitHub, and Discord mirrors. Missing platform builds are marked with <code>—</code>.</p>
            </header>

            <div class="zc-dl-controls">
              <span class="zc-dl-summary" id="zp-dl-summary">${initialReleases.length} releases · ${escapeHtml(newest)} → ${escapeHtml(oldest)}</span>
            </div>

            <div class="zc-edition-notice" role="status">
              <span class="zc-notice-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </span>
              <div>
                <strong>Cross-Platform Archive</strong> — Latest builds provide native Windows and Linux archives mirrored across GitLab and GitHub side by side. Legacy macOS universal bundles remain archived on earlier releases prior to macOS deprecation.
              </div>
            </div>

            <div class="zc-dl-table-shell" id="zp-dl-table-wrap">
              ${renderReleaseTableHtml(initialReleases, { isFull: false, columns: ZP_OS_COLUMNS })}
            </div>

            <div class="zc-repo-links-row">
              <a href="https://gitlab.com/rizkybayuu/ZuPather" target="_blank" rel="noopener noreferrer" class="pd-repo-btn">
                <span>GitLab Repository</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/rizkybayuu/ZuPather" target="_blank" rel="noopener noreferrer" class="pd-repo-btn">
                <span>GitHub Repository</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://ko-fi.com/rizkybayuu_/tip" target="_blank" rel="noopener noreferrer" class="pd-repo-btn pd-kofi-btn">
                <span class="kofi-cosmic-stars" aria-hidden="true">
                  <span class="kofi-spark s1"></span>
                  <span class="kofi-spark s2"></span>
                  <span class="kofi-spark s3"></span>
                  <span class="kofi-spark s4"></span>
                  <span class="kofi-spark s5"></span>
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                  <path d="M9.5 11.2c.6-.7 1.6-.6 2.1.1l.4.5.4-.5c.5-.7 1.5-.8 2.1-.1.7.7.6 1.8-.1 2.5L12 16.2l-2.4-2.5c-.7-.7-.8-1.8-.1-2.5z" fill="currentColor" stroke="none"></path>
                </svg>
                <span>Support on Ko-fi</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function initZuPatherPage(detailEl, sourceRect) {
    const heroCopy = document.getElementById('zc-hero-copy');
    const loopVid = document.getElementById('zc-vid-loop');
    bindScrollCue('zc-seg-overview');
    if (window.RIZKYBY_SHOWCASE && typeof window.RIZKYBY_SHOWCASE.mountTheaters === 'function') {
      window.RIZKYBY_SHOWCASE.mountTheaters(detailEl);
    }

    fetchZuPatherReleaseHistory().then(() => {
      if (projectsDetailOpen && activeProjectSlug === 'ZuPather') {
        updateZuPatherDownloads();
      }
    });

    if (loopVid) {
      try { loopVid.load(); } catch (_) {}
    }

    runHeroZoomFlight('/assets/projects/zupather/splash.jpg', sourceRect, (reducedMotion) => {
      if (heroCopy) heroCopy.classList.add('is-entered');
      if (!reducedMotion && loopVid) {
        try {
          loopVid.muted = true;
          loopVid.currentTime = 0;
          const p = loopVid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}
        loopVid.classList.add('is-visible');
      }
    });
  }

  const PROJECT_DETAIL_RENDERERS = {
    ZuCompleluxe: renderZuCompleluxeDetail,
    ZuPather: renderZuPatherDetail
  };

  function openProjectDetail(slug, options = {}) {
    const canonicalSlug = resolveSlug(slug);
    if (!canonicalSlug) return false;

    const project = PROJECTS_DATA.find(p => p.slug === canonicalSlug) || null;
    if (project && project.standaloneUrl) {
      const targetSec = options && options.section ? String(options.section).toLowerCase() : '';
      const validFnSec = /^(overview|architecture|modules|license)$/.test(targetSec) ? targetSec : '';
      if (validFnSec) {
        const base = project.standaloneUrl.replace(/\/+$/, '');
        window.location.assign(`${base}/${validFnSec}/`);
        return true;
      }
      return openStandaloneProjectWithFlight(project, options.sourceRect || null);
    }

    const initialSection = normalizeProjectSection(options.section);
    if (projectsDetailOpen && activeProjectSlug === canonicalSlug && typeof zcState.scrollToSection === 'function') {
      zcState.scrollToSection(initialSection, {
        syncUrl: options.syncUrl !== false,
        push: false,
        instant: Boolean(options.instantSection)
      });
      return true;
    }

    const detailEl = document.getElementById('projects-detail');
    if (!project || !detailEl) return false;

    cleanupZuCompleluxeState();

    const gridEl = document.getElementById('projects-grid');
    if (gridEl && !gridEl.innerHTML.trim()) {
      renderProjects();
    }

    const renderer = PROJECT_DETAIL_RENDERERS[canonicalSlug] || renderDefaultProjectDetail;
    detailEl.innerHTML = renderer(project);
    detailEl.scrollTop = 0;

    projectsDetailOpen = true;
    activeProjectSlug = canonicalSlug;
    document.body.classList.add('projects-detail-open');
    document.body.classList.toggle('projects-detail-immersive', canonicalSlug === 'ZuCompleluxe' || canonicalSlug === 'ZuPather');
    detailEl.setAttribute('aria-hidden', 'false');

    const nav = document.getElementById('site-nav');
    if (nav) nav.classList.add('nav-back-mode');

    if (options.syncUrl !== false && window.RIZKYBY_ROUTER && window.RIZKYBY_ROUTER.syncSubRoute) {
      window.RIZKYBY_ROUTER.syncSubRoute('projects', canonicalSlug, {
        section: initialSection,
        replace: Boolean(options.replace)
      });
    }

    if (canonicalSlug === 'ZuCompleluxe') {
      initZuCompleluxePage(detailEl, options.sourceRect || null, initialSection);
    } else if (canonicalSlug === 'ZuPather') {
      initZuPatherPage(detailEl, options.sourceRect || null);
    }
    zcState.scrollbarCleanup = mountEdgeScrollbar(detailEl, project);
    zcState.sectionSyncCleanup = mountSectionUrlSync(detailEl, canonicalSlug, initialSection, Boolean(options.instantSection));
    return true;
  }

  function closeProjectDetail(options = {}) {
    if (!projectsDetailOpen) return;

    cleanupZuCompleluxeState();

    const detailEl = document.getElementById('projects-detail');
    projectsDetailOpen = false;
    activeProjectSlug = null;
    document.body.classList.remove('projects-detail-open', 'projects-detail-immersive');
    if (detailEl) {
      detailEl.setAttribute('aria-hidden', 'true');
    }

    if (!document.body.classList.contains('detail-open') && !document.body.classList.contains('skills-detail-open')) {
      const nav = document.getElementById('site-nav');
      if (nav) nav.classList.remove('nav-back-mode');
    }

    if (options.syncUrl !== false && window.RIZKYBY_ROUTER && window.RIZKYBY_ROUTER.syncSubRoute) {
      window.RIZKYBY_ROUTER.syncSubRoute('projects', null);
    }

    window.setTimeout(() => {
      if (!projectsDetailOpen && detailEl) {
        detailEl.replaceChildren();
      }
    }, 360);
  }

  function setProjectsAtmosphere(rgb, xPercent, yPercent, opacity) {
    const atmo = document.getElementById('projects-atmo-bg');
    if (!atmo) return;
    if (rgb) atmo.style.setProperty('--atmo-rgb', rgb);
    if (xPercent) atmo.style.setProperty('--atmo-x', xPercent);
    if (yPercent) atmo.style.setProperty('--atmo-y', yPercent);
    if (typeof opacity !== 'undefined') atmo.style.setProperty('--atmo-opacity', String(opacity));
  }

  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const rowsHtml = PROJECTS_DATA.map((p, idx) => {
      const badgesHtml = p.badges.map((b, i) => renderPill(b, i)).join('');
      const reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
      const rowHref = p.standaloneUrl || `/projects/${p.slug}`;
      const standaloneAttr = p.standaloneUrl ? ' data-standalone="true"' : '';

      return `
        <a href="${escapeHtml(rowHref)}" class="proj-showcase-row${reversedClass}" data-index="${idx}" data-project="${escapeHtml(p.slug)}"${standaloneAttr} style="--project-accent: ${p.accent}; --project-accent-rgb: ${p.accentRgb};" aria-label="Open ${escapeHtml(p.name)} project details">
          <div class="proj-art-wrap">
            <div class="proj-underglow" aria-hidden="true"></div>
            <div class="proj-art-frame">
              <img src="${escapeHtml(p.thumb)}" alt="${escapeHtml(p.name)} artwork" loading="eager" decoding="async" class="proj-art-img" />
              <div class="proj-edge-sheen" aria-hidden="true"></div>
            </div>
          </div>
          <div class="proj-copy">
            <div class="proj-rule" aria-hidden="true"></div>
            <span class="proj-role">${escapeHtml(p.role)}</span>
            <h3 class="proj-title">${escapeHtml(p.name)}</h3>
            <p class="proj-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="proj-tags">${badgesHtml}</div>
            <div class="proj-actions">
              <span class="proj-pill-cta">
                <span>Explore Project</span>
                <span aria-hidden="true">→</span>
              </span>
              <span class="proj-meta">${escapeHtml(p.platforms)}</span>
            </div>
          </div>
        </a>
      `;
    }).join('');

    container.innerHTML = `
      <div class="projects-overview-content">
        <header class="projects-hero-head">
          <div class="projects-hero-kicker">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            <span>SOFTWARE · PROJECTS</span>
          </div>
          <h2 class="projects-hero-title">PROJECTS</h2>
          <p class="projects-hero-blurb">Software projects, GUI frameworks, and tooling developed in Rust, C, and C++.</p>
        </header>

        <div class="proj-showcase-list" id="proj-showcase-list">
          ${rowsHtml}
        </div>
      </div>
    `;

    const listEl = document.getElementById('proj-showcase-list');
    const rows = Array.from(container.querySelectorAll('.proj-showcase-row'));
    setProjectsAtmosphere(PROJECTS_DATA[0].accentRgb, '36%', '40%', 0.4);

    function focusRow(idx) {
      if (!listEl) return;
      if (idx === null) {
        listEl.classList.remove('has-focus');
        rows.forEach(r => r.classList.remove('is-focused'));
        setProjectsAtmosphere(PROJECTS_DATA[0].accentRgb, '50%', '45%', 0.34);
        return;
      }
      const p = PROJECTS_DATA[idx];
      listEl.classList.add('has-focus');
      rows.forEach((r, i) => r.classList.toggle('is-focused', i === idx));
      if (p) {
        setProjectsAtmosphere(p.accentRgb, idx % 2 === 0 ? '34%' : '66%', idx % 2 === 0 ? '38%' : '68%', 0.56);
      }
    }

    rows.forEach((row, idx) => {
      row.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        focusRow(idx);
      });

      row.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const frame = row.querySelector('.proj-art-frame');
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        frame.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        frame.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      }, { passive: true });

      row.addEventListener('focus', () => focusRow(idx));
      row.addEventListener('blur', () => {
        window.setTimeout(() => {
          if (listEl && !listEl.contains(document.activeElement)) {
            focusRow(null);
          }
        }, 0);
      });

      row.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        const slug = row.getAttribute('data-project');
        const frame = row.querySelector('.proj-art-frame');
        const rect = frame ? frame.getBoundingClientRect() : null;
        const sourceRect = rect && rect.width > 0 && rect.height > 0
          ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
          : null;
        if (slug) {
          openProjectDetail(slug, { sourceRect });
        }
      });
    });

    if (listEl) {
      listEl.addEventListener('pointerleave', () => focusRow(null));
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (window.innerWidth > 860) return;
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            const p = PROJECTS_DATA[idx];
            if (p) setProjectsAtmosphere(p.accentRgb, '50%', '45%', 0.48);
          }
        });
      }, { root: container, threshold: 0.55 });
      rows.forEach(r => observer.observe(r));
    }
  }

  window.RIZKYBY_PROJECTS = {
    items: PROJECTS_DATA,
    resolveSlug,
    render: renderProjects,
    openDetail: openProjectDetail,
    closeDetail: closeProjectDetail,
    isDetailOpen: () => projectsDetailOpen,
    getActiveProject: () => activeProjectSlug
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderProjects);
  } else {
    renderProjects();
  }
})();
