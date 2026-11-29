import { useCallback, useEffect, useState } from 'react';
import { refreshAccessToken } from '@shared/api/refreshAccessToken';
import { getAccessTokenStatus } from '@shared/utils/tokenRefresh.utils';
import { clearLegacyAccessTokenStorage } from './legacyAccessTokenStorage';

/**
 * Access JWT lives in React memory only. Session continuity = httpOnly `refreshtoken` cookie
 * via GET /auth/refresh-tokens (see refreshAccessToken).
 */
const useMemoryAccessToken = (): [string | null, (token: string | null) => void] => {
    const [token, setTokenState] = useState<string | null>(null);

    const setToken = useCallback((next: string | null) => {
        clearLegacyAccessTokenStorage();
        setTokenState(next);
    }, []);

    useEffect(() => {
        clearLegacyAccessTokenStorage();
        let cancelled = false;
        void refreshAccessToken().then((fresh) => {
            if (cancelled) return;
            setTokenState(fresh && getAccessTokenStatus(fresh) === 'valid' ? fresh : null);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    return [token, setToken];
};

export default useMemoryAccessToken;
