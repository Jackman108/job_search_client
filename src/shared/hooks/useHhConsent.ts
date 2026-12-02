import { useCallback, useState } from 'react';
import { useAuthApi } from '@api';

/** POST /auth/consents/hh — L1 audit row for HH connection consent. */
export function useHhConsent() {
    const { request } = useAuthApi();
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [recorded, setRecorded] = useState(false);

    const record = useCallback(async () => {
        setSaving(true);
        setError(null);
        try {
            await request('post', '/auth/consents/hh', { acceptHh: true }, { withCredentials: true });
            setRecorded(true);
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось сохранить согласие HH');
            return false;
        } finally {
            setSaving(false);
        }
    }, [request]);

    return { record, saving, error, recorded };
}
