import { FC } from 'react';
import { NavLink } from 'react-router-dom';
import type { NavigationMenuGroup, NavigationMenuLink } from './NavigationMenu.types';
import styles from './NavigationMenu.module.css';

interface NavigationMenuProps {
    groups: NavigationMenuGroup[];
    mobileOpen?: boolean;
    onNavigate?: () => void;
}

const LinkItem: FC<{ link: NavigationMenuLink; onNavigate?: () => void; compact?: boolean }> = ({
    link,
    onNavigate,
    compact,
}) => (
    <NavLink
        to={link.path}
        end={link.path === '/'}
        className={({ isActive }) =>
            `${styles.navLink} ${compact ? styles.navLinkCompact : ''} ${isActive ? styles.navLinkActive : ''}`
        }
        onClick={onNavigate}
    >
        {link.label}
    </NavLink>
);

const NavigationMenu: FC<NavigationMenuProps> = ({ groups, mobileOpen = false, onNavigate }) => {
    if (groups.length === 0) return null;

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
                    {group.stacks && group.stacks.length > 0 ? (
                        <div className={styles.stacks}>
                            {group.stacks.map((stack) => (
                                <div key={stack.id} className={styles.stack}>
                                    {stack.links.map((link) => (
                                        <LinkItem key={link.path} link={link} onNavigate={onNavigate} compact />
                                    ))}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.links}>
                            {(group.links || []).map((link) => (
                                <LinkItem key={link.path} link={link} onNavigate={onNavigate} />
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </nav>
    );
};

export default NavigationMenu;
export type { NavigationMenuGroup, NavigationMenuLink, NavigationMenuStack } from './NavigationMenu.types';
