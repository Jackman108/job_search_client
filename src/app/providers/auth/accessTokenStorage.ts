import { getAccessTokenStatus } from '@shared/utils/tokenRefresh.utils';

/** Persisted access JWT (survives reload). Lifetime = JWT `exp` (auth JWT_EXP, default 24h). */
const ACCESS_TOKEN_KEY = 'mh_access_token';

export function readPersistedAccessToken(): string | null {
    try {
        const raw = localStorage.getItem(ACCESS_TOKEN_KEY);
        if (!raw) return null;
        return getAccessTokenStatus(raw) === 'valid' ? raw : null;
    } catch {
        return null;
    }
}

export function persistAccessToken(token: string | null): void {
    try {
        if (!token || getAccessTokenStatus(token) !== 'valid') {
            localStorage.removeItem(ACCESS_TOKEN_KEY);
            return;
        }
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
    } catch {
        /* private mode / quota */
    }
}

export function clearPersistedAccessToken(): void {
    try {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
    } catch {
        /* ignore */
    }
}
