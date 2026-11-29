import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@app/providers/theme/useTheme';
import styles from './ThemeToggle.module.css';

const ThemeToggle: FC = () => {
    const { t } = useTranslation('header');
    const { theme, toggleTheme } = useTheme();
    const next = theme === 'dark' ? 'light' : 'dark';

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={toggleTheme}
            aria-label={t(next === 'light' ? 'header.themeToLight' : 'header.themeToDark')}
            title={t(next === 'light' ? 'header.themeToLight' : 'header.themeToDark')}
            data-theme-current={theme}
        >
            <span className={theme === 'dark' ? styles.sun : styles.moon} aria-hidden />
        </button>
    );
};

export default ThemeToggle;
