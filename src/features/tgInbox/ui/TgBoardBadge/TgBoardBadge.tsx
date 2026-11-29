import { FC } from 'react';
import styles from './TgBoardBadge.module.css';

const LABELS: Record<string, string> = {
    hh: 'HH',
    superjob: 'SuperJob',
    avito: 'Avito',
    jsjob: 'JS Job',
};

type Props = { site: string | null | undefined };

const TgBoardBadge: FC<Props> = ({ site }) => {
    if (!site) return null;
    const label = LABELS[site] || site;
    return <span className={styles.badge}>{label}</span>;
};

export default TgBoardBadge;
