import { FC } from 'react';
import { Button } from '@ui';
import useTgInbox from '../../hooks/useTgInbox';
import useTgIngestJob from '../../hooks/useTgIngestJob';
import TgSourceBadge from '../TgSourceBadge/TgSourceBadge';
import styles from './TgInboxPage.module.css';

const TgInboxPage: FC = () => {
    const { items, loading, error, reload } = useTgInbox();
    const { startIngest, jobId, status, lastEvent, busy, error: ingestError } = useTgIngestJob();

    const onIngest = async () => {
        await startIngest();
        await reload();
    };

    return (
        <section className={styles.page}>
            <header className={styles.header}>
                <h1>Telegram</h1>
                <p className={styles.hint}>
                    Каналы → inbox. Ingest как job (как HH). Apply из ссылок HH — следующим шагом.
                </p>
                <div className={styles.actions}>
                    <Button variant="primary" onClick={() => void onIngest()} disabled={busy}>
                        {busy ? 'Ingest…' : 'Запустить ingest'}
                    </Button>
                    <Button variant="primary" onClick={() => void reload()} disabled={busy}>
                        Обновить список
                    </Button>
                </div>
                {(status || jobId) && (
                    <p className={styles.meta}>
                        Job {jobId || '—'} · {status || '—'}
                        {lastEvent ? ` · ${lastEvent}` : ''}
                    </p>
                )}
                {ingestError && <p className={styles.error}>{ingestError}</p>}
            </header>
            {loading && <p className={styles.empty}>Загрузка…</p>}
            {error && <p className={styles.error}>{error}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>Пока пусто — запустите yarn tg-ingest на backend.</p>
            )}
            <ul className={styles.list}>
                {items.map((row) => (
                    <li key={row.id} className={styles.item}>
                        <div className={styles.rowTop}>
                            <TgSourceBadge channel={row.channelUsername} />
                            <span className={styles.meta}>{new Date(row.ingestedAt).toLocaleString()}</span>
                        </div>
                        <h2 className={styles.title}>
                            {row.company ? `${row.company} — ` : ''}
                            {row.title || `msg ${row.messageId}`}
                        </h2>
                        {row.hhVacancyUrl ? (
                            <a className={styles.link} href={row.hhVacancyUrl} target="_blank" rel="noreferrer">
                                Открыть на HH
                            </a>
                        ) : row.urls[0] ? (
                            <a className={styles.link} href={row.urls[0]} target="_blank" rel="noreferrer">
                                Ссылка
                            </a>
                        ) : null}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default TgInboxPage;
