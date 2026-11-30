import type { HhJobStatusResponse } from '../types/HhJob.types';
import { pollHhJobUntilSettled, type PollHhJobOptions } from './pollHhJob';

type RequestFn = Parameters<typeof pollHhJobUntilSettled>[0];

async function fetchJobStatus(
    request: RequestFn,
    jobId: string,
    preferTgRoute: boolean,
): Promise<{ status: HhJobStatusResponse; usedTgRoute: boolean }> {
    if (preferTgRoute) {
        try {
            const status = await request<HhJobStatusResponse>('get', `/tg/jobs/${jobId}`);
            return { status, usedTgRoute: true };
        } catch {
            // switched endpoint or main-only API
        }
    }
    const status = await request<HhJobStatusResponse>('get', `/jobs/${jobId}`);
    return { status, usedTgRoute: false };
}

/**
 * Poll TG apply job status. After B-reconcile: GET /tg/jobs/:id; on main HH queue uses /jobs/:id.
 */
export async function pollTgJobUntilSettled(
    request: RequestFn,
    jobId: string,
    options?: PollHhJobOptions,
): Promise<HhJobStatusResponse> {
    const intervalMs = options?.intervalMs ?? 2000;
    const timeoutMs = options?.timeoutMs ?? 30 * 60 * 1000;
    const signal = options?.signal;
    const started = Date.now();
    let preferTgRoute: boolean | null = null;

    const sleep = (ms: number) =>
        new Promise<void>((resolve, reject) => {
            if (signal?.aborted) {
                reject(new DOMException('TG job poll aborted', 'AbortError'));
                return;
            }
            const t = setTimeout(resolve, ms);
            signal?.addEventListener(
                'abort',
                () => {
                    clearTimeout(t);
                    reject(new DOMException('TG job poll aborted', 'AbortError'));
                },
                { once: true },
            );
        });

    while (Date.now() - started < timeoutMs) {
        if (signal?.aborted) throw new DOMException('TG job poll aborted', 'AbortError');

        const { status, usedTgRoute } = await fetchJobStatus(request, jobId, preferTgRoute !== false);
        if (preferTgRoute === null) preferTgRoute = usedTgRoute;
        else if (usedTgRoute) preferTgRoute = true;

        options?.onUpdate?.(status);
        if (status.status === 'done' || status.status === 'error' || status.status === 'cancelled') {
            return status;
        }

        await sleep(intervalMs);
    }

    throw new Error('TG job timed out waiting for worker');
}