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
        emptyHint: 'Вакансии SuperJob появятся после SERP/API (своя таблица sj_vacancies).',
    },
    {
        id: 'avito',
        formTooltip: 'Avito · отклики',
        icon: '/icons/board-avito.svg',
        vacanciesPath: '/avito',
        feedbackPath: '/avito/feedback',
        navVacanciesKey: 'nav.avitoVacancies',
        navFeedbackKey: 'nav.avitoFeedback',
        emptyHint: 'Вакансии Avito — отдельная таблица avito_vacancies (не смешиваем с HH/TG).',
    },
    {
        id: 'jsjob',
        formTooltip: 'JS Job · отклики',
        icon: '/icons/board-jsjob.svg',
        vacanciesPath: '/jsjob',
        feedbackPath: '/jsjob/feedback',
        navVacanciesKey: 'nav.jsjobVacancies',
        navFeedbackKey: 'nav.jsjobFeedback',
        emptyHint: 'JS Job — отдельный контур jsjob_vacancies + форма слева.',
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
