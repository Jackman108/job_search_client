import { useCallback, useMemo, useState } from 'react';
import type { TgInboxMessage } from '@entities/tgMessage';
import { useDataApi } from '@api';
import { useAuth } from '@app/providers/auth/useAuthContext';
import { pollTgJobUntilSettled } from '@shared/utils/pollTgJob';
import { isHhApplyEligible, resolveHhVacancyUrl } from './isHhApplyEligible';

type Queued = { jobId: string };

export function useTgBatchApply(items: TgInboxMessage[]) {
    const { request } = useDataApi();
    const { token } = useAuth();
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

    const eligibleIds = useMemo(
        () => items.filter(isHhApplyEligible).map((row) => row.id),
        [items],
    );

    const toggle = useCallback((id: string) => {
        setSelected((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }, []);

    const selectAllEligible = useCallback(() => {
        setSelected(new Set(eligibleIds));
    }, [eligibleIds]);

    const clearSelection = useCallback(() => setSelected(new Set()), []);

    const applySelected = useCallback(async () => {
        if (!token || selected.size === 0) return;
        const ids = [...selected].filter((id) => eligibleIds.includes(id));
        if (ids.length === 0) return;

        setBusy(true);
        setError(null);
        setProgress({ done: 0, total: ids.length });

        try {
            for (let i = 0; i < ids.length; i++) {
                const row = items.find((r) => r.id === ids[i]);
                if (!row) continue;
                const hhUrl = resolveHhVacancyUrl(row);
                const res = (await request('post', '/tg/apply', {
                    tgMessageId: row.id,
                    hhVacancyUrl: hhUrl || undefined,
                    vacancyUrl: hhUrl || undefined,
                })) as Queued;
                const jobId = res?.jobId;
                if (!jobId) throw new Error('No jobId from /tg/apply');
                await pollTgJobUntilSettled(request, jobId, { intervalMs: 1500 });
                setProgress({ done: i + 1, total: ids.length });
            }
            clearSelection();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Batch apply failed');
        } finally {
            setBusy(false);
            setProgress(null);
        }
    }, [token, selected, eligibleIds, items, request, clearSelection]);

    return {
        selected,
        eligibleIds,
        toggle,
        selectAllEligible,
        clearSelection,
        applySelected,
        busy,
        error,
        progress,
        isSelected: (id: string) => selected.has(id),
    };
}