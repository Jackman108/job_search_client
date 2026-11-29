import type { BoardSiteConfig, BoardSiteId } from '../types/BoardSite.types';

export const boardSites: BoardSiteConfig[] = [
    {
        id: 'superjob',
        formTooltip: 'SuperJob · отклики',
        icon: '/icons/board-superjob.svg',
        vacanciesPath: '/sj',
        feedbackPath: '/sj/feedback',
        navVacanciesKey: 'nav.sjVacancies',
        navFeedbackKey: 'nav.sjFeedback',
        emptyHint: 'Своя таблица sj_vacancies. SERP/apply — форма слева → sj-jobs.',
        apiPrefix: '/sj',
        serpPath: '/sj/serp',
        applyPath: '/sj/apply',
        feedbackRefreshPath: '/sj/feedback/refresh',
        jobKinds: ['sjSerp', 'sjApply', 'sjFeedbackRefresh'],
        openLinkLabel: 'Открыть SuperJob',
        formHint: 'Свой контур: поиск пишет в sj_vacancies; отклик — SuperJob API.',
    },
    {
        id: 'avito',
        formTooltip: 'Avito · отклики',
        icon: '/icons/board-avito.svg',
        vacanciesPath: '/avito',
        feedbackPath: '/avito/feedback',
        navVacanciesKey: 'nav.avitoVacancies',
        navFeedbackKey: 'nav.avitoFeedback',
        emptyHint: 'Вакансии Avito — таблица avito_vacancies (не смешиваем с HH/TG).',
        apiPrefix: '/avito',
        serpPath: '/avito/serp',
        applyPath: '/avito/apply',
        feedbackRefreshPath: '/avito/feedback/refresh',
        jobKinds: ['avitoSerp', 'avitoApply', 'avitoFeedbackRefresh'],
        openLinkLabel: 'Открыть Avito',
        formHint: 'Контур Avito: SERP → avito_vacancies (harness или AVITO_SERP_URL); отклик — AVITO_APPLY_MODE=open.',
    },
    {
        id: 'jsjob',
        formTooltip: 'JS Job · отклики',
        icon: '/icons/board-jsjob.svg',
        vacanciesPath: '/jsjob',
        feedbackPath: '/jsjob/feedback',
        navVacanciesKey: 'nav.jsjobVacancies',
        navFeedbackKey: 'nav.jsjobFeedback',
        emptyHint: 'JS Job — SERP из TG @jsjobru → jsjob_vacancies; apply = open deep-link.',
        apiPrefix: '/jsjob',
        serpPath: '/jsjob/serp',
        applyPath: '/jsjob/apply',
        feedbackRefreshPath: '/jsjob/feedback/refresh',
        jobKinds: ['jsjobSerp', 'jsjobApply', 'jsjobFeedbackRefresh'],
        openLinkLabel: 'Открыть JS Job',
        formHint:
            'Live: поиск по каналу jsjobru; отклик — открытие внешней ссылки (на jsjob.ru нет кабинета кандидата как у HH).',
    },
    {
        id: 'telegram',
        formTooltip: 'Telegram · каналы',
        icon: '/icons/board-telegram.svg',
        vacanciesPath: '/tg',
        feedbackPath: '/tg/feedback',
        navVacanciesKey: 'nav.tg',
        navFeedbackKey: 'nav.tgFeedback',
        emptyHint: 'Открытые TG-каналы за 7 дней → tg_message (email/телефон в строке).',
    },
];

export function getBoardSite(id: BoardSiteId): BoardSiteConfig {
    const found = boardSites.find((b) => b.id === id);
    if (!found) throw new Error(`Unknown board site: ${id}`);
    return found;
}
