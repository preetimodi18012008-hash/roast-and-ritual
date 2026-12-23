export type PageRoute = '/' | '/about' | '/menu' | '/experience' | '/contact';

export interface NavItem {
  label: string;
  path: PageRoute;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' },
];
