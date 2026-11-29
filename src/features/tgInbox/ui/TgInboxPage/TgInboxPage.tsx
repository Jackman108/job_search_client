import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import useTgApplyJob from '../../hooks/useTgApplyJob';
import useTgInbox from '../../hooks/useTgInbox';
import useTgIngestJob from '../../hooks/useTgIngestJob';
import useTgRefreshFeedback from '../../hooks/useTgRefreshFeedback';
import TgBoardBadge from '../TgBoardBadge/TgBoardBadge';
import TgSourceBadge from '../TgSourceBadge/TgSourceBadge';
import styles from './TgInboxPage.module.css';

const openLabel = (site: string | null | undefined) => {
    if (site === 'superjob') return 'Открыть SuperJob';
    if (site === 'avito') return 'Открыть Avito';
    if (site === 'jsjob') return 'Открыть JS Job';
    if (site === 'hh') return 'Открыть на HH';
    return 'Открыть';
};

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
    const {
        refreshFeedback,
        jobId: feedbackJobId,
        status: feedbackStatus,
        lastEvent: feedbackEvent,
        busy: feedbackBusy,
        error: feedbackError,
    } = useTgRefreshFeedback();

    const busy = ingestBusy || applyBusy || feedbackBusy;

    const onIngest = async () => {
        await startIngest();
        await reload();
    };

    return (
        <section className={styles.page}>
            <header className={styles.header}>
                <h1>Telegram · вакансии</h1>
                <p className={styles.hint}>
                    Отдельный контур: открытые каналы → таблица tg_message (7 дней, email/телефон). Другие площадки —
                    свои кнопки слева и свои таблицы, сюда не смешиваем.
                </p>
                <div className={styles.actions}>
                    <Button variant="primary" onClick={() => void onIngest()} disabled={busy}>
                        {ingestBusy ? 'Ingest…' : 'Запустить ingest'}
                    </Button>
                    <Button variant="primary" onClick={() => void refreshFeedback()} disabled={busy}>
                        {feedbackBusy ? 'Отклики…' : 'Обновить отклики'}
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
                {(feedbackStatus || feedbackJobId) && (
                    <p className={styles.meta}>
                        Feedback {feedbackJobId || '—'} · {feedbackStatus || '—'}
                        {feedbackEvent ? ` · ${feedbackEvent}` : ''}
                    </p>
                )}
                {ingestError && <p className={styles.error}>{ingestError}</p>}
                {applyError && <p className={styles.error}>{applyError}</p>}
                {feedbackError && <p className={styles.error}>{feedbackError}</p>}
            </header>
            {loading && <p className={styles.empty}>Загрузка…</p>}
            {error && <p className={styles.error}>{error}</p>}
            {!loading && !error && items.length === 0 && (
                <p className={styles.empty}>
                    Пока пусто — ingest открытых каналов (форма Telegram слева) или кнопка выше.
                </p>
            )}
            <p className={styles.hint}>
                <Link to="/tg/feedback">Обратная связь Telegram</Link>
            </p>
            <ul className={styles.list}>
                {items.map((row) => {
                    const site = row.targetSite || (row.hhVacancyUrl ? 'hh' : null);
                    const href = row.primaryUrl || row.hhVacancyUrl || row.urls[0] || null;
                    const canApply = Boolean(site && (href || site === 'jsjob'));
                    const when = row.postedAt || row.ingestedAt;
                    return (
                        <li key={row.id} className={styles.item}>
                            <div className={styles.rowTop}>
                                <TgSourceBadge channel={row.channelUsername} />
                                <TgBoardBadge site={site} />
                                <span className={styles.meta}>{new Date(when).toLocaleString()}</span>
                            </div>
                            <h2 className={styles.title}>
                                {row.company ? `${row.company} — ` : ''}
                                {row.title || `msg ${row.messageId}`}
                            </h2>
                            {(row.contactEmail || row.contactPhone) && (
                                <p className={styles.contacts}>
                                    {row.contactEmail ? (
                                        <a className={styles.link} href={`mailto:${row.contactEmail}`}>
                                            {row.contactEmail}
                                        </a>
                                    ) : null}
                                    {row.contactEmail && row.contactPhone ? ' · ' : null}
                                    {row.contactPhone ? (
                                        <a className={styles.link} href={`tel:${row.contactPhone}`}>
                                            {row.contactPhone}
                                        </a>
                                    ) : null}
                                </p>
                            )}
                            <div className={styles.actions}>
                                {href ? (
                                    <a className={styles.link} href={href} target="_blank" rel="noreferrer">
                                        {openLabel(site)}
                                    </a>
                                ) : null}
                                {canApply ? (
                                    <Button
                                        variant="primary"
                                        disabled={busy}
                                        onClick={() =>
                                            void applyFromMessage({
                                                tgMessageId: row.id,
                                                hhVacancyUrl: row.hhVacancyUrl,
                                                vacancyUrl: row.primaryUrl || row.hhVacancyUrl,
                                            })
                                        }
                                    >
                                        {applyBusy ? 'Apply…' : 'Откликнуться'}
                                    </Button>
                                ) : row.urls[0] ? (
                                    <a className={styles.link} href={row.urls[0]} target="_blank" rel="noreferrer">
                                        Ссылка
                                    </a>
                                ) : null}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default TgInboxPage;
