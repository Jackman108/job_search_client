import { useTranslation } from 'react-i18next';
import styles from './LanguageSwitcher.module.css';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const active = (i18n.resolvedLanguage || i18n.language || 'ru').slice(0, 2);

    const changeLanguage = async (lng: string) => {
        try {
            await i18n.changeLanguage(lng);
        } catch (error) {
            console.error('Error changing language:', error);
        }
    };

    return (
        <div className={styles.switcher} role="group" aria-label="Language">
            <button
                type="button"
                className={`${styles.btn} ${active === 'ru' ? styles.btnActive : ''}`}
                onClick={() => changeLanguage('ru')}
                aria-pressed={active === 'ru'}
            >
                RU
            </button>
            <button
                type="button"
                className={`${styles.btn} ${active === 'en' ? styles.btnActive : ''}`}
                onClick={() => changeLanguage('en')}
                aria-pressed={active === 'en'}
            >
                EN
            </button>
        </div>
    );
};

export default LanguageSwitcher;
