import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './SearchForm.module.css';

type Props = {
    checked: boolean;
    recorded: boolean;
    gate: string | null;
    apiError: string | null;
    onCheckedChange: (checked: boolean) => void;
};

export function HhConsentField({ checked, recorded, gate, apiError, onCheckedChange }: Props) {
    const { t } = useTranslation('legal');

    return (
        <>
            <label className={styles.hhConsent}>
                <input
                    type="checkbox"
                    checked={checked || recorded}
                    onChange={(e) => onCheckedChange(e.target.checked)}
                />
                <span>
                    {t('hh.label')} (
                    <Link to="/legal/hh-consent" target="_blank" rel="noreferrer">
                        {t('nav.hhConsent')}
                    </Link>
                    )
                </span>
            </label>
            {gate ? <p className={styles.hhConsentErr}>{gate}</p> : null}
            {apiError ? <p className={styles.hhConsentErr}>{apiError}</p> : null}
        </>
    );
}
