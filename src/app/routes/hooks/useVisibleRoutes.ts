import { useMemo } from 'react';
import { useFeatureFlags } from '@shared/hooks';
import { routes, type AppRouteConfig } from '@app/routes/pathConfig';

/**
 * Routes allowed by `GET /config`. While config loads every route stays mounted so a deep link
 * to an enabled feature is not bounced to `/` before flags arrive.
 */
export const useVisibleRoutes = (): AppRouteConfig[] => {
    const { isEnabled, isLoading } = useFeatureFlags();
    return useMemo(
        () => (isLoading ? routes : routes.filter((route) => isEnabled(route.feature))),
        [isEnabled, isLoading],
    );
};
