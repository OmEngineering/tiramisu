export interface NavItem {
  label: string;
  href: string;
}

/** Main navigation (header + footer) */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#top' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

/** Additional footer-only links */
export const FOOTER_EXTRA_LINKS: NavItem[] = [
  { label: 'Location', href: '#location' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'FAQ', href: '#faq' },
];
