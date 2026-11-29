import { Navigate, Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';
import { LOCALES } from '@config';
import { StatusMessage } from '@ui';
import RequireAccess from '@app/routes/RequireAccess';
import { useVisibleRoutes } from '@app/routes/hooks/useVisibleRoutes';

export const AppRoutes = () => {
    const visibleRoutes = useVisibleRoutes();

    return (
        <Suspense fallback={<StatusMessage tone="loading" title={LOCALES.LOADING} />}>
            <Routes>
                {visibleRoutes.map((route) => (
                    <Route
                        key={route.path}
                        path={route.path}
                        element={<RequireAccess access={route.access}>{route.element}</RequireAccess>}
                    />
                ))}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Suspense>
    );
};
