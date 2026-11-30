import { useCallback, useEffect, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import type { BoardFeedback } from '@entities/boardVacancy';

const useBoardFeedback = (apiPrefix: string | undefined) => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [items, setItems] = useState<BoardFeedback[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        if (!token || !apiPrefix) return;
        setLoading(true);
        setError(null);
        try {
            const list = (await request('get', `${apiPrefix}/feedback`)) as BoardFeedback[];
            setItems(Array.isArray(list) ? list : []);
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [apiPrefix, request, token]);

    useEffect(() => {
        void reload();
    }, [reload]);

    return { items, loading, error, reload };
};

export default useBoardFeedback;
