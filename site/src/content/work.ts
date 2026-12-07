export const SHOW_WORK = true

export const workSection = {
  title: 'Selected work',
  note: 'Speculative advertising concepts for fictional brands.',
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
  objective: string
  audience: string
  direction: string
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
    objective: 'Give local shoppers a reason to visit the bakehouse for fresh sourdough.',
    audience: 'Nearby residents who choose their bread for its freshness and craft.',
    direction: 'A wide night scene with one lit window makes the early bake the story. Heavy, condensed type gives the bakery its own voice.',
  },
  {
    id: 'marlow',
    title: 'Marlow & Pitch',
    category: 'Piano tuning',
    headline: 'Your piano has been patient.',
    description: 'Tuning and care, at home.',
    action: 'Book a tuning',
    alt: 'A close-up of the copper strings inside a piano.',
    objective: 'Prompt owners of long-untuned pianos to book an at-home visit.',
    audience: 'People with an acoustic piano at home who have been putting off a tune.',
    direction: 'A vertical poster brings the viewer close to the strings. Warm copper tones and a quiet line of copy make regular care feel worthwhile.',
  },
  {
    id: 'ottervale',
    title: 'Ottervale',
    category: 'Merino throws',
    headline: 'Winter, on our terms.',
    description: 'Merino throws, woven slowly.',
    action: 'Explore the throws',
    alt: 'A folded charcoal throw on a pale stone plinth.',
    objective: 'Encourage shoppers to browse a collection of merino throws.',
    audience: 'Design-conscious homeware shoppers looking for warmth and natural materials.',
    direction: 'A square still life puts the weave and weight of the throw in focus. Soft daylight and restrained type give the product room on the page.',
  },
]
