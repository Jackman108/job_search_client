import { FC } from 'react';
import { NavLink } from 'react-router-dom';
import type { NavigationMenuGroup } from './NavigationMenu.types';
import styles from './NavigationMenu.module.css';

interface NavigationMenuProps {
    groups: NavigationMenuGroup[];
    /** Mobile drawer open — desktop ignores. */
    mobileOpen?: boolean;
    onNavigate?: () => void;
}

const NavigationMenu: FC<NavigationMenuProps> = ({ groups, mobileOpen = false, onNavigate }) => {
    if (groups.length === 0) {
        return null;
    }

    return (
        <nav
            className={`${styles.nav} ${mobileOpen ? styles.navOpen : ''}`}
            aria-label="Main"
            data-open={mobileOpen ? 'true' : undefined}
        >
            {groups.map((group, gi) => (
                <div key={group.id} className={styles.group} role="group" aria-label={group.label}>
                    {gi > 0 ? <span className={styles.divider} aria-hidden /> : null}
                    <span className={styles.groupLabel}>{group.label}</span>
                    <div className={styles.links}>
                        {group.links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === '/'}
                                className={({ isActive }) =>
                                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                                }
                                onClick={onNavigate}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    );
};

export default NavigationMenu;
export type { NavigationMenuGroup, NavigationMenuLink } from './NavigationMenu.types';
