import { FC } from 'react';
import StatusMessage from '../StatusMessage/StatusMessage';

interface LoadingOrErrorProps {
    loading: boolean;
    error: { message?: string } | null | undefined;
    t: (key: string) => string;
    className?: string;
}

const LoadingOrError: FC<LoadingOrErrorProps> = ({ loading, error, t, className = '' }) => {
    if (loading) {
        return <StatusMessage tone="loading" title={t('common.loading')} className={className} />;
    }
    if (error) {
        return (
            <StatusMessage tone="error" title={t('common.error')} className={className}>
                {error.message || String(error)}
            </StatusMessage>
        );
    }
    return null;
};

export default LoadingOrError;
