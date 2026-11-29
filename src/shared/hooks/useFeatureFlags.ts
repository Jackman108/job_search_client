import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { API_URL } from '@config';
import {
    isFeatureOn,
    LAUNCH_FEATURE_FLAGS,
    normalizeFeatureFlags,
    type FeatureFlags,
    type OptionalFeature,
} from '@shared/config/features';

const fetchFeatureFlags = async (): Promise<FeatureFlags> => {
    const res = await fetch(`${API_URL.replace(/\/$/, '')}/config`, { method: 'GET', cache: 'no-store' });
    if (!res.ok) throw new Error(`GET /config ${res.status}`);
    return normalizeFeatureFlags(await res.json());
};

/** Public product config from backend `GET /config`; hidden-by-default while loading or on error. */
const useFeatureFlags = () => {
    const { data, isLoading } = useQuery<FeatureFlags, Error>({
        queryKey: ['appConfig', 'features'],
        queryFn: fetchFeatureFlags,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        retry: 1,
    });
    const flags = data ?? LAUNCH_FEATURE_FLAGS;
    const isEnabled = useCallback((feature?: OptionalFeature) => isFeatureOn(flags, feature), [flags]);

    return { flags, isEnabled, isLoading };
};

export default useFeatureFlags;
