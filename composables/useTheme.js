/**
 * useTheme - Composable for dark/light theme toggling with persistent storage.
 * Persists preference in localStorage with cookie fallback so page reloads and
 * deployments always restore the user's chosen theme.
 */
(function (root) {
  'use strict';

  const THEME_KEY = 'excoba_theme_v1';
  const COOKIE_NAME = 'excoba_theme';

  function readSavedTheme() {
    try {
      const v = root.localStorage?.getItem?.(THEME_KEY);
      if (v === 'dark' || v === 'light') return v;
    } catch (_) {}
    try {
      const m = String(root.document?.cookie || '').match(/(?:^|;\s*)excoba_theme=(dark|light)(?:;|$)/);
      if (m) return m[1];
    } catch (_) {}
    return 'light';
  }

  function writeSavedTheme(mode) {
    try { root.localStorage?.setItem?.(THEME_KEY, mode); } catch (_) {}
    try {
      if (root.document && typeof root.document.cookie === 'string') {
        root.document.cookie = `${COOKIE_NAME}=${mode}; max-age=31536000; path=/; SameSite=Lax`;
      }
    } catch (_) {}
  }

  root.useTheme = () => {
    const { ref } = root.Vue;
    const initialDark = readSavedTheme() === 'dark';
    const isDarkMode = ref(initialDark);

    try { root.document?.body?.classList?.toggle?.('dark-theme', initialDark); } catch (_) {}

    const setTheme = (dark) => {
      isDarkMode.value = Boolean(dark);
      try { root.document?.body?.classList?.toggle?.('dark-theme', isDarkMode.value); } catch (_) {}
      writeSavedTheme(isDarkMode.value ? 'dark' : 'light');
    };

    const toggleTheme = () => setTheme(!isDarkMode.value);

    return { isDarkMode, setTheme, toggleTheme };
  };
})(typeof window !== 'undefined' ? window : globalThis);
