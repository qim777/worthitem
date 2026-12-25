(() => {
  'use strict';

  const REPO = 'qim777/worthitem';
  const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
  const FALLBACK_VERSION = 'v1.31.0';
  const CACHE_KEY = 'worthit-latest-release-v1';
  const CACHE_TTL_MS = 10 * 60 * 1000;

  // ── 1. Color Scheme Toggle (Modern Web Guidance two-state override) ──
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredScheme() {
    try {
      const v = localStorage.getItem('color-scheme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch {
      return null;
    }
  }

  function applyScheme(value) {
    if (!schemeMeta) return;
    schemeMeta.content = value || 'light dark';
  }

  function toggleScheme() {
    const system = darkQuery.matches ? 'dark' : 'light';
    const current = getStoredScheme() || system;
    const target = current === 'dark' ? 'light' : 'dark';
    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        applyScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', toggleScheme);
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') {
      applyScheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
    }
  });

  // ── 2. Bilingual Switcher (zh-CN / en) ───────────────────────────────
  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'en' || paramLang === 'zh') return paramLang;
    try {
      const saved = localStorage.getItem('worthit-lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {
      // ignore storage failure
    }
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = getInitialLang();

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
      el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
    });
    document.querySelectorAll('[data-lang-block]').forEach((el) => {
      el.hidden = el.dataset.langBlock !== lang;
    });
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.textContent = lang === 'zh' ? 'EN' : '中文';
      btn.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换为中文');
    });
    try {
      localStorage.setItem('worthit-lang', lang);
    } catch {
      // ignore storage failure
    }
    updateHeroCtaCopy();
  }

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));
  });

  // ── 3. OS Detection + Cached / Fallback GitHub Releases Sync ─────────
  const ua = navigator.userAgent || '';
  const detectedOS = /Android/i.test(ua)
    ? 'android'
    : /Windows/i.test(ua)
      ? 'windows'
      : 'other';

  let latestRelease = null;

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function findAsset(assets, matcher) {
    return (assets || []).find((a) => matcher(a.name || ''));
  }

  function readCachedRelease() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.savedAt !== 'number' || !parsed.data) return null;
      if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch {
      return null;
    }
  }

  function writeCachedRelease(data) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {
      // ignore storage quota errors
    }
  }

  function updateHeroCtaCopy() {
    const primaryBtn = document.getElementById('hero-primary-dl');
    if (!primaryBtn) return;

    const assets = latestRelease?.assets || [];
    const arm64 = findAsset(assets, (n) => /arm64-v8a.*\.apk$/i.test(n));
    const winZip = findAsset(assets, (n) => /windows.*\.zip$/i.test(n));

    if (detectedOS === 'android') {
      primaryBtn.href = arm64 ? arm64.browser_download_url : '#download';
      primaryBtn.textContent =
        currentLang === 'zh' ? '下载 Android 版 (arm64)' : 'Download for Android';
    } else if (detectedOS === 'windows') {
      primaryBtn.href = winZip ? winZip.browser_download_url : '#download';
      primaryBtn.textContent =
        currentLang === 'zh' ? '下载 Windows 便携版 (.zip)' : 'Download for Windows';
    } else {
      primaryBtn.href = '#download';
      primaryBtn.textContent = currentLang === 'zh' ? '立即免费下载' : 'Download Free';
    }

    const androidPanel = document.getElementById('panel-android');
    const winPanel = document.getElementById('panel-windows');
    if (androidPanel && winPanel) {
      androidPanel.classList.toggle('recommended', detectedOS !== 'windows');
      winPanel.classList.toggle('recommended', detectedOS === 'windows');
    }
  }

  function hydrateDownloadCards(release) {
    if (!release) return;
    latestRelease = release;

    const tag = release?.tag_name || FALLBACK_VERSION;
    const versionLabel = tag.startsWith('v') ? tag : `v${tag}`;
    const published = release?.published_at
      ? new Date(release.published_at).toISOString().slice(0, 10)
      : '';

    document.querySelectorAll('[data-release-version]').forEach((el) => {
      el.textContent = versionLabel;
    });
    const dateEl = document.getElementById('release-date');
    if (dateEl && published) {
      dateEl.textContent = published;
    }

    const assets = release?.assets || [];
    const bindings = [
      { id: 'dl-arm64', match: (n) => /arm64-v8a.*\.apk$/i.test(n) },
      { id: 'dl-universal', match: (n) => /^app-(global|china)-release\.apk$/i.test(n) },
      { id: 'dl-v7a', match: (n) => /armeabi-v7a.*\.apk$/i.test(n) },
      { id: 'dl-x64', match: (n) => /x86_64.*\.apk$/i.test(n) },
      { id: 'dl-win', match: (n) => /windows.*\.zip$/i.test(n) },
    ];

    for (const b of bindings) {
      const link = document.getElementById(b.id);
      if (!link) continue;
      const found = findAsset(assets, b.match);
      if (found) {
        link.href = found.browser_download_url;
        const sizeEl = link.querySelector('[data-asset-size]');
        if (sizeEl) {
          sizeEl.textContent = `${found.name} · ${formatBytes(found.size)}`;
        }
      } else {
        link.href = release?.html_url || RELEASES_PAGE;
      }
    }

    updateHeroCtaCopy();
  }

  async function fetchStaticFallback() {
    try {
      const resp = await fetch('latest.json', { priority: 'low' });
      if (!resp.ok) return null;
      return await resp.json();
    } catch {
      return null;
    }
  }

  async function fetchLatestRelease() {
    if (!document.getElementById('download')) return;

    const cached = readCachedRelease();
    if (cached) {
      hydrateDownloadCards(cached);
      return;
    }

    const staticFallback = await fetchStaticFallback();
    if (staticFallback) {
      hydrateDownloadCards(staticFallback);
    }

    try {
      const resp = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
        priority: 'low',
      });
      if (!resp.ok) return;
      const live = await resp.json();
      if (live && live.tag_name) {
        writeCachedRelease(live);
        hydrateDownloadCards(live);
      }
    } catch {
      // Keep cached / static latest.json / static HTML direct links silently
    }
  }

  applyLang(currentLang);
  fetchLatestRelease();
})();
