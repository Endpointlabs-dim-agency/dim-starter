// The app's navigation: the ONE list every page's Navbar or AppShell uses.
// The builder writes it on the first build. When you add or remove a page,
// change it here once. Never write a nav array inside a page.
//   mainNav  — public pages, or every page of an app without owner pages.
//   ownerNav — owner-only pages (behind the owner gate).
export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [{ label: "Home", href: "/" }];
export const ownerNav: NavItem[] = [];
