import { useCallback, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { pollTgJobUntilSettled } from '@shared/utils/pollTgJob';

type Queued = { jobId: string; message?: string };

const useTgApplyJob = () => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [jobId, setJobId] = useState<string | null>(null);
    const [status, setStatus] = useState<string | null>(null);
    const [lastEvent, setLastEvent] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const applyFromMessage = useCallback(
        async (opts: { tgMessageId: string; hhVacancyUrl?: string | null; vacancyUrl?: string | null }) => {
            if (!token) return;
            setBusy(true);
            setError(null);
            setStatus('queued');
            setLastEvent(null);
            try {
                const res = (await request('post', '/tg/apply', {
                    tgMessageId: opts.tgMessageId,
                    hhVacancyUrl: opts.hhVacancyUrl || undefined,
                    vacancyUrl: opts.vacancyUrl || undefined,
                })) as Queued;
                const id = res?.jobId;
                if (!id) throw new Error('No jobId from /tg/apply');
                setJobId(id);
                const final = await pollTgJobUntilSettled(request, id, {
                    onUpdate: (job) => {
                        setStatus(job.status || null);
                        setLastEvent(job.lastEvent || null);
                    },
                });
                setStatus(final.status || 'done');
                setLastEvent(final.lastEvent || null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'TG apply failed');
                setStatus('error');
            } finally {
                setBusy(false);
            }
        },
        [request, token],
    );

    return { applyFromMessage, jobId, status, lastEvent, busy, error };
};

export default useTgApplyJob;
