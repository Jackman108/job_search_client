import { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui';
import { useTranslation } from 'react-i18next';
import { useAccountData } from '../../hooks/useAccountData';
import styles from './ProfileDataSection.module.css';

type Props = {
    onDeleted: () => void;
};

export const ProfileDataSection: FC<Props> = ({ onDeleted }) => {
    const { t } = useTranslation('profile');
    const { exportJson, deleteAccount, busy, error } = useAccountData();
    const [confirm, setConfirm] = useState(false);

    return (
        <section className={styles.box} aria-label={t('data.title')}>
            <h3 className={styles.title}>{t('data.title')}</h3>
            <p className={styles.hint}>
                {t('data.hint')}{' '}
                <Link to="/legal/privacy" target="_blank" rel="noreferrer">
                    {t('data.privacyLink')}
                </Link>
            </p>
            <div className={styles.actions}>
                <Button variant="secondary" disabled={busy} onClick={() => void exportJson()}>
                    {t('button.exportData')}
                </Button>
                {!confirm ? (
                    <Button variant="danger" disabled={busy} onClick={() => setConfirm(true)}>
                        {t('button.deleteAccount')}
                    </Button>
                ) : (
                    <>
                        <Button
                            variant="danger"
                            disabled={busy}
                            onClick={async () => {
                                const ok = await deleteAccount();
                                if (ok) onDeleted();
                            }}
                        >
                            {t('button.deleteConfirm')}
                        </Button>
                        <Button variant="secondary" disabled={busy} onClick={() => setConfirm(false)}>
                            {t('button.cancelProfile')}
                        </Button>
                    </>
                )}
            </div>
            {error ? <p className={styles.err}>{error}</p> : null}
        </section>
    );
};

export default ProfileDataSection;
