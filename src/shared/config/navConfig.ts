import type { AccessLevel } from '@utils';

export interface NavLinkConfig {
    path: string;
    labelKey: string;
    access: AccessLevel;
}

/** Top nav: HH first, then per-board vacancies (feedback via site page link / left form). */
export const navConfig: NavLinkConfig[] = [
    { path: '/', labelKey: 'nav.vacancies', access: 'auth' },
    { path: '/feedback', labelKey: 'nav.feedback', access: 'auth' },
    { path: '/sj', labelKey: 'nav.sjVacancies', access: 'auth' },
    { path: '/avito', labelKey: 'nav.avitoVacancies', access: 'auth' },
    { path: '/jsjob', labelKey: 'nav.jsjobVacancies', access: 'auth' },
    { path: '/tg', labelKey: 'nav.tg', access: 'auth' },
    { path: '/resume', labelKey: 'nav.resume', access: 'auth' },
    { path: '/learning', labelKey: 'nav.learning', access: 'auth' },
    { path: '/payments', labelKey: 'nav.payments', access: 'admin' },
    { path: '/subscriptions', labelKey: 'nav.subscriptions', access: 'admin' },
    { path: '/crypto-payments', labelKey: 'nav.cryptoPayments', access: 'admin' },
];
