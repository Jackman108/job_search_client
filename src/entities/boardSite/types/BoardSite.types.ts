import type { HhJobKind } from '@type';

/** Job boards with their own form + vacancies + feedback (HH is separate legacy). */
export type BoardSiteId = 'superjob' | 'avito' | 'jsjob' | 'telegram';

export type BoardSiteConfig = {
    id: BoardSiteId;
    /** Left sidebar tooltip */
    formTooltip: string;
    icon: string;
    vacanciesPath: string;
    feedbackPath: string;
    navVacanciesKey: string;
    navFeedbackKey: string;
    /** Empty-state copy until SERP/API wired */
    emptyHint: string;
    /** API list prefix without trailing slash, e.g. `/avito` */
    apiPrefix?: string;
    serpPath?: '/avito/serp' | '/jsjob/serp' | '/sj/serp';
    applyPath?: '/avito/apply' | '/jsjob/apply' | '/sj/apply';
    feedbackRefreshPath?: '/avito/feedback/refresh' | '/jsjob/feedback/refresh' | '/sj/feedback/refresh';
    jobKinds?: HhJobKind[];
    openLinkLabel?: string;
    formHint?: string;
};
