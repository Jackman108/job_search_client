import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import useSjFeedback from '../../hooks/useSjFeedback';
import { useBoardFeedbackRefresh } from '@features/boardShell';
import styles from './SjFeedbackPage.module.css';

const SjFeedbackPage: FC = () => {
    const { items, loading, error, reload } = useSjFeedback();
    const {
        refresh,
        busy: refreshing,
        error: refreshError,
        lastEvent,
    } = useBoardFeedbackRefresh('/sj/feedback/refresh', reload);

    return (
        <section className={styles.page}>
            <h1>Обратная связь · SuperJob</h1>
            <p className={styles.hint}>Таблица sj_feedbacks — отдельный контур от HH feedbacks.</p>
            <div className={styles.actions}>
                <Button variant="primary" onClick={() => void reload()} disabled={loading || refreshing}>
                    {loading ? 'Загрузка…' : 'Обновить список'}
                </Button>
                <Button variant="secondary" onClick={() => void refresh()} disabled={loading || refreshing}>
                    {refreshing ? 'Синхронизация…' : 'Синхронизировать статусы'}
                </Button>
            </div>
            {lastEvent ? <p className={styles.meta}>{lastEvent}</p> : null}
            {(error || refreshError) && <p className={styles.error}>{error || refreshError}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>Пока пусто — SERP/apply, затем «Синхронизировать статусы».</p>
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
                <Link to="/sj">Вакансии SuperJob</Link>
            </p>
        </section>
    );
};

export default SjFeedbackPage;
