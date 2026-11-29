import { useCallback, useState } from 'react';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { pollHhJobUntilSettled } from '@shared/utils/pollHhJob';
import type { BoardSiteConfig } from '@entities/boardSite';

type Queued = { jobId: string; message?: string };

const useBoardJobs = (site: BoardSiteConfig) => {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [jobId, setJobId] = useState<string | null>(null);
    const [status, setStatus] = useState<string | null>(null);
    const [lastEvent, setLastEvent] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const runJob = useCallback(
        async (path: string, body: Record<string, unknown>) => {
            if (!token) return;
            setBusy(true);
            setError(null);
            setStatus('queued');
            setLastEvent(null);
            try {
                const res = (await request('post', path, body)) as Queued;
                const id = res?.jobId;
                if (!id) throw new Error(`No jobId from ${path}`);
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
                setError(err instanceof Error ? err.message : `${site.id} job failed`);
                setStatus('error');
            } finally {
                setBusy(false);
            }
        },
        [request, site.id, token],
    );

    const startSerp = useCallback(
        (keyword: string) => {
            if (!site.serpPath) return Promise.resolve();
            return runJob(site.serpPath, { keyword: keyword.trim() });
        },
        [runJob, site.serpPath],
    );

    const startApply = useCallback(
        (vacancyUrl: string, message?: string) => {
            if (!site.applyPath) return Promise.resolve();
            return runJob(site.applyPath, {
                vacancyUrl: vacancyUrl.trim(),
                message: message?.trim() || undefined,
            });
        },
        [runJob, site.applyPath],
    );

    return { startSerp, startApply, jobId, status, lastEvent, busy, error, canJobs: Boolean(site.serpPath) };
};

export default useBoardJobs;
