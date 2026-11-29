import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './UnauthorizedMessage.module.css';

const UnauthorizedMessage: FC = () => {
    const { t } = useTranslation('errors');
    return (
        <section>
            <Link to="/" className={styles['home-button']}>
                {t('unauthorizedHome', { defaultValue: 'На главную' })}
            </Link>
            <div className={styles.errorMessage}>{t('unauthorized')}</div>
        </section>
    );
};

export default UnauthorizedMessage;
