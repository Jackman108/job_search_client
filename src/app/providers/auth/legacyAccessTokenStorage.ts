const LEGACY_LS_KEY = 'token';

/** Drop XSS-reachable access JWT left by older AuthProvider builds. */
export function clearLegacyAccessTokenStorage(): void {
    try {
        localStorage.removeItem(LEGACY_LS_KEY);
    } catch {
        /* private mode / quota */
    }
}
