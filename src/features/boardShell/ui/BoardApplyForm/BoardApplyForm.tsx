import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, FormContainer } from '@ui';
import type { PanelProps } from '@type';
import type { BoardSiteConfig } from '@entities/boardSite';
import styles from './BoardApplyForm.module.css';

type Props = PanelProps & { site: BoardSiteConfig };

/** Left-panel form shell per board (HH SearchForm twin until site APIs land). */
const BoardApplyForm: FC<Props> = ({ onClose, site }) => {
    const navigate = useNavigate();

    return (
        <FormContainer token={null} onClose={onClose}>
            <h2>{site.formTooltip}</h2>
            <p className={styles.hint}>
                Своя форма и своя таблица вакансий/откликов — не смешиваем с HH/TG. SuperJob уже читает /sj/*; SERP —
                следующий шаг.
            </p>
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
};

export default BoardApplyForm;
