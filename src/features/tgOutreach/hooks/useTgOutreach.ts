import { useCallback, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import type { TgOutreachDraft } from '@entities/tgOutreach';

type MutateRes = { draft: TgOutreachDraft; mailtoUrl?: string; mode?: string; message?: string };

const useTgOutreach = () => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [items, setItems] = useState<TgOutreachDraft[]>([]);
    const [loading, setLoading] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const list = (await request('get', '/tg/outreach')) as TgOutreachDraft[];
            setItems(Array.isArray(list) ? list : []);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load outreach');
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [request, token]);

    const createFromMessages = useCallback(
        async (messageIds?: string[]) => {
            if (!token) return;
            setBusy(true);
            setError(null);
            try {
                await request('post', '/tg/outreach/drafts', messageIds?.length ? { messageIds } : {});
                await reload();
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Failed to create drafts');
            } finally {
                setBusy(false);
            }
        },
        [request, token, reload],
    );

    const approve = useCallback(
        async (id: string) => {
            if (!token) return;
            setBusy(true);
            setError(null);
            try {
                await request('post', `/tg/outreach/drafts/${id}/approve`);
                await reload();
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Approve failed');
            } finally {
                setBusy(false);
            }
        },
        [request, token, reload],
    );

    const send = useCallback(
        async (id: string) => {
            if (!token) return;
            setBusy(true);
            setError(null);
            try {
                const res = (await request('post', `/tg/outreach/drafts/${id}/send`)) as MutateRes;
                if (res.mailtoUrl) {
                    window.open(res.mailtoUrl, '_blank');
                }
                await reload();
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Send failed');
            } finally {
                setBusy(false);
            }
        },
        [request, token, reload],
    );

    return { items, loading, busy, error, reload, createFromMessages, approve, send };
};

export default useTgOutreach;
