import { useCallback, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { pollHhJobUntilSettled } from '@shared/utils/pollHhJob';

type Queued = { jobId: string };

/** Queue site feedback refresh job and reload when settled. */
const useBoardFeedbackRefresh = (refreshPath: string | undefined, onDone?: () => void | Promise<void>) => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastEvent, setLastEvent] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        if (!token || !refreshPath) return;
        setBusy(true);
        setError(null);
        setLastEvent(null);
        try {
            const res = (await request('post', refreshPath, {})) as Queued;
            const id = res?.jobId;
            if (!id) throw new Error(`No jobId from ${refreshPath}`);
            const final = await pollHhJobUntilSettled(request, id, {
                onUpdate: (job) => setLastEvent(job.lastEvent || null),
            });
            setLastEvent(final.lastEvent || null);
            await onDone?.();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Feedback refresh failed');
        } finally {
            setBusy(false);
        }
    }, [onDone, refreshPath, request, token]);

    return { refresh, busy, error, lastEvent, canRefresh: Boolean(refreshPath) };
};

export default useBoardFeedbackRefresh;
