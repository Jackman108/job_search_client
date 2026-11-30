import type { TgInboxMessage } from '@entities/tgMessage';

/** Row can use POST /tg/apply (HH deep-link from TG inbox). */
export function isHhApplyEligible(row: TgInboxMessage): boolean {
    const site = row.targetSite || (row.hhVacancyUrl ? 'hh' : null);
    const href = row.primaryUrl || row.hhVacancyUrl || row.urls[0] || null;
    const hhUrl = row.hhVacancyUrl || (site === 'hh' ? href : null);
    return Boolean(hhUrl);
}

export function resolveHhVacancyUrl(row: TgInboxMessage): string | null {
    const site = row.targetSite || (row.hhVacancyUrl ? 'hh' : null);
    const href = row.primaryUrl || row.hhVacancyUrl || row.urls[0] || null;
    return row.hhVacancyUrl || (site === 'hh' ? href : null);
}