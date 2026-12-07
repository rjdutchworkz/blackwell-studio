export const SHOW_WORK = true

export const workSection = {
  title: 'Advertising examples',
  note: 'Sample ads for fictional brands.',
}

export const WORK_WIDTHS = [480, 720, 1080] as const

export interface WorkConcept {
  id: string
  title: string
  category: string
  headline: string
  description: string
  action: string
  alt: string
}

export const workConcepts: WorkConcept[] = [
  {
    id: 'halvard',
    title: 'Halvard Bakehouse',
    category: 'Sourdough bakery',
    headline: 'Made while the city sleeps.',
    description: 'Sourdough, baked before dawn.',
    action: 'Find the bakehouse',
    alt: 'Loaves of bread in a warmly lit bakehouse window.',
  },
  {
    id: 'marlow',
    title: 'Marlow & Pitch',
    category: 'Piano tuning',
    headline: 'Your piano has been patient.',
    description: 'Tuning and care, at home.',
    action: 'Book a tuning',
    alt: 'A close-up of the copper strings inside a piano.',
  },
  {
    id: 'ottervale',
    title: 'Ottervale',
    category: 'Merino throws',
    headline: 'Winter, on our terms.',
    description: 'Merino throws, woven slowly.',
    action: 'Explore the throws',
    alt: 'A folded charcoal throw on a pale stone plinth.',
  },
]
