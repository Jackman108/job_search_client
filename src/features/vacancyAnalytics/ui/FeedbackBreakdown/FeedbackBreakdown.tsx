import { FC } from 'react';
import styles from './FeedbackBreakdown.module.css';

type Props = {
    buckets: { label: string; count: number }[];
};

const FeedbackBreakdown: FC<Props> = ({ buckets }) => {
    if (buckets.length === 0) {
        return <p className={styles.empty}>Статусы откликов появятся после refresh feedback</p>;
    }
    const max = Math.max(...buckets.map((b) => b.count), 1);
    return (
        <ul className={styles.list}>
            {buckets.map((b) => (
                <li key={b.label} className={styles.row}>
                    <div className={styles.meta}>
                        <span className={styles.label}>{b.label}</span>
                        <span className={styles.count}>{b.count}</span>
                    </div>
                    <div className={styles.track} aria-hidden>
                        <div className={styles.fill} style={{ width: `${Math.round((b.count / max) * 100)}%` }} />
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default FeedbackBreakdown;
