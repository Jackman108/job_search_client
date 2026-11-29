import { FC } from 'react';
import { Link } from 'react-router-dom';
import type { BoardSiteConfig } from '@entities/boardSite';
import styles from './BoardVacanciesPage.module.css';

type Props = { site: BoardSiteConfig };

const BoardVacanciesPage: FC<Props> = ({ site }) => (
    <section className={styles.page}>
        <h1>Вакансии · {site.formTooltip.split('·')[0].trim()}</h1>
        <p className={styles.hint}>{site.emptyHint}</p>
        <p className={styles.empty}>Пока пусто — форма площадки слева, данные в своей таблице.</p>
        <p className={styles.hint}>
            <Link to={site.feedbackPath}>Обратная связь этой площадки</Link>
        </p>
    </section>
);

export default BoardVacanciesPage;
