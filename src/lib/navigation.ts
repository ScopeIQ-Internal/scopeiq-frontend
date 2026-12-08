export interface NavLink {
  name: string;
  href: string;
}

/** Primary marketing navigation, shared by the navbar and footer. */
export const NAV_LINKS: NavLink[] = [
  { name: 'Product', href: '/#product' },
  { name: 'How it works', href: '/#how' },
  { name: 'AI insights', href: '/#ai' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const LINKEDIN_URL = 'https://www.linkedin.com/company/scopeiqq/';
