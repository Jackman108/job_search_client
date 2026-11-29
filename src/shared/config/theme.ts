export const THEME_STORAGE_KEY = 'mh.theme';

export const THEMES = ['dark', 'light'] as const;

export type Theme = (typeof THEMES)[number];

/** Hunter desk: dark graphite + gold by default. */
export const DEFAULT_THEME: Theme = 'dark';

export function isTheme(value: unknown): value is Theme {
    return value === 'dark' || value === 'light';
}

export function parseTheme(raw: unknown): Theme {
    if (typeof raw === 'string' && isTheme(raw)) return raw;
    return DEFAULT_THEME;
}

export function readStoredTheme(): Theme {
    try {
        return parseTheme(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? 'null'));
    } catch {
        return DEFAULT_THEME;
    }
}

export function applyThemeToDocument(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
}
