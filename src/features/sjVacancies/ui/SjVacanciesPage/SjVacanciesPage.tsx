import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import useSjVacancies from '../../hooks/useSjVacancies';
import styles from './SjVacanciesPage.module.css';

const SjVacanciesPage: FC = () => {
    const { items, loading, error, reload } = useSjVacancies();

    return (
        <section className={styles.page}>
            <h1>Вакансии · SuperJob</h1>
            <p className={styles.hint}>
                Своя таблица sj_vacancies. SERP/apply — следующий шаг (форма слева → sj-jobs).
            </p>
            <Button variant="primary" onClick={() => void reload()} disabled={loading}>
                {loading ? 'Загрузка…' : 'Обновить'}
            </Button>
            {error && <p className={styles.error}>{error}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>Пока пусто — после SERP строки появятся здесь.</p>
            )}
            <ul className={styles.list}>
                {items.map((row) => {
                    const when = row.postedAt || row.responseDate;
                    return (
                        <li key={row.id} className={styles.item}>
                            <h2 className={styles.title}>
                                {row.titleCompany ? `${row.titleCompany} — ` : ''}
                                {row.titleVacancy || row.id}
                            </h2>
                            {when ? <p className={styles.meta}>{new Date(when).toLocaleString()}</p> : null}
                            {(row.contactEmail || row.contactPhone) && (
                                <p className={styles.contacts}>
                                    {row.contactEmail}
                                    {row.contactEmail && row.contactPhone ? ' · ' : ''}
                                    {row.contactPhone}
                                </p>
                            )}
                            {row.urlVacancy ? (
                                <a className={styles.link} href={row.urlVacancy} target="_blank" rel="noreferrer">
                                    Открыть SuperJob
                                </a>
                            ) : null}
                        </li>
                    );
                })}
            </ul>
            <p className={styles.hint}>
                <Link to="/sj/feedback">Обратная связь SuperJob</Link>
            </p>
        </section>
    );
};

export default SjVacanciesPage;
