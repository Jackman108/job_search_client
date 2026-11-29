export type NavigationMenuLink = {
    path: string;
    label: string;
};

export type NavigationMenuGroup = {
    id: string;
    label: string;
    links: NavigationMenuLink[];
};
