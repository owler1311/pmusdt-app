export interface NavItem {
    label: string;
    path: string;
}

export const ITEMS: NavItem[] = [
    {label: "Home", path: "/"},
    {label: "About Us", path: "/about"},
    {label: "Contact Us", path: "/contact"},
    {label: "Blog", path: "/blog"},
    {label: "FAQ", path: "/faq"},
]