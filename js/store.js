(function (PP) {
  const STORAGE_KEY = 'thaco_thanhhoa_portal_v4';
  const THEME_KEY = 'thaco_thanhhoa_theme_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeNewCatalogSops(parsed, defSops) {
    if (!Array.isArray(parsed.sops)) return clone(defSops);
    const catalogVer = PP.SOPS_CATALOG_VERSION || '';
    if (!catalogVer || parsed.sopsCatalogVersion === catalogVer) return parsed.sops;
    const existingIds = new Set(parsed.sops.map((s) => s && s.id));
    const additions = (defSops || []).filter((s) => s && !existingIds.has(s.id));
    return additions.length ? [...parsed.sops, ...clone(additions)] : parsed.sops;
  }

  function loadData() {
    const def = PP.DEFAULT_DATA;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = clone(def);
        if (PP.SOPS_CATALOG_VERSION) fresh.sopsCatalogVersion = PP.SOPS_CATALOG_VERSION;
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const isTrackingCurrent =
        parsed.tracking &&
        parsed.tracking.dataVersion &&
        def.tracking?.dataVersion &&
        parsed.tracking.dataVersion === def.tracking.dataVersion;
      return {
        meta: { ...clone(def.meta), ...(parsed.meta || {}) },
        advisories: Array.isArray(parsed.advisories) ? parsed.advisories : clone(def.advisories),
        plans: Array.isArray(parsed.plans) ? parsed.plans : clone(def.plans),
        sops: mergeNewCatalogSops(parsed, def.sops),
        sopsCatalogVersion: PP.SOPS_CATALOG_VERSION || parsed.sopsCatalogVersion || '',
        tracking: isTrackingCurrent ? parsed.tracking : clone(def.tracking),
        org: parsed.org ? parsed.org : clone(def.org),
        digital: parsed.digital ? parsed.digital : clone(def.digital),
      };
    } catch {
      return clone(def);
    }
  }

  function saveData(data) {
    if (PP.SOPS_CATALOG_VERSION) {
      data.sopsCatalogVersion = PP.SOPS_CATALOG_VERSION;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
    return clone(PP.DEFAULT_DATA);
  }

  function loadTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  }

  function saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }

  PP.store = { loadData, saveData, resetData, loadTheme, saveTheme };
})((window.PP = window.PP || {}));
