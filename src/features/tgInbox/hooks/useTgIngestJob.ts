import { useCallback, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { pollHhJobUntilSettled } from '@shared/utils/pollHhJob';

type Queued = { jobId: string; mode?: string; message?: string };

const useTgIngestJob = () => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [jobId, setJobId] = useState<string | null>(null);
    const [status, setStatus] = useState<string | null>(null);
    const [lastEvent, setLastEvent] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const startIngest = useCallback(async () => {
        if (!token) return;
        setBusy(true);
        setError(null);
        setStatus('queued');
        setLastEvent(null);
        try {
            const res = (await request('post', '/tg/start-ingest', {})) as Queued;
            const id = res?.jobId;
            if (!id) throw new Error('No jobId from /tg/start-ingest');
            setJobId(id);
            const final = await pollHhJobUntilSettled(request, id, {
                onUpdate: (job) => {
                    setStatus(job.status || null);
                    setLastEvent(job.lastEvent || null);
                },
            });
            setStatus(final.status || 'done');
            setLastEvent(final.lastEvent || null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'TG ingest failed');
            setStatus('error');
        } finally {
            setBusy(false);
        }
    }, [request, token]);

    return { startIngest, jobId, status, lastEvent, busy, error };
};

export default useTgIngestJob;
