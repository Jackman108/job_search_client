import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import type { BoardSiteConfig } from '@entities/boardSite';
import useBoardFeedback from '../../hooks/useBoardFeedback';
import useBoardFeedbackRefresh from '../../hooks/useBoardFeedbackRefresh';
import styles from './BoardFeedbackPage.module.css';

type Props = { site: BoardSiteConfig };

const BoardFeedbackPage: FC<Props> = ({ site }) => {
    const title = site.formTooltip.split('·')[0].trim();
    const { items, loading, error, reload } = useBoardFeedback(site.apiPrefix);
    const {
        refresh,
        busy: refreshing,
        error: refreshError,
        lastEvent,
        canRefresh,
    } = useBoardFeedbackRefresh(site.feedbackRefreshPath, reload);

    if (!site.apiPrefix) {
        return (
            <section className={styles.page}>
                <h1>Обратная связь · {title}</h1>
                <p className={styles.hint}>Отдельная таблица откликов этой площадки (не HH feedbacks).</p>
                <p className={styles.empty}>Пока пусто.</p>
                <p className={styles.hint}>
                    <Link to={site.vacanciesPath}>Вакансии этой площадки</Link>
                </p>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            <h1>Обратная связь · {title}</h1>
            <p className={styles.hint}>Отдельная таблица откликов этой площадки (не HH feedbacks).</p>
            <div className={styles.actions}>
                <Button variant="primary" onClick={() => void reload()} disabled={loading || refreshing}>
                    {loading ? 'Загрузка…' : 'Обновить список'}
                </Button>
                {canRefresh ? (
                    <Button variant="secondary" onClick={() => void refresh()} disabled={loading || refreshing}>
                        {refreshing ? 'Синхронизация…' : 'Синхронизировать статусы'}
                    </Button>
                ) : null}
            </div>
            {lastEvent ? <p className={styles.meta}>{lastEvent}</p> : null}
            {(error || refreshError) && <p className={styles.error}>{error || refreshError}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>Пока пусто — сначала SERP/apply, затем «Синхронизировать статусы».</p>
            )}
            <ul className={styles.list}>
                {items.map((row) => (
                    <li key={row.id} className={styles.item}>
                        <h2 className={styles.title}>
                            {row.titleCompany ? `${row.titleCompany} — ` : ''}
                            {row.titleVacancy || row.vacancyId}
                        </h2>
                        {row.feedbackDate ? (
                            <p className={styles.meta}>{new Date(row.feedbackDate).toLocaleString()}</p>
                        ) : null}
                        {row.feedbackText ? <p className={styles.hint}>{row.feedbackText}</p> : null}
                        {row.responseStatus ? <p className={styles.meta}>{row.responseStatus}</p> : null}
                    </li>
                ))}
            </ul>
            <p className={styles.hint}>
                <Link to={site.vacanciesPath}>Вакансии этой площадки</Link>
            </p>
        </section>
    );
};

export default BoardFeedbackPage;
