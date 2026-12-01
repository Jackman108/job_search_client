import { FC } from 'react';
import { Link } from 'react-router-dom';
import { LanguageSwitcher, ThemeToggle } from '@ui';
import NavigationMenu from '@shared/ui/NavigationMenu/NavigationMenu';
import { useTranslation } from 'react-i18next';
import { useVisibleNavLinks } from '../hooks/useVisibleNavLinks';
import useMobileNav from '../hooks/useMobileNav';
import styles from './Header.module.css';

const Header: FC = () => {
    const { t } = useTranslation('header');
    const groups = useVisibleNavLinks();
    const { open, toggle, close } = useMobileNav();

    return (
        <header className={styles.header}>
            <div className={styles.bar}>
                <Link to="/" className={styles.logo} aria-label={t('header.title')} onClick={close}>
                    <span className={styles.mark} aria-hidden />
                    <span className={styles.logoText}>
                        <span className={styles.brand}>{t('header.brand')}</span>
                        <span className={styles.tag}>{t('header.title')}</span>
                    </span>
                </Link>

                <div className={styles.desktopNav}>
                    <NavigationMenu groups={groups} />
                </div>

                <div className={styles.controls}>
                    <ThemeToggle />
                    <LanguageSwitcher />
                    <button
                        type="button"
                        className={`${styles.menuBtn} ${open ? styles.menuBtnOpen : ''}`}
                        aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        onClick={toggle}
                    >
                        <span className={styles.menuBar} aria-hidden />
                        <span className={styles.menuBar} aria-hidden />
                        <span className={styles.menuBar} aria-hidden />
                    </button>
                </div>
            </div>

            <div id="mobile-nav" className={styles.mobileSlot}>
                <NavigationMenu groups={groups} mobileOpen={open} onNavigate={close} />
            </div>
            {open ? (
                <button type="button" className={styles.scrim} aria-label={t('header.closeMenu')} onClick={close} />
            ) : null}
        </header>
    );
};

export default Header;
