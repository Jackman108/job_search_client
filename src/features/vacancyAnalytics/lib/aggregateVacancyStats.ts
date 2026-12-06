import type { Vacancy } from '@entities/vacancy';

export type DayBucket = {
    date: string;
    total: number;
    success: number;
    failed: number;
};

export type CompanyBucket = {
    name: string;
    total: number;
    success: number;
};

export type VacancyAnalytics = {
    total: number;
    success: number;
    failed: number;
    unknown: number;
    successRate: number;
    dayCount: number;
    avgPerDay: number;
    byDay: DayBucket[];
    topCompanies: CompanyBucket[];
    feedbackBuckets: { label: string; count: number }[];
};

function vacancyDate(v: Vacancy): string | null {
    const date = v.response_date_date || v.response_date?.split(' ')[0];
    return date?.trim() || null;
}

function isSuccess(status: string | undefined): boolean {
    return status === 'true';
}

function isFailed(status: string | undefined): boolean {
    return status === 'false';
}

/** Collapse long company tails into «Прочие». */
const TOP_COMPANY_LIMIT = 8;

export function aggregateVacancyStats(vacancies: Vacancy[]): VacancyAnalytics {
    const dayMap = new Map<string, DayBucket>();
    const companyMap = new Map<string, CompanyBucket>();
    const feedbackMap = new Map<string, number>();

    let success = 0;
    let failed = 0;
    let unknown = 0;

    for (const v of vacancies) {
        if (isSuccess(v.vacancy_status)) success += 1;
        else if (isFailed(v.vacancy_status)) failed += 1;
        else unknown += 1;

        const date = vacancyDate(v);
        if (date) {
            const bucket = dayMap.get(date) || { date, total: 0, success: 0, failed: 0 };
            bucket.total += 1;
            if (isSuccess(v.vacancy_status)) bucket.success += 1;
            if (isFailed(v.vacancy_status)) bucket.failed += 1;
            dayMap.set(date, bucket);
        }

        const name = (v.title_company || '').trim() || '—';
        const company = companyMap.get(name) || { name, total: 0, success: 0 };
        company.total += 1;
        if (isSuccess(v.vacancy_status)) company.success += 1;
        companyMap.set(name, company);

        const fb = (v.feedback_status || '').trim() || 'Без статуса отклика';
        feedbackMap.set(fb, (feedbackMap.get(fb) || 0) + 1);
    }

    const byDay = [...dayMap.values()].sort((a, b) => a.date.localeCompare(b.date));
    const dayCount = byDay.length;
    const total = vacancies.length;
    const successRate = success + failed > 0 ? success / (success + failed) : 0;

    const companiesSorted = [...companyMap.values()].sort((a, b) => b.total - a.total);
    const top = companiesSorted.slice(0, TOP_COMPANY_LIMIT);
    const rest = companiesSorted.slice(TOP_COMPANY_LIMIT);
    if (rest.length) {
        top.push({
            name: `Прочие (${rest.length})`,
            total: rest.reduce((n, c) => n + c.total, 0),
            success: rest.reduce((n, c) => n + c.success, 0),
        });
    }

    const feedbackBuckets = [...feedbackMap.entries()]
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count);

    return {
        total,
        success,
        failed,
        unknown,
        successRate,
        dayCount,
        avgPerDay: dayCount ? total / dayCount : 0,
        byDay,
        topCompanies: top,
        feedbackBuckets,
    };
}

export type RangeKey = '7' | '14' | '30' | 'all';

function toLocalYmd(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

export function filterVacanciesByRange(vacancies: Vacancy[], range: RangeKey, now = new Date()): Vacancy[] {
    if (range === 'all') return vacancies;
    const days = Number(range);
    const cutoff = new Date(now);
    cutoff.setHours(0, 0, 0, 0);
    cutoff.setDate(cutoff.getDate() - (days - 1));
    const cutoffKey = toLocalYmd(cutoff);

    return vacancies.filter((v) => {
        const date = vacancyDate(v);
        return Boolean(date && date >= cutoffKey);
    });
}
