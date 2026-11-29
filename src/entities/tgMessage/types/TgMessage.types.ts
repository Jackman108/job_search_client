export type TgBoardSite = 'hh' | 'superjob' | 'avito' | 'jsjob';

export type TgInboxMessage = {
    id: string;
    sourceId: number;
    channelUsername: string | null;
    messageId: string;
    title: string | null;
    company: string | null;
    hhVacancyUrl: string | null;
    primaryUrl: string | null;
    targetSite: TgBoardSite | string | null;
    urls: string[];
    contactEmail?: string | null;
    contactPhone?: string | null;
    postedAt?: string | null;
    ingestedAt: string;
};
