import type { Vacancy } from '@entities/vacancy';
import { aggregateVacancyStats, filterVacanciesByRange } from './aggregateVacancyStats';

const v = (partial: Partial<Vacancy> & Pick<Vacancy, 'id'>): Vacancy => ({
    title_vacancy: 'Role',
    url_vacancy: 'https://hh.ru/vacancy/1',
    title_company: 'Acme',
    url_company: '',
    vacancy_status: 'true',
    response_date: '2026-12-01 10:00',
    response_date_date: '2026-12-01',
    ...partial,
});

describe('aggregateVacancyStats', () => {
    it('builds day and company buckets', () => {
        const stats = aggregateVacancyStats([
            v({ id: 1, vacancy_status: 'true', response_date_date: '2026-12-01', title_company: 'A' }),
            v({ id: 2, vacancy_status: 'false', response_date_date: '2026-12-01', title_company: 'A' }),
            v({ id: 3, vacancy_status: 'true', response_date_date: '2026-12-02', title_company: 'B' }),
        ]);
        expect(stats.total).toBe(3);
        expect(stats.success).toBe(2);
        expect(stats.failed).toBe(1);
        expect(stats.byDay).toHaveLength(2);
        expect(stats.byDay[0].success).toBe(1);
        expect(stats.byDay[0].failed).toBe(1);
        expect(stats.topCompanies[0].name).toBe('A');
    });
});

describe('filterVacanciesByRange', () => {
    it('keeps only recent days', () => {
        const now = new Date('2026-12-06T12:00:00.000Z');
        const rows = [v({ id: 1, response_date_date: '2026-12-06' }), v({ id: 2, response_date_date: '2026-11-01' })];
        expect(filterVacanciesByRange(rows, '7', now)).toHaveLength(1);
        expect(filterVacanciesByRange(rows, 'all', now)).toHaveLength(2);
    });
});
