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
};
