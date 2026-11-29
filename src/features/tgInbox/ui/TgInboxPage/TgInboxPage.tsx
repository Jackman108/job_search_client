import { FC } from 'react';
import { Button } from '@ui';
import useTgApplyJob from '../../hooks/useTgApplyJob';
import useTgInbox from '../../hooks/useTgInbox';
import useTgIngestJob from '../../hooks/useTgIngestJob';
import TgSourceBadge from '../TgSourceBadge/TgSourceBadge';
import styles from './TgInboxPage.module.css';

const TgInboxPage: FC = () => {
    const { items, loading, error, reload } = useTgInbox();
    const { startIngest, jobId, status, lastEvent, busy: ingestBusy, error: ingestError } = useTgIngestJob();
    const {
        applyFromMessage,
        jobId: applyJobId,
        status: applyStatus,
        lastEvent: applyEvent,
        busy: applyBusy,
        error: applyError,
    } = useTgApplyJob();

    const busy = ingestBusy || applyBusy;

    const onIngest = async () => {
        await startIngest();
        await reload();
    };

    return (
        <section className={styles.page}>
            <header className={styles.header}>
                <h1>Telegram</h1>
                <p className={styles.hint}>
                    Ingest каналов → inbox. Apply по HH-ссылке ставит job как на вкладке вакансий (нужны сохранённые
                    HH-логин и текст отклика).
                </p>
                <div className={styles.actions}>
                    <Button variant="primary" onClick={() => void onIngest()} disabled={busy}>
                        {ingestBusy ? 'Ingest…' : 'Запустить ingest'}
                    </Button>
                    <Button variant="primary" onClick={() => void reload()} disabled={busy}>
                        Обновить список
                    </Button>
                </div>
                {(status || jobId) && (
                    <p className={styles.meta}>
                        Ingest {jobId || '—'} · {status || '—'}
                        {lastEvent ? ` · ${lastEvent}` : ''}
                    </p>
                )}
                {(applyStatus || applyJobId) && (
                    <p className={styles.meta}>
                        Apply {applyJobId || '—'} · {applyStatus || '—'}
                        {applyEvent ? ` · ${applyEvent}` : ''}
                    </p>
                )}
                {ingestError && <p className={styles.error}>{ingestError}</p>}
                {applyError && <p className={styles.error}>{applyError}</p>}
            </header>
            {loading && <p className={styles.empty}>Загрузка…</p>}
            {error && <p className={styles.error}>{error}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>Пока пусто — запустите ingest (нужен TG_BOT_TOKEN на backend).</p>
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
                        <div className={styles.actions}>
                            {row.hhVacancyUrl ? (
                                <>
                                    <a className={styles.link} href={row.hhVacancyUrl} target="_blank" rel="noreferrer">
                                        Открыть на HH
                                    </a>
                                    <Button
                                        variant="primary"
                                        disabled={busy}
                                        onClick={() =>
                                            void applyFromMessage({
                                                tgMessageId: row.id,
                                                hhVacancyUrl: row.hhVacancyUrl,
                                            })
                                        }
                                    >
                                        {applyBusy ? 'Apply…' : 'Откликнуться'}
                                    </Button>
                                </>
                            ) : row.urls[0] ? (
                                <a className={styles.link} href={row.urls[0]} target="_blank" rel="noreferrer">
                                    Ссылка
                                </a>
                            ) : null}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default TgInboxPage;
