import { FC, type ReactNode } from 'react';
import styles from './StatusMessage.module.css';

export type StatusMessageTone = 'loading' | 'empty' | 'error';

type StatusMessageProps = {
    tone?: StatusMessageTone;
    title?: string;
    children?: ReactNode;
    className?: string;
};

const StatusMessage: FC<StatusMessageProps> = ({ tone = 'empty', title, children, className = '' }) => {
    const toneClass = styles[tone] ?? styles.empty;
    return (
        <div className={`${styles.root} ${toneClass} ${className}`.trim()} role={tone === 'error' ? 'alert' : 'status'}>
            {title ? <p className={styles.title}>{title}</p> : null}
            {children ? <div className={styles.body}>{children}</div> : null}
        </div>
    );
};

export default StatusMessage;
