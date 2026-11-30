import type { AccessLevel } from '@utils';

export type NavGroupId = 'boards' | 'tools' | 'admin';

export interface NavLinkConfig {
    path: string;
    labelKey: string;
    access: AccessLevel;
    group: NavGroupId;
}

export const navGroupLabelKey: Record<NavGroupId, string> = {
    boards: 'nav.groupBoards',
    tools: 'nav.groupTools',
    admin: 'nav.groupAdmin',
};

/** Top nav: boards first, then workspace tools, admin last. */
export const navConfig: NavLinkConfig[] = [
    { path: '/', labelKey: 'nav.vacancies', access: 'auth', group: 'boards' },
    { path: '/feedback', labelKey: 'nav.feedback', access: 'auth', group: 'boards' },
    { path: '/sj', labelKey: 'nav.sjVacancies', access: 'auth', group: 'boards' },
    { path: '/avito', labelKey: 'nav.avitoVacancies', access: 'auth', group: 'boards' },
    { path: '/jsjob', labelKey: 'nav.jsjobVacancies', access: 'auth', group: 'boards' },
    { path: '/tg', labelKey: 'nav.tg', access: 'auth', group: 'boards' },
    { path: '/resume', labelKey: 'nav.resume', access: 'auth', group: 'tools' },
    { path: '/learning', labelKey: 'nav.learning', access: 'auth', group: 'tools' },
    { path: '/payments', labelKey: 'nav.payments', access: 'admin', group: 'admin' },
    { path: '/subscriptions', labelKey: 'nav.subscriptions', access: 'admin', group: 'admin' },
    { path: '/crypto-payments', labelKey: 'nav.cryptoPayments', access: 'admin', group: 'admin' },
];
