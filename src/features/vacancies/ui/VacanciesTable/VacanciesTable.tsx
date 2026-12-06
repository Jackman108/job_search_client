import { FC, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useVacancyContext } from '@app/providers/vacancy/useVacancyContext';
import styles from './VacanciesTable.module.css';
import { ErrorAlert, StatusMessage, Tooltip, UnauthorizedMessage } from '@ui';
import { TABLE_VACANCIES } from '@entities/vacancy';
import { useFeedbackByVacancyId } from '@entities/feedback';
import useTableHandlers from '@features/vacancies/hooks/useTableHandlers';
import VacancyRow from '@features/vacancies/ui/VacancyRow/VacancyRow';
import { LOCALES } from '@config';
import VacancyHeader from '@features/vacancies/ui/VacancyHeader/VacancyHeader';

const VacanciesTable: FC = () => {
    const { vacancies, loading, error: vacancyError, deleteVacancy } = useVacancyContext();
    const { getFeedbackForVacancy, error: feedbackError } = useFeedbackByVacancyId();

    const rows = useMemo(
        () =>
            vacancies.map((vacancy) => ({
                ...vacancy,
                feedback_status: getFeedbackForVacancy(vacancy)?.response_status || '',
            })),
        [vacancies, getFeedbackForVacancy],
    );

    const {
        sortedData,
        handleSort,
        getSortArrow,
        tooltipState,
        handleMouseEnter,
        handleMouseLeave,
        error: sortError,
    } = useTableHandlers(rows);

    if (loading) return <StatusMessage tone="loading" title={LOCALES.LOADING} />;
    if (vacancies.length === 0 && !vacancyError) {
        return (
            <StatusMessage tone="empty" title="Пока нет обработанных вакансий">
                {LOCALES.WELCOME_MESSAGE}
            </StatusMessage>
        );
    }
    if (vacancyError) return <UnauthorizedMessage />;

    return (
        <div className={styles.vacanciesTable}>
            <div className={styles.tableHead}>
                <h1>{TABLE_VACANCIES.tableTitle}</h1>
                <Link to="/analytics" className={styles.analyticsLink}>
                    Аналитика →
                </Link>
            </div>
            <Tooltip text={tooltipState.text} position={tooltipState.position} />
            {feedbackError && <ErrorAlert message={LOCALES.FEEDBACK_ERROR} />}
            {sortError && <ErrorAlert message={LOCALES.SORT_ERROR} />}

            <div className={styles.tableScroll}>
                <table>
                    <VacancyHeader handleSort={handleSort} getSortArrow={getSortArrow} />
                    <tbody>
                        {sortedData.map((vacancy) => (
                            <VacancyRow
                                key={vacancy.id}
                                vacancy={vacancy}
                                feedback={getFeedbackForVacancy(vacancy)}
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                                onDelete={deleteVacancy}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VacanciesTable;
