import { pollTgJobUntilSettled } from './pollTgJob';
import type { HhJobStatusResponse } from '../types/HhJob.types';

type RequestFn = Parameters<typeof pollTgJobUntilSettled>[0];

const doneJob: HhJobStatusResponse = {
    id: 'j1',
    kind: 'tgSiteApply',
    status: 'done',
    createdAt: new Date().toISOString(),
};

describe('pollTgJob', () => {
    it('uses /tg/jobs when available', async () => {
        const calls: string[] = [];
        const request = (async (_m, endpoint) => {
            calls.push(endpoint);
            if (endpoint.startsWith('/tg/jobs')) return doneJob;
            throw new Error('not found');
        }) as RequestFn;

        const result = await pollTgJobUntilSettled(request, 'j1', { intervalMs: 1, timeoutMs: 500 });
        expect(result.status).toBe('done');
        expect(calls[0]).toBe('/tg/jobs/j1');
    });

    it('falls back to /jobs on main', async () => {
        const calls: string[] = [];
        const request = (async (_m, endpoint) => {
            calls.push(endpoint);
            if (endpoint.startsWith('/tg/jobs')) throw new Error('404');
            return doneJob;
        }) as RequestFn;

        const result = await pollTgJobUntilSettled(request, 'j1', { intervalMs: 1, timeoutMs: 500 });
        expect(result.status).toBe('done');
        expect(calls).toContain('/tg/jobs/j1');
        expect(calls).toContain('/jobs/j1');
    });
});