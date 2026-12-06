import { FC } from 'react';
import type { CompanyBucket } from '../../lib/aggregateVacancyStats';
import styles from './CompanyBars.module.css';

type Props = {
    companies: CompanyBucket[];
};

const CompanyBars: FC<Props> = ({ companies }) => {
    if (companies.length === 0) {
        return <p className={styles.empty}>Компании появятся после откликов</p>;
    }
    const max = Math.max(...companies.map((c) => c.total), 1);

    return (
        <ul className={styles.list}>
            {companies.map((c) => {
                const pct = Math.round((c.total / max) * 100);
                const successPct = c.total ? Math.round((c.success / c.total) * 100) : 0;
                return (
                    <li key={c.name} className={styles.row}>
                        <div className={styles.meta}>
                            <span className={styles.name} title={c.name}>
                                {c.name}
                            </span>
                            <span className={styles.count}>
                                {c.total} · {successPct}% успех
                            </span>
                        </div>
                        <div className={styles.track} aria-hidden>
                            <div className={styles.fill} style={{ width: `${pct}%` }} />
                        </div>
                    </li>
                );
            })}
        </ul>
    );
};

export default CompanyBars;
