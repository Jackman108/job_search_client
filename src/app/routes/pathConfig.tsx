import React, { lazy } from 'react';
import type { AccessLevel } from '@utils';

const VacanciesTable = lazy(() => import('@features/vacancies/ui/VacanciesTable/VacanciesTable'));
const FeedbackTable = lazy(() => import('@features/feedback/ui/FeedbackTable/FeedbackTable'));
const ResumeSection = lazy(() => import('@features/resume/ui/ResumeSection/ResumeSection'));
const LearningPage = lazy(() => import('@features/learning').then((m) => ({ default: m.LearningPage })));
const TgInboxPage = lazy(() => import('@features/tgInbox').then((m) => ({ default: m.TgInboxPage })));
const TgOutreachPage = lazy(() => import('@features/tgOutreach').then((m) => ({ default: m.TgOutreachPage })));
const PaymentTable = lazy(() => import('@features/payments/ui/admin/payment/PaymentTable/PaymentTable'));
const CryptoPaymentTable = lazy(
    () => import('@features/payments/ui/admin/crypto_payment/CryptoPaymentTable/CryptoPaymentTable'),
);
const SubscriptionTable = lazy(() => import('@features/subscription/ui/admin/SubscriptionTable/SubscriptionTable'));
const PaymentSuccess = lazy(() => import('@ui').then((module) => ({ default: module.PaymentSuccess })));
const PaymentError = lazy(() => import('@ui').then((module) => ({ default: module.PaymentError })));
const ServerError = lazy(() => import('@ui').then((module) => ({ default: module.ServerError })));

const SuperJobVacanciesPage = lazy(() => import('@features/sjVacancies').then((m) => ({ default: m.SjVacanciesPage })));
const SuperJobFeedbackPage = lazy(() => import('@features/sjVacancies').then((m) => ({ default: m.SjFeedbackPage })));
const AvitoVacanciesPage = lazy(() => import('@features/boardShell').then((m) => ({ default: m.AvitoVacanciesPage })));
const AvitoFeedbackPage = lazy(() => import('@features/boardShell').then((m) => ({ default: m.AvitoFeedbackPage })));
const JsJobVacanciesPage = lazy(() => import('@features/boardShell').then((m) => ({ default: m.JsJobVacanciesPage })));
const JsJobFeedbackPage = lazy(() => import('@features/boardShell').then((m) => ({ default: m.JsJobFeedbackPage })));
const TelegramFeedbackPage = lazy(() =>
    import('@features/boardShell').then((m) => ({ default: m.TelegramFeedbackPage })),
);

export interface AppRouteConfig {
    path: string;
    element: React.ReactElement;
    access: AccessLevel;
}

export const routes: AppRouteConfig[] = [
    { path: '/', element: <VacanciesTable />, access: 'auth' },
    { path: '/feedback', element: <FeedbackTable />, access: 'auth' },
    { path: '/sj', element: <SuperJobVacanciesPage />, access: 'auth' },
    { path: '/sj/feedback', element: <SuperJobFeedbackPage />, access: 'auth' },
    { path: '/avito', element: <AvitoVacanciesPage />, access: 'auth' },
    { path: '/avito/feedback', element: <AvitoFeedbackPage />, access: 'auth' },
    { path: '/jsjob', element: <JsJobVacanciesPage />, access: 'auth' },
    { path: '/jsjob/feedback', element: <JsJobFeedbackPage />, access: 'auth' },
    { path: '/tg', element: <TgInboxPage />, access: 'auth' },
    { path: '/tg-inbox', element: <TgInboxPage />, access: 'auth' },
    { path: '/tg/outreach', element: <TgOutreachPage />, access: 'auth' },
    { path: '/tg/feedback', element: <TelegramFeedbackPage />, access: 'auth' },
    { path: '/resume', element: <ResumeSection />, access: 'auth' },
    { path: '/learning', element: <LearningPage />, access: 'auth' },
    { path: '/payments', element: <PaymentTable />, access: 'admin' },
    { path: '/subscriptions', element: <SubscriptionTable />, access: 'admin' },
    { path: '/payment/success', element: <PaymentSuccess />, access: 'public' },
    { path: '/payment/error', element: <PaymentError />, access: 'public' },
    { path: '/crypto-payments', element: <CryptoPaymentTable />, access: 'admin' },
    { path: '/server-error', element: <ServerError />, access: 'public' },
];
