import { ButtonConfig } from '@type';
import ResumeButton from '@features/resume/ui/ResumeButton/ResumeButton';
import SearchForm from '@features/vacancies/ui/SearchForm/SearchForm';
import { AvitoApplyForm, JsJobApplyForm, TelegramApplyForm } from '@features/boardShell';
import { SjApplyForm } from '@features/sjVacancies';
import SubscriptionPanel from '../../subscription/ui/SubscriptionPanel';
import ProfilePanel from '../../profile/ui/ProfilePanel';
import { NotificationsPanel } from '@features/notifications';

export const layoutConfig: ButtonConfig<any>[] = [
    {
        icon: '/icons/run.svg',
        tooltipText: 'HH · отправка заявок',
        Component: SearchForm,
        position: 'left',
        requiresAuth: true,
        jobKind: 'sendFeedback',
        jobKinds: ['sendFeedback', 'getFeedback'],
    },
    {
        icon: '/icons/board-superjob.svg',
        tooltipText: 'SuperJob · отклики',
        Component: SjApplyForm,
        position: 'left',
        requiresAuth: true,
        jobKind: 'sjSerp',
        jobKinds: ['sjSerp', 'sjApply'],
        feature: 'superjob',
    },
    {
        icon: '/icons/board-avito.svg',
        tooltipText: 'Avito · отклики',
        Component: AvitoApplyForm,
        position: 'left',
        requiresAuth: true,
        jobKind: 'avitoSerp',
        jobKinds: ['avitoSerp', 'avitoApply'],
        feature: 'avito',
    },
    {
        icon: '/icons/board-jsjob.svg',
        tooltipText: 'JS Job · отклики',
        Component: JsJobApplyForm,
        position: 'left',
        requiresAuth: true,
        jobKind: 'jsjobSerp',
        jobKinds: ['jsjobSerp', 'jsjobApply'],
        feature: 'jsjob',
    },
    {
        icon: '/icons/board-telegram.svg',
        tooltipText: 'Telegram · каналы',
        Component: TelegramApplyForm,
        position: 'left',
        requiresAuth: true,
        jobKind: 'tgIngest',
        jobKinds: ['tgIngest'],
        feature: 'telegram',
    },
    {
        icon: '/icons/profile.svg',
        tooltipText: 'Профиль',
        Component: ProfilePanel,
        position: 'right',
    },
    {
        icon: '/icons/bell.svg',
        tooltipText: 'Уведомления',
        Component: NotificationsPanel,
        position: 'right',
        requiresAuth: true,
    },
    {
        icon: '/icons/resume.svg',
        tooltipText: 'Резюме',
        Component: ResumeButton,
        position: 'right',
        requiresAuth: true,
        jobKind: 'syncResume',
        jobKinds: ['syncResume'],
    },
    {
        icon: '/icons/subscribe.svg',
        tooltipText: 'Подписки',
        Component: SubscriptionPanel,
        position: 'right',
        requiresAuth: true,
    },
];
