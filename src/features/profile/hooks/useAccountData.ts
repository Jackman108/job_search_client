import { useCallback, useState } from 'react';
import axios from 'axios';
import { useDataApi } from '@api';

function errMessage(err: unknown, fallback: string): string {
    if (axios.isAxiosError(err)) {
        const data = err.response?.data as { message?: string } | undefined;
        return data?.message || err.message || fallback;
    }
    return err instanceof Error ? err.message : fallback;
}

export function useAccountData() {
    const { request } = useDataApi();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const exportJson = useCallback(async () => {
        setBusy(true);
        setError(null);
        try {
            const data = await request<unknown>('get', '/account/export');
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'market-hunter-export.json';
            a.click();
            URL.revokeObjectURL(url);
            return true;
        } catch (err) {
            setError(errMessage(err, 'Export failed'));
            return false;
        } finally {
            setBusy(false);
        }
    }, [request]);

    const deleteAccount = useCallback(async () => {
        setBusy(true);
        setError(null);
        try {
            await request('delete', '/account');
            return true;
        } catch (err) {
            setError(errMessage(err, 'Delete failed'));
            return false;
        } finally {
            setBusy(false);
        }
    }, [request]);

    return { exportJson, deleteAccount, busy, error };
}
