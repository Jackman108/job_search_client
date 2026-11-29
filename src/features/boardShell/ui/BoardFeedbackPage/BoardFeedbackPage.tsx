import { FC } from 'react';
import { Link } from 'react-router-dom';
import type { BoardSiteConfig } from '@entities/boardSite';
import styles from './BoardFeedbackPage.module.css';

type Props = { site: BoardSiteConfig };

const BoardFeedbackPage: FC<Props> = ({ site }) => (
    <section className={styles.page}>
        <h1>Обратная связь · {site.formTooltip.split('·')[0].trim()}</h1>
        <p className={styles.hint}>Отдельная таблица откликов этой площадки (не HH feedbacks).</p>
        <p className={styles.empty}>Пока пусто — refresh/apply подключим после DDL.</p>
        <p className={styles.hint}>
            <Link to={site.vacanciesPath}>Вакансии этой площадки</Link>
        </p>
    </section>
);

export default BoardFeedbackPage;
