(() => {
  'use strict';

  const GITHUB_USER = 'woodochild';
  const SELF_REPO = 'hub';
  const CACHE_TTL_MS = 10 * 60 * 1000;

  const STORAGE_KEYS = {
    theme: 'woodochild_hub_theme',
    pins: 'woodochild_hub_pins_v1',
    recent: 'woodochild_hub_recent_v1',
    view: 'woodochild_hub_view_v1',
    sort: 'woodochild_hub_sort_v1',
    custom: 'woodochild_hub_custom_v1',
    hidden: 'woodochild_hub_hidden_v1',
    ghCache: 'woodochild_hub_gh_cache_v1',
  };

  const CATEGORIES = {
    all: { label: '全部' },
    work: { label: '藥事工作', tone: 'tone-work' },
    tools: { label: '生活工具', tone: 'tone-tools' },
    games: { label: '互動遊戲', tone: 'tone-games' },
    auto: { label: '新探索', tone: 'tone-auto' },
    custom: { label: '自訂', tone: 'tone-custom' },
  };

  const ICONS = {
    pill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg>`,
    translate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    pinFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>`,
    hide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
  };

  // Curated official apps (instant render without waiting for GitHub API)
  const CURATED_APPS = [
    {
      id: 'woodochild.github.io',
      repoName: 'woodochild.github.io',
      title: '藥品盤點系統',
      description: '藥局盤點與核對工作站，整合料位號查核、調劑台分區初／復盤、即時條碼掃描、AI 拍照數藥與盤點進度儀表板。',
      url: 'https://woodochild.github.io/',
      repoUrl: 'https://github.com/woodochild/woodochild.github.io',
      category: 'work',
      icon: 'pill',
      tags: ['條碼掃描', 'AI 數藥', '盤點進度'],
      pushedAt: '2026-12-15T06:45:05Z',
      source: 'curated',
    },
    {
      id: 'nvc',
      repoName: 'nvc',
      title: '藥師善意溝通・神秘客特訓',
      description: '藥師 NVC 善意溝通語音實戰特訓，支援神秘客情境錄音闖關、星等連勝機制、完考證書與管理者後台。',
      url: 'https://woodochild.github.io/nvc/',
      repoUrl: 'https://github.com/woodochild/nvc',
      category: 'work',
      icon: 'mic',
      tags: ['語音特訓', '善意溝通', '完考證書'],
      pushedAt: '2026-12-23T17:21:48Z',
      source: 'curated',
    },
    {
      id: 'calories-scanner',
      repoName: 'calories-scanner',
      title: '拍拍算熱量',
      description: '專為台灣外食族打造的 AI 飲食熱量追蹤與健康管理，支援拍照辨識、營養標示 OCR、TDEE 計算與雲端同步。',
      url: 'https://woodochild.github.io/calories-scanner/',
      repoUrl: 'https://github.com/woodochild/calories-scanner',
      category: 'tools',
      icon: 'camera',
      tags: ['AI 食物辨識', '營養標示 OCR', 'TDEE'],
      pushedAt: '2026-12-26T17:35:09Z',
      source: 'curated',
    },
    {
      id: 'jp-translator',
      repoName: 'jp-translator',
      title: '旅日隨身譯',
      description: '旅遊日語 AI 隨身翻譯工具，涵蓋拍照與餐廳菜單翻譯、雙向語音即時口譯、正常／慢速語音朗讀與大字展示。',
      url: 'https://woodochild.github.io/jp-translator/',
      repoUrl: 'https://github.com/woodochild/jp-translator',
      category: 'tools',
      icon: 'translate',
      tags: ['菜單翻譯', '雙向口譯', '語音朗讀'],
      pushedAt: '2026-12-05T15:13:41Z',
      source: 'curated',
    },
    {
      id: 'Requiem-of-the-White-Coat',
      repoName: 'Requiem-of-the-White-Coat',
      title: '白袍鎮魂曲：抗菌譜探險',
      description: 'HD-2D 藥學主題探險 RPG，暢遊 8 大器官 120 房生命聖殿、收集 15 位抗生素精靈並修煉臨床抗菌譜知識。',
      url: 'https://woodochild.github.io/Requiem-of-the-White-Coat/',
      repoUrl: 'https://github.com/woodochild/Requiem-of-the-White-Coat',
      category: 'games',
      icon: 'shield',
      tags: ['HD-2D RPG', '抗菌譜圖鑑', '15 位精靈'],
      pushedAt: '2026-12-16T17:24:45Z',
      source: 'curated',
    },
    {
      id: 'magictouch',
      repoName: 'magictouch',
      title: '奧術覺醒 6.1：元素共鳴',
      description: '3D WebAR 雙手手勢施法動作遊戲，偵測發光手勢骨架比手槍射擊、握拳格擋、揮手彈反與結印召喚隕石雨。',
      url: 'https://woodochild.github.io/magictouch/',
      repoUrl: 'https://github.com/woodochild/magictouch',
      category: 'games',
      icon: 'spark',
      tags: ['3D WebAR', '手勢施法', '元素共鳴'],
      pushedAt: '2026-12-24T18:22:43Z',
      source: 'curated',
    },
  ];

  // Application State
  const state = {
    apps: CURATED_APPS.map((a) => ({ ...a })),
    discoveredApps: [],
    customApps: loadJSON(STORAGE_KEYS.custom, []),
    pins: new Set(loadJSON(STORAGE_KEYS.pins, [])),
    recent: loadJSON(STORAGE_KEYS.recent, {}),
    hidden: new Set(loadJSON(STORAGE_KEYS.hidden, [])),
    category: 'all',
    search: '',
    sort: localStorage.getItem(STORAGE_KEYS.sort) || 'pinned',
    view: localStorage.getItem(STORAGE_KEYS.view) || 'grid',
    lastSyncedAt: null,
    syncState: 'idle', // idle | loading | synced | error
    visibleList: [],
  };

  // DOM References
  const el = {
    toolbarWrap: document.getElementById('toolbar-wrap'),
    searchBox: document.getElementById('search-box'),
    searchInput: document.getElementById('input-search'),
    clearSearchBtn: document.getElementById('btn-clear-search'),
    sortSelect: document.getElementById('select-sort'),
    viewGridBtn: document.getElementById('btn-view-grid'),
    viewListBtn: document.getElementById('btn-view-list'),
    categoryTabs: document.getElementById('category-tabs'),
    syncStatus: document.getElementById('sync-status'),
    syncBtn: document.getElementById('btn-sync-github'),
    themeBtn: document.getElementById('btn-toggle-theme'),
    iconSun: document.getElementById('icon-theme-sun'),
    iconMoon: document.getElementById('icon-theme-moon'),
    pinnedSection: document.getElementById('pinned-section'),
    pinnedStrip: document.getElementById('pinned-strip'),
    allAppsHeading: document.getElementById('all-apps-heading'),
    resultsSummary: document.getElementById('results-summary'),
    appsGrid: document.getElementById('apps-grid'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('btn-reset-filters'),
    hiddenNotice: document.getElementById('hidden-notice'),
    hiddenNoticeText: document.getElementById('hidden-notice-text'),
    restoreHiddenBtn: document.getElementById('btn-restore-hidden'),
    addShortcutBtn: document.getElementById('btn-add-shortcut'),
    modal: document.getElementById('shortcut-modal'),
    modalTitle: document.getElementById('modal-title'),
    closeModalBtn: document.getElementById('btn-close-modal'),
    cancelModalBtn: document.getElementById('btn-cancel-modal'),
    deleteShortcutBtn: document.getElementById('btn-delete-shortcut'),
    shortcutForm: document.getElementById('form-shortcut'),
    fieldId: document.getElementById('field-id'),
    fieldTitle: document.getElementById('field-title'),
    fieldUrl: document.getElementById('field-url'),
    fieldCategory: document.getElementById('field-category'),
    fieldDesc: document.getElementById('field-desc'),
    fieldTags: document.getElementById('field-tags'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;

  // =========================================================================
  // Helpers
  // =========================================================================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeHttpUrl(url) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function formatRepoTitle(name) {
    return name
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function formatDate(iso) {
    if (!iso) return '自訂捷徑';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}/${m}/${day}`;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2400);
  }

  function getAllActiveApps() {
    const merged = [
      ...state.apps,
      ...state.discoveredApps.filter((a) => !state.hidden.has(a.id)),
      ...state.customApps,
    ];
    return merged;
  }

  function getToneClass(category) {
    return (CATEGORIES[category] && CATEGORIES[category].tone) || 'tone-custom';
  }

  function getCategoryLabel(category) {
    return (CATEGORIES[category] && CATEGORIES[category].label) || '自訂';
  }

  // =========================================================================
  // Theme Handling
  // =========================================================================
  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    el.iconSun.toggleAttribute('hidden', !isDark);
    el.iconMoon.toggleAttribute('hidden', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#121315' : '#0F766E');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {}
    syncThemeIcons();
  }

  // =========================================================================
  // GitHub Auto-Discovery & Metadata Sync
  // =========================================================================
  function applyGitHubRepos(repos) {
    if (!Array.isArray(repos)) return;
    const curatedMap = new Map(state.apps.map((a) => [a.repoName.toLowerCase(), a]));
    const discovered = [];

    for (const repo of repos) {
      if (!repo || repo.archived || repo.private) continue;
      const lowerName = String(repo.name || '').toLowerCase();
      if (!lowerName || lowerName === SELF_REPO) continue;

      if (curatedMap.has(lowerName)) {
        const entry = curatedMap.get(lowerName);
        if (repo.pushed_at) entry.pushedAt = repo.pushed_at;
        continue;
      }

      if (repo.has_pages) {
        const homepage = repo.homepage && isSafeHttpUrl(repo.homepage) ? repo.homepage : null;
        const defaultPagesUrl = `https://${GITHUB_USER}.github.io/${encodeURIComponent(repo.name)}/`;
        discovered.push({
          id: `gh:${repo.name}`,
          repoName: repo.name,
          title: formatRepoTitle(repo.name),
          description: repo.description || '從 GitHub Pages 自動探索到的新網頁應用，點擊即可直接開啟使用。',
          url: homepage || defaultPagesUrl,
          repoUrl: isSafeHttpUrl(repo.html_url) ? repo.html_url : `https://github.com/${GITHUB_USER}/${repo.name}`,
          category: 'auto',
          icon: 'globe',
          tags: [repo.language || 'GitHub Pages', '自動探索'],
          pushedAt: repo.pushed_at || repo.updated_at || '',
          source: 'discovered',
        });
      }
    }

    state.discoveredApps = discovered;
  }

  async function syncFromGitHub({ force = false } = {}) {
    if (!force) {
      const cached = loadJSON(STORAGE_KEYS.ghCache, null);
      if (cached && Array.isArray(cached.repos) && Date.now() - cached.ts < CACHE_TTL_MS) {
        applyGitHubRepos(cached.repos);
        state.lastSyncedAt = cached.ts;
        state.syncState = 'synced';
        render();
        return;
      }
    }

    state.syncState = 'loading';
    el.syncBtn.classList.add('is-loading');
    renderSyncStatus();

    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const repos = await res.json();
      applyGitHubRepos(repos);
      state.lastSyncedAt = Date.now();
      state.syncState = 'synced';
      saveJSON(STORAGE_KEYS.ghCache, { ts: state.lastSyncedAt, repos });
      if (force) {
        const extra = state.discoveredApps.length;
        showToast(extra > 0 ? `同步完成，偵測到 ${extra} 個新專案` : '已與 GitHub 同步完成');
      }
    } catch {
      state.syncState = 'error';
      if (force) {
        showToast('目前無法連線 GitHub API，已顯示內建清單');
      }
    } finally {
      el.syncBtn.classList.remove('is-loading');
      render();
    }
  }

  function renderSyncStatus() {
    if (state.syncState === 'loading') {
      el.syncStatus.textContent = '正在同步 GitHub…';
      return;
    }
    const total = getAllActiveApps().length;
    if (state.syncState === 'synced') {
      const extraCount = state.discoveredApps.filter((a) => !state.hidden.has(a.id)).length;
      el.syncStatus.textContent =
        extraCount > 0
          ? `已同步 GitHub · 共 ${total} 個應用（含 ${extraCount} 個自動探索）`
          : `已同步 GitHub · 共 ${total} 個應用`;
    } else if (state.syncState === 'error') {
      el.syncStatus.textContent = `離線清單 · 共 ${total} 個應用`;
    } else {
      el.syncStatus.textContent = `共 ${total} 個應用`;
    }
  }

  // =========================================================================
  // Filtering & Sorting
  // =========================================================================
  function getFilteredApps() {
    const query = state.search.trim().toLowerCase();
    let list = getAllActiveApps();

    if (state.category !== 'all') {
      list = list.filter((app) => app.category === state.category);
    }

    if (query) {
      list = list.filter((app) => {
        const haystack = [
          app.title,
          app.description,
          app.repoName || '',
          getCategoryLabel(app.category),
          ...(app.tags || []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      });
    }

    const sorted = [...list].sort((a, b) => {
      if (state.sort === 'pinned') {
        const pinDiff = Number(state.pins.has(b.id)) - Number(state.pins.has(a.id));
        if (pinDiff !== 0) return pinDiff;
        const recentDiff = (state.recent[b.id] || 0) - (state.recent[a.id] || 0);
        if (recentDiff !== 0) return recentDiff;
        return new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0);
      }
      if (state.sort === 'recent') {
        const recentDiff = (state.recent[b.id] || 0) - (state.recent[a.id] || 0);
        if (recentDiff !== 0) return recentDiff;
        return new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0);
      }
      if (state.sort === 'updated') {
        return new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0);
      }
      if (state.sort === 'name') {
        return a.title.localeCompare(b.title, 'zh-Hant');
      }
      return 0;
    });

    return sorted;
  }

  // =========================================================================
  // Rendering
  // =========================================================================
  function renderCategoryTabs() {
    const allApps = getAllActiveApps();
    const counts = { all: allApps.length, work: 0, tools: 0, games: 0, auto: 0, custom: 0 };
    for (const app of allApps) {
      if (counts[app.category] !== undefined) counts[app.category] += 1;
    }

    const keys = ['all', 'work', 'tools', 'games'];
    if (counts.auto > 0) keys.push('auto');
    if (counts.custom > 0) keys.push('custom');

    if (!keys.includes(state.category)) {
      state.category = 'all';
    }

    el.categoryTabs.innerHTML = keys
      .map((key) => {
        const active = state.category === key;
        return `
          <button
            type="button"
            role="tab"
            class="cat-tab"
            data-category="${key}"
            aria-selected="${active}"
          >
            <span>${escapeHTML(CATEGORIES[key].label)}</span>
            <span class="cat-count">${counts[key]}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderPinnedStrip() {
    const allApps = getAllActiveApps();
    const pinnedApps = allApps.filter((a) => state.pins.has(a.id));

    if (pinnedApps.length === 0 || state.search.trim() !== '') {
      el.pinnedSection.hidden = true;
      return;
    }

    el.pinnedSection.hidden = false;
    el.pinnedStrip.innerHTML = pinnedApps
      .map((app) => {
        const iconSvg = ICONS[app.icon] || ICONS.globe;
        return `
          <a
            href="${escapeHTML(app.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="pinned-chip"
            data-launch-id="${escapeHTML(app.id)}"
          >
            <span class="pinned-chip-icon ${getToneClass(app.category)}" aria-hidden="true">${iconSvg}</span>
            <span class="pinned-chip-name">${escapeHTML(app.title)}</span>
            <span class="pinned-chip-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </a>
        `;
      })
      .join('');
  }

  function buildCardActionButtons(app, isPinned) {
    const pinBtn = `
      <button
        type="button"
        class="card-icon-btn ${isPinned ? 'is-pinned' : ''}"
        data-action="pin"
        data-id="${escapeHTML(app.id)}"
        aria-label="${isPinned ? '取消釘選' : '釘選常用'}"
        title="${isPinned ? '取消釘選' : '釘選到上方快速列'}"
      >
        ${isPinned ? ICONS.pinFilled : ICONS.pin}
      </button>
    `;

    let extraBtn = '';
    if (app.source === 'custom') {
      extraBtn = `
        <button
          type="button"
          class="card-icon-btn"
          data-action="edit"
          data-id="${escapeHTML(app.id)}"
          aria-label="編輯自訂捷徑"
          title="編輯自訂捷徑"
        >
          ${ICONS.edit}
        </button>
      `;
    } else if (app.repoUrl) {
      extraBtn = `
        <a
          href="${escapeHTML(app.repoUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="card-icon-btn"
          data-stop-card="true"
          aria-label="查看 GitHub 原始碼"
          title="查看 GitHub 原始碼"
        >
          ${ICONS.github}
        </a>
      `;
    }

    const hideBtn =
      app.source === 'discovered'
        ? `
      <button
        type="button"
        class="card-icon-btn"
        data-action="hide"
        data-id="${escapeHTML(app.id)}"
        aria-label="隱藏此自動探索專案"
        title="從工作台隱藏"
      >
        ${ICONS.hide}
      </button>
    `
        : '';

    return pinBtn + extraBtn + hideBtn;
  }

  function renderApps() {
    const list = getFilteredApps();
    state.visibleList = list;

    el.appsGrid.classList.toggle('is-list', state.view === 'list');
    el.viewGridBtn.setAttribute('aria-pressed', String(state.view === 'grid'));
    el.viewListBtn.setAttribute('aria-pressed', String(state.view === 'list'));

    const headingText =
      state.category === 'all' ? '全部應用' : CATEGORIES[state.category]?.label || '應用列表';
    el.allAppsHeading.textContent = headingText;
    el.resultsSummary.textContent = state.search.trim()
      ? `找到 ${list.length} 個符合項目`
      : `共 ${list.length} 個項目`;

    if (list.length === 0) {
      el.appsGrid.innerHTML = '';
      el.emptyState.hidden = false;
    } else {
      el.emptyState.hidden = true;
      el.appsGrid.innerHTML = list
        .map((app, index) => {
          const isPinned = state.pins.has(app.id);
          const iconSvg = ICONS[app.icon] || ICONS.globe;
          const actionsHtml = buildCardActionButtons(app, isPinned);
          const shortcutHint = index < 9 ? `<span class="card-shortcut" title="按鍵盤 ${index + 1} 快速開啟">#${index + 1}</span>` : '';
          const newBadge = app.source === 'discovered' ? `<span class="badge-new">新偵測</span>` : '';
          const tagsHtml = (app.tags || [])
            .slice(0, 3)
            .map((tag) => `<span class="tag-chip">${escapeHTML(tag)}</span>`)
            .join('');
          const updatedLabel = app.pushedAt ? `更新 ${formatDate(app.pushedAt)}` : '個人自訂捷徑';

          return `
            <article
              class="app-card"
              style="animation-delay: ${Math.min(index * 35, 210)}ms"
              data-card-url="${escapeHTML(app.url)}"
              data-card-id="${escapeHTML(app.id)}"
              tabindex="0"
              role="link"
              aria-label="開啟 ${escapeHTML(app.title)}"
            >
              <div class="card-top">
                <div class="card-identity">
                  <span class="app-emblem ${getToneClass(app.category)}" aria-hidden="true">${iconSvg}</span>
                  <div class="card-meta-badges">
                    <span class="cat-label">${escapeHTML(getCategoryLabel(app.category))}</span>
                    ${newBadge}
                  </div>
                </div>
                <div class="card-actions">${actionsHtml}</div>
              </div>

              <div class="card-body">
                <div class="card-title-row">
                  <h3 class="card-title">${escapeHTML(app.title)}</h3>
                  ${shortcutHint}
                </div>
                <p class="card-desc">${escapeHTML(app.description)}</p>
                ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ''}
              </div>

              <div class="card-footer">
                <span class="card-updated">${escapeHTML(updatedLabel)}</span>
                <div class="list-actions">${actionsHtml}</div>
                <span class="card-launch">
                  <span>開啟應用</span>
                  ${ICONS.arrowUpRight}
                </span>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // Hidden auto-discovered repos notice
    const hiddenCount = state.discoveredApps.filter((a) => state.hidden.has(a.id)).length;
    if (hiddenCount > 0) {
      el.hiddenNotice.hidden = false;
      el.hiddenNoticeText.textContent = `已隱藏 ${hiddenCount} 個自動探索到的 GitHub Pages 專案。`;
    } else {
      el.hiddenNotice.hidden = true;
    }
  }

  function render() {
    renderCategoryTabs();
    renderSyncStatus();
    renderPinnedStrip();
    renderApps();
  }

  // =========================================================================
  // Actions
  // =========================================================================
  function launchApp(appId, url) {
    if (!isSafeHttpUrl(url)) return;
    state.recent[appId] = Date.now();
    saveJSON(STORAGE_KEYS.recent, state.recent);
    window.open(url, '_blank', 'noopener,noreferrer');
    if (state.sort === 'recent' || state.sort === 'pinned') {
      render();
    }
  }

  function togglePin(appId) {
    if (state.pins.has(appId)) {
      state.pins.delete(appId);
      showToast('已取消釘選');
    } else {
      state.pins.add(appId);
      showToast('已釘選到上方常用列');
    }
    saveJSON(STORAGE_KEYS.pins, [...state.pins]);
    render();
  }

  function hideDiscoveredApp(appId) {
    state.hidden.add(appId);
    state.pins.delete(appId);
    saveJSON(STORAGE_KEYS.hidden, [...state.hidden]);
    saveJSON(STORAGE_KEYS.pins, [...state.pins]);
    showToast('已隱藏該專案，可隨時從底部恢復');
    render();
  }

  function restoreHiddenApps() {
    state.hidden.clear();
    saveJSON(STORAGE_KEYS.hidden, []);
    showToast('已恢復所有自動探索專案');
    render();
  }

  // =========================================================================
  // Custom Shortcut Modal
  // =========================================================================
  function openShortcutModal(editId = null) {
    if (editId) {
      const target = state.customApps.find((a) => a.id === editId);
      if (!target) return;
      el.modalTitle.textContent = '編輯自訂捷徑';
      el.fieldId.value = target.id;
      el.fieldTitle.value = target.title;
      el.fieldUrl.value = target.url;
      el.fieldCategory.value = target.category || 'custom';
      el.fieldDesc.value = target.description || '';
      el.fieldTags.value = (target.tags || []).join(', ');
      el.deleteShortcutBtn.hidden = false;
    } else {
      el.modalTitle.textContent = '新增自訂捷徑';
      el.shortcutForm.reset();
      el.fieldId.value = '';
      el.fieldCategory.value = 'custom';
      el.deleteShortcutBtn.hidden = true;
    }

    el.modal.hidden = false;
    requestAnimationFrame(() => {
      el.modal.classList.add('is-open');
      el.fieldTitle.focus();
    });
  }

  function closeShortcutModal() {
    el.modal.classList.remove('is-open');
    setTimeout(() => {
      el.modal.hidden = true;
    }, 200);
  }

  function handleShortcutSubmit(event) {
    event.preventDefault();
    const title = el.fieldTitle.value.trim();
    const rawUrl = el.fieldUrl.value.trim();
    if (!title || !isSafeHttpUrl(rawUrl)) {
      showToast('請輸入有效的名稱與 https:// 網址');
      return;
    }

    const tags = el.fieldTags.value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    const existingId = el.fieldId.value;
    const payload = {
      id: existingId || `custom:${Date.now()}`,
      title,
      url: rawUrl,
      category: el.fieldCategory.value || 'custom',
      description: el.fieldDesc.value.trim() || '個人新增的常用網頁捷徑。',
      icon: 'link',
      tags: tags.length > 0 ? tags : ['自訂捷徑'],
      pushedAt: '',
      source: 'custom',
    };

    if (existingId) {
      state.customApps = state.customApps.map((item) => (item.id === existingId ? payload : item));
      showToast('已更新自訂捷徑');
    } else {
      state.customApps.unshift(payload);
      showToast('已新增自訂捷徑');
    }

    saveJSON(STORAGE_KEYS.custom, state.customApps);
    closeShortcutModal();
    render();
  }

  function deleteCurrentShortcut() {
    const id = el.fieldId.value;
    if (!id) return;
    state.customApps = state.customApps.filter((item) => item.id !== id);
    state.pins.delete(id);
    saveJSON(STORAGE_KEYS.custom, state.customApps);
    saveJSON(STORAGE_KEYS.pins, [...state.pins]);
    closeShortcutModal();
    showToast('已刪除自訂捷徑');
    render();
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    el.themeBtn.addEventListener('click', toggleTheme);
    el.syncBtn.addEventListener('click', () => syncFromGitHub({ force: true }));
    el.addShortcutBtn.addEventListener('click', () => openShortcutModal());

    // Search
    el.searchInput.addEventListener('input', () => {
      state.search = el.searchInput.value;
      el.searchBox.classList.toggle('has-value', state.search.length > 0);
      render();
    });

    el.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && state.visibleList.length > 0) {
        e.preventDefault();
        const first = state.visibleList[0];
        launchApp(first.id, first.url);
      }
    });

    el.clearSearchBtn.addEventListener('click', () => {
      state.search = '';
      el.searchInput.value = '';
      el.searchBox.classList.remove('has-value');
      el.searchInput.focus();
      render();
    });

    // Sort & View
    el.sortSelect.value = state.sort;
    el.sortSelect.addEventListener('change', () => {
      state.sort = el.sortSelect.value;
      try {
        localStorage.setItem(STORAGE_KEYS.sort, state.sort);
      } catch {}
      render();
    });

    el.viewGridBtn.addEventListener('click', () => {
      state.view = 'grid';
      try {
        localStorage.setItem(STORAGE_KEYS.view, 'grid');
      } catch {}
      renderApps();
    });

    el.viewListBtn.addEventListener('click', () => {
      state.view = 'list';
      try {
        localStorage.setItem(STORAGE_KEYS.view, 'list');
      } catch {}
      renderApps();
    });

    // Category Tabs
    el.categoryTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.getAttribute('data-category');
      render();
    });

    // Reset Filters
    el.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.search = '';
      el.searchInput.value = '';
      el.searchBox.classList.remove('has-value');
      render();
    });

    // Restore hidden
    el.restoreHiddenBtn.addEventListener('click', restoreHiddenApps);

    // Pinned Strip click tracking
    el.pinnedStrip.addEventListener('click', (e) => {
      const link = e.target.closest('[data-launch-id]');
      if (!link) return;
      const id = link.getAttribute('data-launch-id');
      state.recent[id] = Date.now();
      saveJSON(STORAGE_KEYS.recent, state.recent);
    });

    // App Cards click & keyboard
    el.appsGrid.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const action = actionBtn.getAttribute('data-action');
        const id = actionBtn.getAttribute('data-id');
        if (action === 'pin') togglePin(id);
        if (action === 'edit') openShortcutModal(id);
        if (action === 'hide') hideDiscoveredApp(id);
        return;
      }

      if (e.target.closest('[data-stop-card]')) {
        e.stopPropagation();
        return;
      }

      const card = e.target.closest('.app-card');
      if (!card) return;
      launchApp(card.getAttribute('data-card-id'), card.getAttribute('data-card-url'));
    });

    el.appsGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.app-card');
      if (!card || e.target !== card) return;
      e.preventDefault();
      launchApp(card.getAttribute('data-card-id'), card.getAttribute('data-card-url'));
    });

    // Modal events
    el.closeModalBtn.addEventListener('click', closeShortcutModal);
    el.cancelModalBtn.addEventListener('click', closeShortcutModal);
    el.deleteShortcutBtn.addEventListener('click', deleteCurrentShortcut);
    el.shortcutForm.addEventListener('submit', handleShortcutSubmit);
    el.modal.addEventListener('click', (e) => {
      if (e.target === el.modal) closeShortcutModal();
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (!el.modal.hidden) {
        if (e.key === 'Escape') closeShortcutModal();
        return;
      }

      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === '/' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        el.searchInput.focus();
        el.searchInput.select();
        return;
      }

      if (e.key === 'Escape' && document.activeElement === el.searchInput) {
        if (state.search) {
          state.search = '';
          el.searchInput.value = '';
          el.searchBox.classList.remove('has-value');
          render();
        } else {
          el.searchInput.blur();
        }
        return;
      }

      if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && /^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (state.visibleList[idx]) {
          e.preventDefault();
          launchApp(state.visibleList[idx].id, state.visibleList[idx].url);
        }
      }
    });

    // Sticky toolbar border shadow on scroll
    window.addEventListener(
      'scroll',
      () => {
        el.toolbarWrap.classList.toggle('is-stuck', window.scrollY > 24);
      },
      { passive: true }
    );
  }

  // =========================================================================
  // Init
  // =========================================================================
  syncThemeIcons();
  bindEvents();
  render();
  syncFromGitHub();
})();
