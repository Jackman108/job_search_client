/** Shared board vacancy/feedback DTOs (SJ / Avito / JS Job). */
export type BoardVacancy = {
    id: string;
    titleVacancy: string | null;
    urlVacancy: string | null;
    titleCompany: string | null;
    urlCompany: string | null;
    vacancyStatus: string | null;
    responseDate: string | null;
    contactEmail: string | null;
    contactPhone: string | null;
    postedAt: string | null;
};

export type BoardFeedback = {
    id: string;
    vacancyId: string;
    feedbackText: string | null;
    feedbackDate: string | null;
    responseStatus: string | null;
    titleVacancy: string | null;
    titleCompany: string | null;
};
