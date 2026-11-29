import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import type { BoardSiteConfig } from '@entities/boardSite';
import useBoardVacancies from '../../hooks/useBoardVacancies';
import styles from './BoardVacanciesPage.module.css';

type Props = { site: BoardSiteConfig };

const BoardVacanciesPage: FC<Props> = ({ site }) => {
    const title = site.formTooltip.split('·')[0].trim();
    const { items, loading, error, reload } = useBoardVacancies(site.apiPrefix);

    if (!site.apiPrefix) {
        return (
            <section className={styles.page}>
                <h1>Вакансии · {title}</h1>
                <p className={styles.hint}>{site.emptyHint}</p>
                <p className={styles.empty}>Пока пусто — форма площадки слева.</p>
                <p className={styles.hint}>
                    <Link to={site.feedbackPath}>Обратная связь этой площадки</Link>
                </p>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            <h1>Вакансии · {title}</h1>
            <p className={styles.hint}>{site.emptyHint}</p>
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
                                    {site.openLinkLabel || 'Открыть'}
                                </a>
                            ) : null}
                        </li>
                    );
                })}
            </ul>
            <p className={styles.hint}>
                <Link to={site.feedbackPath}>Обратная связь этой площадки</Link>
            </p>
        </section>
    );
};

export default BoardVacanciesPage;
