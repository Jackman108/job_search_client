import { useCallback, useEffect, useState } from 'react';
import { refreshAccessToken } from '@shared/api/refreshAccessToken';
import { getAccessTokenStatus } from '@shared/utils/tokenRefresh.utils';
import { clearPersistedAccessToken, persistAccessToken, readPersistedAccessToken } from './accessTokenStorage';
import { clearLegacyAccessTokenStorage } from './legacyAccessTokenStorage';

/**
 * Access JWT: React state + localStorage (until JWT exp, typically 24h via auth JWT_EXP).
 * On mount: hydrate from storage, then try httpOnly refresh cookie; keep storage if refresh 401.
 */
const useMemoryAccessToken = (): [string | null, (token: string | null) => void] => {
    const [token, setTokenState] = useState<string | null>(() => readPersistedAccessToken());

    const setToken = useCallback((next: string | null) => {
        clearLegacyAccessTokenStorage();
        if (next && getAccessTokenStatus(next) === 'valid') {
            persistAccessToken(next);
            setTokenState(next);
            return;
        }
        clearPersistedAccessToken();
        setTokenState(null);
    }, []);

    useEffect(() => {
        clearLegacyAccessTokenStorage();
        let cancelled = false;
        const cached = readPersistedAccessToken();
        if (cached) setTokenState(cached);

        void refreshAccessToken().then((fresh) => {
            if (cancelled) return;
            if (fresh && getAccessTokenStatus(fresh) === 'valid') {
                persistAccessToken(fresh);
                setTokenState(fresh);
                return;
            }
            // Refresh cookie missing/401: keep a still-valid persisted access JWT (day-long JWT_EXP).
            const still = readPersistedAccessToken();
            setTokenState(still);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    return [token, setToken];
};

export default useMemoryAccessToken;
