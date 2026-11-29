import { useCallback, useEffect, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import type { SjVacancy } from '@entities/sjVacancy';

const useSjVacancies = () => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [items, setItems] = useState<SjVacancy[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const list = (await request('get', '/sj/vacancies')) as SjVacancy[];
            setItems(Array.isArray(list) ? list : []);
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [request, token]);

    useEffect(() => {
        void reload();
    }, [reload]);

    return { items, loading, error, reload };
};

export default useSjVacancies;
