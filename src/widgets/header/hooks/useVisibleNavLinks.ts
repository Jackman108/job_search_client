import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthSession } from '@features/auth';
import { navConfig, navGroupLabelKey, type NavGroupId } from '@shared/config/navConfig';

export interface VisibleNavLink {
    path: string;
    label: string;
}

export interface VisibleNavGroup {
    id: NavGroupId;
    label: string;
    links: VisibleNavLink[];
}

const GROUP_ORDER: NavGroupId[] = ['boards', 'tools', 'admin'];

export const useVisibleNavLinks = (): VisibleNavGroup[] => {
    const { canAccess } = useAuthSession();
    const { t } = useTranslation('header');

    return useMemo(() => {
        const buckets = new Map<NavGroupId, VisibleNavLink[]>();
        for (const item of navConfig) {
            if (!canAccess(item.access)) continue;
            const list = buckets.get(item.group) || [];
            list.push({ path: item.path, label: t(item.labelKey) });
            buckets.set(item.group, list);
        }
        return GROUP_ORDER.filter((id) => (buckets.get(id) || []).length > 0).map((id) => ({
            id,
            label: t(navGroupLabelKey[id]),
            links: buckets.get(id) || [],
        }));
    }, [canAccess, t]);
};
