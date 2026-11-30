export type NavigationMenuLink = {
    path: string;
    label: string;
};

export type NavigationMenuStack = {
    id: string;
    links: NavigationMenuLink[];
};

export type NavigationMenuGroup = {
    id: string;
    label: string;
    /** Flat links (tools/admin) or board stacks (vacancy over feedback). */
    links?: NavigationMenuLink[];
    stacks?: NavigationMenuStack[];
};
