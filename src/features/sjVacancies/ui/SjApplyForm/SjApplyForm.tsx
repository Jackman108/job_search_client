import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, FormContainer } from '@ui';
import type { PanelProps } from '@type';
import useSjJobs from '../../hooks/useSjJobs';
import styles from './SjApplyForm.module.css';

/** Left-panel SuperJob form: SERP → sj_vacancies, apply one URL. */
const SjApplyForm: FC<PanelProps> = ({ onClose }) => {
    const navigate = useNavigate();
    const { startSerp, startApply, jobId, status, lastEvent, busy, error } = useSjJobs();
    const [keyword, setKeyword] = useState('javascript');
    const [vacancyUrl, setVacancyUrl] = useState('');
    const [message, setMessage] = useState('');

    const onSerp = async () => {
        await startSerp(keyword);
        navigate('/sj');
    };

    const onApply = async () => {
        if (!vacancyUrl.trim()) return;
        await startApply(vacancyUrl, message);
        navigate('/sj');
    };

    return (
        <FormContainer token={null} onClose={onClose}>
            <h2>SuperJob · отклики</h2>
            <p className={styles.hint}>
                Свой контур: поиск пишет в sj_vacancies; отклик — SuperJob API (SUPERJOB_TOKEN + RESUME_ID).
            </p>
            <div className={styles.field}>
                <label htmlFor="sj-keyword">Ключевые слова (SERP)</label>
                <input id="sj-keyword" value={keyword} onChange={(e) => setKeyword(e.target.value)} disabled={busy} />
            </div>
            <div className={styles.field}>
                <label htmlFor="sj-url">URL вакансии (отклик)</label>
                <input
                    id="sj-url"
                    value={vacancyUrl}
                    onChange={(e) => setVacancyUrl(e.target.value)}
                    placeholder="https://www.superjob.ru/vacancies/…"
                    disabled={busy}
                />
            </div>
            <div className={styles.field}>
                <label htmlFor="sj-msg">Сопроводительное</label>
                <textarea
                    id="sj-msg"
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
                        navigate('/sj/feedback');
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

export default SjApplyForm;
