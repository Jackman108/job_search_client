import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, FormContainer } from '@ui';
import type { PanelProps } from '@type';
import type { BoardSiteConfig } from '@entities/boardSite';
import useBoardJobs from '../../hooks/useBoardJobs';
import styles from './BoardApplyForm.module.css';

type Props = PanelProps & { site: BoardSiteConfig };

/** Left-panel form per board: SERP + apply when api wired; else navigate-only shell. */
const BoardApplyForm: FC<Props> = ({ onClose, site }) => {
    const navigate = useNavigate();
    const { startSerp, startApply, jobId, status, lastEvent, busy, error, canJobs } = useBoardJobs(site);
    const [keyword, setKeyword] = useState('javascript');
    const [vacancyUrl, setVacancyUrl] = useState('');
    const [message, setMessage] = useState('');

    const onSerp = async () => {
        await startSerp(keyword);
        navigate(site.vacanciesPath);
    };

    const onApply = async () => {
        if (!vacancyUrl.trim()) return;
        await startApply(vacancyUrl, message);
        navigate(site.vacanciesPath);
    };

    if (!canJobs) {
        return (
            <FormContainer token={null} onClose={onClose}>
                <h2>{site.formTooltip}</h2>
                <p className={styles.hint}>{site.emptyHint}</p>
                <div className={styles.actions}>
                    <Button
                        variant="primary"
                        onClick={() => {
                            navigate(site.vacanciesPath);
                            onClose();
                        }}
                    >
                        Вакансии
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            navigate(site.feedbackPath);
                            onClose();
                        }}
                    >
                        Обратная связь
                    </Button>
                </div>
            </FormContainer>
        );
    }

    return (
        <FormContainer token={null} onClose={onClose}>
            <h2>{site.formTooltip}</h2>
            <p className={styles.hint}>{site.formHint || site.emptyHint}</p>
            <div className={styles.field}>
                <label htmlFor={`${site.id}-keyword`}>Ключевые слова (SERP)</label>
                <input
                    id={`${site.id}-keyword`}
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    disabled={busy}
                />
            </div>
            <div className={styles.field}>
                <label htmlFor={`${site.id}-url`}>URL вакансии (отклик)</label>
                <input
                    id={`${site.id}-url`}
                    value={vacancyUrl}
                    onChange={(e) => setVacancyUrl(e.target.value)}
                    disabled={busy}
                />
            </div>
            <div className={styles.field}>
                <label htmlFor={`${site.id}-msg`}>Сопроводительное</label>
                <textarea
                    id={`${site.id}-msg`}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={busy}
                />
            </div>
            <div className={styles.actions}>
                <Button variant="primary" disabled={busy || !keyword.trim()} onClick={() => void onSerp()}>
                    {busy ? '…' : 'Найти вакансии'}
                </Button>
                <Button variant="primary" disabled={busy || !vacancyUrl.trim()} onClick={() => void onApply()}>
                    Откликнуться
                </Button>
                <Button
                    variant="secondary"
                    disabled={busy}
                    onClick={() => {
                        navigate(site.feedbackPath);
                        onClose();
                    }}
                >
                    Обратная связь
                </Button>
            </div>
            {(status || jobId) && (
                <p className={styles.meta}>
                    {jobId || '—'} · {status || '—'}
                    {lastEvent ? ` · ${lastEvent}` : ''}
                </p>
            )}
            {error && <p className={styles.error}>{error}</p>}
        </FormContainer>
    );
};

export default BoardApplyForm;
