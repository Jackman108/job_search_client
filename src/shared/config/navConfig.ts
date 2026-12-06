import type { AccessLevel } from '@utils';
import type { OptionalFeature } from './features';

export type NavGroupId = 'boards' | 'tools' | 'admin';

/** Board stack: vacancies link above feedback in header. */
export type NavBoardStack = 'hh' | 'jsjob' | 'superjob' | 'avito' | 'telegram';

export interface NavLinkConfig {
    path: string;
    labelKey: string;
    access: AccessLevel;
    group: NavGroupId;
    /** When set, header renders vacancy→feedback as a vertical stack. */
    stack?: NavBoardStack;
    /** Profile board_flags key; omit = always show (tools/admin). */
    boardFlag?: 'hh' | 'jsjob';
    /** Product feature flag (`GET /config`); omit = core, always on. */
    feature?: OptionalFeature;
}

export const navGroupLabelKey: Record<NavGroupId, string> = {
    boards: 'nav.groupBoards',
    tools: 'nav.groupTools',
    admin: 'nav.groupAdmin',
};

/** Top nav: per-board vacancy over feedback, then tools, admin. */
export const navConfig: NavLinkConfig[] = [
    { path: '/', labelKey: 'nav.vacancies', access: 'auth', group: 'boards', stack: 'hh', boardFlag: 'hh' },
    { path: '/feedback', labelKey: 'nav.feedback', access: 'auth', group: 'boards', stack: 'hh', boardFlag: 'hh' },
    {
        path: '/jsjob',
        labelKey: 'nav.jsjobVacancies',
        access: 'auth',
        group: 'boards',
        stack: 'jsjob',
        boardFlag: 'jsjob',
        feature: 'jsjob',
    },
    {
        path: '/jsjob/feedback',
        labelKey: 'nav.jsjobFeedback',
        access: 'auth',
        group: 'boards',
        stack: 'jsjob',
        boardFlag: 'jsjob',
        feature: 'jsjob',
    },
    {
        path: '/sj',
        labelKey: 'nav.sjVacancies',
        access: 'auth',
        group: 'boards',
        stack: 'superjob',
        feature: 'superjob',
    },
    {
        path: '/sj/feedback',
        labelKey: 'nav.sjFeedback',
        access: 'auth',
        group: 'boards',
        stack: 'superjob',
        feature: 'superjob',
    },
    {
        path: '/avito',
        labelKey: 'nav.avitoVacancies',
        access: 'auth',
        group: 'boards',
        stack: 'avito',
        feature: 'avito',
    },
    {
        path: '/avito/feedback',
        labelKey: 'nav.avitoFeedback',
        access: 'auth',
        group: 'boards',
        stack: 'avito',
        feature: 'avito',
    },
    { path: '/tg', labelKey: 'nav.tg', access: 'auth', group: 'boards', stack: 'telegram', feature: 'telegram' },
    {
        path: '/tg/outreach',
        labelKey: 'nav.tgOutreach',
        access: 'auth',
        group: 'boards',
        stack: 'telegram',
        feature: 'tgOutreach',
    },
    { path: '/resume', labelKey: 'nav.resume', access: 'auth', group: 'tools' },
    { path: '/analytics', labelKey: 'nav.analytics', access: 'auth', group: 'tools' },
    /** Always on: job-hunt / course-app (quizzes, tests) via REACT_APP_LEARN_URL. */
    { path: '/learning', labelKey: 'nav.learning', access: 'auth', group: 'tools' },
    { path: '/payments', labelKey: 'nav.payments', access: 'admin', group: 'admin' },
    { path: '/subscriptions', labelKey: 'nav.subscriptions', access: 'admin', group: 'admin' },
    { path: '/crypto-payments', labelKey: 'nav.cryptoPayments', access: 'admin', group: 'admin', feature: 'crypto' },
];
