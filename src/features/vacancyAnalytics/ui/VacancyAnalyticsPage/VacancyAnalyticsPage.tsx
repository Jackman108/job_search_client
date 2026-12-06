import { FC, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useVacancyContext } from '@app/providers/vacancy/useVacancyContext';
import { useFeedbackByVacancyId } from '@entities/feedback';
import { ErrorAlert, StatusMessage, UnauthorizedMessage } from '@ui';
import { LOCALES } from '@config';
import { aggregateVacancyStats, filterVacanciesByRange, type RangeKey } from '../../lib/aggregateVacancyStats';
import StackedDayChart from '../StackedDayChart/StackedDayChart';
import OutcomeDonut from '../OutcomeDonut/OutcomeDonut';
import CompanyBars from '../CompanyBars/CompanyBars';
import FeedbackBreakdown from '../FeedbackBreakdown/FeedbackBreakdown';
import styles from './VacancyAnalyticsPage.module.css';

const RANGES: { key: RangeKey; label: string }[] = [
    { key: '7', label: '7 дней' },
    { key: '14', label: '14 дней' },
    { key: '30', label: '30 дней' },
    { key: 'all', label: 'Всё' },
];

const VacancyAnalyticsPage: FC = () => {
    const { vacancies, loading, error } = useVacancyContext();
    const { getFeedbackForVacancy } = useFeedbackByVacancyId();
    const [range, setRange] = useState<RangeKey>('30');

    const rows = useMemo(
        () =>
            vacancies.map((vacancy) => ({
                ...vacancy,
                feedback_status: getFeedbackForVacancy(vacancy)?.response_status || '',
            })),
        [vacancies, getFeedbackForVacancy],
    );

    const filtered = useMemo(() => filterVacanciesByRange(rows, range), [rows, range]);
    const stats = useMemo(() => aggregateVacancyStats(filtered), [filtered]);

    if (loading) return <StatusMessage tone="loading" title={LOCALES.LOADING} />;
    if (error) return <UnauthorizedMessage />;
    if (vacancies.length === 0) {
        return (
            <StatusMessage tone="empty" title="Пока нет данных для аналитики">
                Сначала обработайте вакансии на главной — здесь появятся графики.
            </StatusMessage>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.top}>
                <div>
                    <Link to="/" className={styles.homeLink}>
                        ← К вакансиям
                    </Link>
                    <h1 className={styles.title}>Аналитика откликов</h1>
                </div>
                <div className={styles.ranges} role="group" aria-label="Период">
                    {RANGES.map((r) => (
                        <button
                            key={r.key}
                            type="button"
                            className={`${styles.rangeBtn} ${range === r.key ? styles.rangeBtnActive : ''}`}
                            onClick={() => setRange(r.key)}
                            aria-pressed={range === r.key}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>
            </div>

            {filtered.length === 0 ? (
                <ErrorAlert message="В выбранном периоде нет откликов — расширьте диапазон." />
            ) : null}

            <section className={styles.summary} aria-label="Сводка">
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Всего</p>
                    <p className={styles.cardValue}>{stats.total}</p>
                </div>
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Успех</p>
                    <p className={styles.cardValue}>{stats.success}</p>
                </div>
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Неуспех</p>
                    <p className={styles.cardValue}>{stats.failed}</p>
                </div>
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Конверсия</p>
                    <p className={styles.cardValue}>{(stats.successRate * 100).toFixed(1)}%</p>
                </div>
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Дней с откликами</p>
                    <p className={styles.cardValue}>{stats.dayCount}</p>
                </div>
                <div className={styles.card}>
                    <p className={styles.cardLabel}>Среднее / день</p>
                    <p className={styles.cardValue}>{stats.avgPerDay.toFixed(1)}</p>
                </div>
            </section>

            <div className={styles.grid}>
                <section className={styles.panel}>
                    <h2 className={styles.panelTitle}>Отклики по дням</h2>
                    <p className={styles.panelHint}>Столбцы: успех снизу, неуспех сверху. Наведите для деталей.</p>
                    <div className={styles.legendRow}>
                        <span>
                            <span className={`${styles.swatch} ${styles.swatchSuccess}`} />
                            Успех
                        </span>
                        <span>
                            <span className={`${styles.swatch} ${styles.swatchFailed}`} />
                            Неуспех
                        </span>
                    </div>
                    <StackedDayChart days={stats.byDay} />
                </section>

                <section className={styles.panel}>
                    <h2 className={styles.panelTitle}>Исход отклика</h2>
                    <OutcomeDonut success={stats.success} failed={stats.failed} unknown={stats.unknown} />
                </section>
            </div>

            <div className={styles.grid}>
                <section className={styles.panel}>
                    <h2 className={styles.panelTitle}>Топ компаний</h2>
                    <p className={styles.panelHint}>По числу откликов за период</p>
                    <CompanyBars companies={stats.topCompanies} />
                </section>
                <section className={styles.panel}>
                    <h2 className={styles.panelTitle}>Статусы обратной связи</h2>
                    <p className={styles.panelHint}>Из HH feedback (если уже подтянут refresh)</p>
                    <FeedbackBreakdown buckets={stats.feedbackBuckets} />
                </section>
            </div>
        </div>
    );
};

export default VacancyAnalyticsPage;
