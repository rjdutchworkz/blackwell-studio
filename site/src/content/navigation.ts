import { proposal } from './site'

export interface NavItem {
  href: string
  label: string
  id: string
  requiresWork?: boolean
}

export const primaryNav: NavItem[] = [
  { href: '#work', id: 'work', label: 'Work', requiresWork: true },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#why', id: 'why', label: 'Approach' },
  { href: '#process', id: 'process', label: 'Process' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
]

export const navCta = {
  label: proposal,
  href: '#quote',
  id: 'quote',
}

export const footerNav: NavItem[] = [...primaryNav, navCta]
