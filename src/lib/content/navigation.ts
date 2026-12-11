export type NavItem = { label: string; href: `/${string}` };

export const primaryNav: NavItem[] = [
	{ label: 'Studio', href: '/studio' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Principles', href: '/principles' },
	{ label: 'Contact', href: '/contact' }
];

export const footerNav: NavItem[] = [...primaryNav, { label: 'Privacy', href: '/privacy' }];
