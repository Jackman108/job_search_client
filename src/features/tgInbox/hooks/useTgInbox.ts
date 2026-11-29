import { useCallback, useEffect, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import type { TgInboxMessage } from '@entities/tgMessage';

const useTgInbox = () => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [items, setItems] = useState<TgInboxMessage[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const list = (await request('get', '/tg/messages')) as TgInboxMessage[];
            setItems(Array.isArray(list) ? list : []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось загрузить TG inbox');
        } finally {
            setLoading(false);
        }
    }, [request, token]);

    useEffect(() => {
        void load();
    }, [load]);

    return { items, loading, error, reload: load };
};

export default useTgInbox;
