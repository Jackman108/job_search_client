import { FC } from 'react';
import { getBoardSite, type BoardSiteId } from '@entities/boardSite';
import type { PanelProps } from '@type';
import BoardApplyForm from './BoardApplyForm/BoardApplyForm';
import BoardFeedbackPage from './BoardFeedbackPage/BoardFeedbackPage';
import BoardVacanciesPage from './BoardVacanciesPage/BoardVacanciesPage';

const page =
    (id: BoardSiteId, kind: 'vacancies' | 'feedback'): FC =>
    () => {
        const site = getBoardSite(id);
        return kind === 'vacancies' ? <BoardVacanciesPage site={site} /> : <BoardFeedbackPage site={site} />;
    };

const form =
    (id: BoardSiteId): FC<PanelProps> =>
    (props) => <BoardApplyForm {...props} site={getBoardSite(id)} />;

export const SuperJobVacanciesPage = page('superjob', 'vacancies');
export const SuperJobFeedbackPage = page('superjob', 'feedback');
export const SuperJobApplyForm = form('superjob');

export const AvitoVacanciesPage = page('avito', 'vacancies');
export const AvitoFeedbackPage = page('avito', 'feedback');
export const AvitoApplyForm = form('avito');

export const JsJobVacanciesPage = page('jsjob', 'vacancies');
export const JsJobFeedbackPage = page('jsjob', 'feedback');
export const JsJobApplyForm = form('jsjob');

export const TelegramApplyForm = form('telegram');
export const TelegramFeedbackPage = page('telegram', 'feedback');
