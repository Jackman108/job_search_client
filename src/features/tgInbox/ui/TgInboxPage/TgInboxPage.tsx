import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import { useTgBatchApply, isHhApplyEligible } from '@shared/hooks/tgApply';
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
    const batch = useTgBatchApply(items);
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

    const busy = ingestBusy || applyBusy || feedbackBusy || batch.busy;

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
                    {batch.eligibleIds.length > 0 ? (
                        <>
                            <Button variant="primary" onClick={() => batch.selectAllEligible()} disabled={busy}>
                                Выбрать HH ({batch.eligibleIds.length})
                            </Button>
                            <Button
                                variant="primary"
                                onClick={() => void batch.applySelected()}
                                disabled={busy || batch.selected.size === 0}
                            >
                                {batch.busy
                                    ? `Отклик… ${batch.progress?.done ?? 0}/${batch.progress?.total ?? 0}`
                                    : `Откликнуть выбранные (${batch.selected.size})`}
                            </Button>
                        </>
                    ) : null}
                </div>
                {batch.error ? <p className={styles.error}>{batch.error}</p> : null}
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
                    const hhUrl = row.hhVacancyUrl || (site === 'hh' ? href : null);
                    const canApplyHh = isHhApplyEligible(row);
                    const when = row.postedAt || row.ingestedAt;
                    return (
                        <li key={row.id} className={styles.item}>
                            <div className={styles.rowTop}>
                                {canApplyHh ? (
                                    <label className={styles.check}>
                                        <input
                                            type="checkbox"
                                            checked={batch.isSelected(row.id)}
                                            disabled={busy}
                                            onChange={() => batch.toggle(row.id)}
                                        />
                                    </label>
                                ) : (
                                    <span className={styles.checkPlaceholder} aria-hidden />
                                )}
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
                                {canApplyHh ? (
                                    <Button
                                        variant="primary"
                                        disabled={busy}
                                        onClick={() =>
                                            void applyFromMessage({
                                                tgMessageId: row.id,
                                                hhVacancyUrl: hhUrl,
                                                vacancyUrl: hhUrl,
                                            })
                                        }
                                    >
                                        {applyBusy ? 'Apply…' : 'Откликнуться на HH'}
                                    </Button>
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
