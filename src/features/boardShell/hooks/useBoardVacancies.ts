import { useCallback, useEffect, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import type { BoardVacancy } from '@entities/boardVacancy';

const useBoardVacancies = (apiPrefix: string | undefined) => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [items, setItems] = useState<BoardVacancy[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        if (!token || !apiPrefix) return;
        setLoading(true);
        setError(null);
        try {
            const list = (await request('get', `${apiPrefix}/vacancies`)) as BoardVacancy[];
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

export default useBoardVacancies;
