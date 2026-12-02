import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

export function Footer() {
    const { t } = useTranslation('legal');

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p className={styles.mark}>{t('footer.mark')}</p>
                <nav className={styles.links} aria-label={t('footer.navLabel')}>
                    <Link to="/legal/privacy">{t('nav.privacy')}</Link>
                    <Link to="/legal/consent">{t('nav.consent')}</Link>
                    <Link to="/legal/hh-consent">{t('nav.hhConsent')}</Link>
                    <Link to="/legal/terms">{t('nav.terms')}</Link>
                </nav>
                <p className={styles.note}>{t('footer.draftNote')}</p>
            </div>
        </footer>
    );
}

export default Footer;
