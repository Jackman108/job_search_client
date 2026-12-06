import { FC } from 'react';
import { Button } from '@ui';
import { TABLE_VACANCIES } from '@entities/vacancy';
import { BUTTON_SYMBOL } from '@config';
import styles from './VacancyRow.module.css';
import { VacancyRowProps } from '@features/vacancies/props/Vacancies.props';

const statusClass = (status?: string) => {
    const s = (status || '').toLowerCase();
    if (s.includes('приглаш') || s.includes('invite')) return styles.invite;
    if (s.includes('отказ') || s.includes('reject')) return styles.reject;
    if (s.includes('не рассмотр') || s.includes('unread') || s.includes('ожид')) return styles.pending;
    return styles.neutral;
};

const VacancyRow: FC<VacancyRowProps> = ({ vacancy, feedback, onMouseEnter, onMouseLeave, onDelete }) => {
    const status = feedback?.response_status;

    return (
        <tr className={styles.VacancyRow}>
            <td data-label={TABLE_VACANCIES.tableID}>{vacancy.id}</td>
            <td data-label={TABLE_VACANCIES.tablePosition}>
                <a href={vacancy.url_vacancy} target="_blank" rel="noopener noreferrer">
                    {vacancy.title_vacancy}
                </a>
            </td>
            <td data-label={TABLE_VACANCIES.tableCompany}>
                <a href={vacancy.url_company} target="_blank" rel="noopener noreferrer">
                    {vacancy.title_company}
                </a>
            </td>
            <td data-label={TABLE_VACANCIES.tableResult}>
                {vacancy.vacancy_status === 'true' ? TABLE_VACANCIES.tableResponded : TABLE_VACANCIES.tableMissed}
            </td>
            <td data-label={TABLE_VACANCIES.tableDate}>
                <div className={styles.tableDate}>{vacancy.response_date_time}</div>
                <div className={styles.tableDate}>{vacancy.response_date_date}</div>
            </td>
            <td
                data-label={TABLE_VACANCIES.feedbackStatus}
                onMouseEnter={(e) => onMouseEnter(e, feedback?.feedback_text || null)}
                onMouseLeave={onMouseLeave}
            >
                {status ? <span className={`${styles.badge} ${statusClass(status)}`}>{status}</span> : '—'}
            </td>
            <td data-label={TABLE_VACANCIES.deletedButton} className={styles.actions}>
                <Button variant="close" onClick={() => onDelete(vacancy.id)}>
                    {BUTTON_SYMBOL.deleteButton}
                </Button>
            </td>
        </tr>
    );
};

export default VacancyRow;
