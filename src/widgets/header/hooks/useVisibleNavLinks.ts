import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthSession } from '@features/auth';
import { useProfile } from '@features/profile';
import { useFeatureFlags } from '@shared/hooks';
import { navConfig, navGroupLabelKey, type NavBoardStack, type NavGroupId } from '@shared/config/navConfig';
import type { NavigationMenuGroup, NavigationMenuStack } from '@shared/ui/NavigationMenu/NavigationMenu.types';

const GROUP_ORDER: NavGroupId[] = ['boards', 'tools', 'admin'];
const STACK_ORDER: NavBoardStack[] = ['hh', 'jsjob', 'superjob', 'avito', 'telegram'];

export const useVisibleNavLinks = (): NavigationMenuGroup[] => {
    const { canAccess } = useAuthSession();
    const { t } = useTranslation('header');
    const { userProfile } = useProfile();
    const flags = userProfile?.board_flags;
    const { isEnabled } = useFeatureFlags();

    return useMemo(() => {
        const boardOk = (flag?: 'hh' | 'jsjob') => {
            if (!flag) return true;
            if (!flags) return flag === 'hh';
            return flags[flag] === true;
        };

        return GROUP_ORDER.map((id) => {
            const items = navConfig.filter(
                (item) =>
                    item.group === id && canAccess(item.access) && boardOk(item.boardFlag) && isEnabled(item.feature),
            );
            if (items.length === 0) return null;

            if (id === 'boards') {
                const byStack = new Map<NavBoardStack, NavigationMenuStack>();
                for (const item of items) {
                    const sk = item.stack;
                    if (!sk) continue;
                    const cur = byStack.get(sk) || { id: sk, links: [] };
                    cur.links.push({ path: item.path, label: t(item.labelKey) });
                    byStack.set(sk, cur);
                }
                const stacks = STACK_ORDER.map((sk) => byStack.get(sk)).filter(Boolean) as NavigationMenuStack[];
                if (stacks.length === 0) return null;
                return { id, label: t(navGroupLabelKey[id]), stacks };
            }

            return {
                id,
                label: t(navGroupLabelKey[id]),
                links: items.map((item) => ({ path: item.path, label: t(item.labelKey) })),
            };
        }).filter(Boolean) as NavigationMenuGroup[];
    }, [canAccess, t, flags, isEnabled]);
};
