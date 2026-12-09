export interface NavItem {
  href: string
  label: string
  id: string
  requiresWork?: boolean
}

export const primaryNav: NavItem[] = [
  { href: '#work', id: 'work', label: 'Work', requiresWork: true },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#adviser', id: 'adviser', label: 'Package adviser' },
  { href: '#why', id: 'why', label: 'Studio' },
]

export const navCta = {
  label: 'Discuss your project',
  href: '#quote',
  id: 'quote',
}

export const footerNav: NavItem[] = [
  ...primaryNav,
  { href: '#process', id: 'process', label: 'Process' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  navCta,
]
