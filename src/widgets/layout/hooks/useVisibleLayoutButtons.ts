import { useMemo } from 'react';
import { useAuthSession } from '@features/auth';
import { useFeatureFlags } from '@shared/hooks';
import { layoutConfig } from '../config/layoutConfig';

export const useVisibleLayoutButtons = () => {
    const { isAuthenticated } = useAuthSession();
    const { isEnabled } = useFeatureFlags();

    return useMemo(
        () => layoutConfig.filter((button) => !(button.requiresAuth && !isAuthenticated) && isEnabled(button.feature)),
        [isAuthenticated, isEnabled],
    );
};
