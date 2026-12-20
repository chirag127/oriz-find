// Shared kit shell settings for every Oriz Find page (header, sidebar, footer).
import type { FooterProps, HeaderProps, NavItem, SidebarProps } from '@chirag127/oriz-shell';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const nav: NavItem[] = [
  { label: 'Find', href: base },
  { label: 'Vet helplines', href: `${base}vet-helplines/` },
];

export const header: HeaderProps = {
  name: 'Oriz Find',
  section: 'Find',
  homeHref: base,
  nav,
  navLabel: 'Sections',
  allLabel: 'Find home',
};

export const sidebar: SidebarProps = {
  groups: [
    { label: 'Find', items: [{ label: 'Find home', href: base }] },
    { label: 'Helplines', items: [{ label: 'Vet helplines', href: `${base}vet-helplines/` }] },
  ],
};

export const footer: FooterProps = {
  name: 'Oriz Find',
  blurb: 'Ways to find the right page, number or place quickly.',
  sectionTitle: 'Find',
  links: nav,
};
