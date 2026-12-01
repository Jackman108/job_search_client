import { FC, useMemo } from 'react';
import { StatusMessage, UnauthorizedMessage } from '@ui';
import styles from './FeedbackTable.module.css';
import { useSortedData } from '@hooks';
import { LOCALES } from '@config';
import useFetchFeedbacks from '@features/feedback/hooks/useFetchFeedbacks';
import { compareFeedbackByStatusThenDate, FEEDBACK_HEADER, Feedback } from '@entities/feedback';
import FeedbackRow from '@features/feedback/ui/FeedbackRow/FeedbackRow';
import FeedbackHeader from '@features/feedback/ui/FeedbackHeader/FeedbackHeader';
import type { SortDirection } from '@type';

const statusComparator = (a: Feedback, b: Feedback, direction: SortDirection): number => {
    const cmp = compareFeedbackByStatusThenDate(a, b);
    return direction === 'ascending' ? cmp : -cmp;
};

const byFeedbackDate = (a: Feedback, b: Feedback, direction: SortDirection): number => {
    const aTime = Date.parse(a.feedback_date || '') || 0;
    const bTime = Date.parse(b.feedback_date || '') || 0;
    const cmp = aTime - bTime;
    return direction === 'ascending' ? cmp : -cmp;
};

const FeedbackTable: FC = () => {
    const { feedbacks, loading, error: feedbackError, deleteFeedback } = useFetchFeedbacks();
    const sortOptions = useMemo(
        () => ({
            initialKey: 'feedback_date' as const,
            initialDirection: 'descending' as const,
            comparators: {
                feedback_date: byFeedbackDate,
                response_status: statusComparator,
            },
        }),
        [],
    );
    const { sortedData: sortedFeedbacks, handleSort, getSortArrow } = useSortedData(feedbacks || [], sortOptions);

    if (loading) return <StatusMessage tone="loading" title={LOCALES.LOADING} />;
    if (feedbacks.length === 0 && !feedbackError) {
        return (
            <StatusMessage tone="empty" title="Пока нет откликов">
                {LOCALES.WELCOME_MESSAGE}
            </StatusMessage>
        );
    }
    if (feedbackError) return <UnauthorizedMessage />;

    return (
        <div className={styles.FeedbackTable}>
            <h1>{FEEDBACK_HEADER.tableTitle}</h1>
            <p className={styles.hint}>Сортировка: сначала свежие ответы</p>
            <table>
                <FeedbackHeader handleSort={handleSort} getSortArrow={getSortArrow} />
                <tbody>
                    {sortedFeedbacks.map((feedback) => (
                        <FeedbackRow key={feedback.id} feedback={feedback} deleteFeedback={deleteFeedback} />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FeedbackTable;
