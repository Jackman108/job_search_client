import { FC } from 'react';
import styles from './TgSourceBadge.module.css';

/** Compact «from TG» marker for inbox rows / vacancy chips. */
const TgSourceBadge: FC<{ channel?: string | null }> = ({ channel }) => (
    <span className={styles.badge} title={channel ? `@${channel}` : 'Telegram'}>
        TG{channel ? ` · @${channel}` : ''}
    </span>
);

export default TgSourceBadge;
