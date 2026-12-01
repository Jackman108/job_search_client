import { DEFAULT_THEME, isTheme, parseTheme } from './theme';

describe('theme', () => {
    it('defaults to dark hunter theme', () => {
        expect(DEFAULT_THEME).toBe('dark');
        expect(parseTheme(null)).toBe('dark');
        expect(parseTheme('nope')).toBe('dark');
    });

    it('accepts only dark|light', () => {
        expect(isTheme('dark')).toBe(true);
        expect(isTheme('light')).toBe(true);
        expect(isTheme('system')).toBe(false);
        expect(parseTheme('light')).toBe('light');
    });
});
