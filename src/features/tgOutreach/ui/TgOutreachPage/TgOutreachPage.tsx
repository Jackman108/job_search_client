import { FC, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import useTgOutreach from '../../hooks/useTgOutreach';
import styles from './TgOutreachPage.module.css';

const TgOutreachPage: FC = () => {
    const { items, loading, busy, error, reload, createFromMessages, approve, send } = useTgOutreach();

    useEffect(() => {
        void reload();
    }, [reload]);

    return (
        <section className={styles.page}>
            <header className={styles.header}>
                <h1>Telegram · outreach</h1>
                <p className={styles.hint}>
                    Черновики писем по contact_email из каналов → approve → send (log/mailto). SMTP и TG-лички позже.
                </p>
                <div className={styles.actions}>
                    <Button variant="primary" onClick={() => void createFromMessages()} disabled={busy}>
                        {busy ? '…' : 'Черновики из inbox'}
                    </Button>
                    <Button variant="primary" onClick={() => void reload()} disabled={busy || loading}>
                        Обновить
                    </Button>
                </div>
                {error && <p className={styles.error}>{error}</p>}
            </header>
            <p className={styles.hint}>
                <Link className={styles.link} to="/tg">
                    ← Каналы / inbox
                </Link>
            </p>
            {loading && <p className={styles.empty}>Загрузка…</p>}
            {!loading && items.length === 0 && (
                <p className={styles.empty}>Нет черновиков — сначала ingest с email, затем кнопка выше.</p>
            )}
            <ul className={styles.list}>
                {items.map((d) => (
                    <li key={d.id} className={styles.item}>
                        <p className={styles.meta}>
                            {d.status} · {d.toEmail}
                            {d.channelUsername ? ` · @${d.channelUsername}` : ''}
                        </p>
                        <h2 className={styles.title}>{d.subject}</h2>
                        <pre className={styles.body}>{d.body}</pre>
                        <div className={styles.actions}>
                            {d.status === 'draft' ? (
                                <Button variant="primary" disabled={busy} onClick={() => void approve(d.id)}>
                                    Approve
                                </Button>
                            ) : null}
                            {d.status === 'approved' ? (
                                <Button variant="primary" disabled={busy} onClick={() => void send(d.id)}>
                                    Send
                                </Button>
                            ) : null}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default TgOutreachPage;
