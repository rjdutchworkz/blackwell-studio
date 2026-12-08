export const SHOW_WORK = true

export const workSection = {
  title: 'Selected work',
  note: 'Speculative advertising for fictional brands.',
}

export interface WorkConcept {
  id: string
  approach: string
  headline: string
  description: string
  action: string
  alt: string
  direction: string
  format: 'wide' | 'portrait' | 'square'
  theme?: 'motors' | 'interiors' | 'fragrance'
  image: {
    stem: string
    widths: readonly number[]
    width: number
    height: number
  }
}

export interface WorkCampaign {
  id: string
  title: string
  category: string
  objective: string
  audience: string
  concepts: readonly [WorkConcept, ...WorkConcept[]]
}

const portraitWidths = [480, 720, 1080] as const
const squareWidths = [360, 720] as const

export const workCampaigns: readonly WorkCampaign[] = [
  {
    id: 'alderfen',
    title: 'Alderfen Motor House',
    category: 'Automotive',
    objective: 'Encourage considered buyers of premium estate cars to request an in-person test drive.',
    audience: 'Drivers comparing refined touring cars for weekends and longer journeys.',
    concepts: [
      {
        id: 'alderfen-road',
        approach: 'Product-led',
        headline: 'Take the long way.',
        description: 'Experience a touring car on the road before you decide.',
        action: 'Request a test drive',
        alt: 'An unbadged graphite estate car on a wet coastal road.',
        direction: 'A quiet coastal road puts the shape and road presence of the car first.',
        format: 'square',
        theme: 'motors',
        image: { stem: 'alderfen-road', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'alderfen-weekend',
        approach: 'Lifestyle-led',
        headline: 'Make a weekend of it.',
        description: 'See how a touring car fits the journeys you look forward to.',
        action: 'Request a test drive',
        alt: 'A view through the open tailgate toward a quiet coastal overlook.',
        direction: 'The open boot and weekend bag make the vehicle part of a believable trip.',
        format: 'square',
        theme: 'motors',
        image: { stem: 'alderfen-weekend', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'alderfen-route',
        approach: 'Concept-led',
        headline: 'Try more than the showroom.',
        description: 'Find out how the car feels on a road that asks something of it.',
        action: 'Request a test drive',
        alt: 'An aerial view of a winding coastal road with an estate car in a bend.',
        direction: 'The aerial route turns the idea of a more useful test drive into a single graphic image.',
        format: 'square',
        theme: 'motors',
        image: { stem: 'alderfen-route', widths: squareWidths, width: 720, height: 720 },
      }
    ]
  },
  {
    id: 'mereform',
    title: 'Mereform Kitchens',
    category: 'Kitchens & interiors',
    objective: 'Turn interest in bespoke kitchen design into qualified design consultations.',
    audience: 'Homeowners planning a premium renovation and comparing layout and material options.',
    concepts: [
      {
        id: 'mereform-routine',
        approach: 'Lifestyle-led',
        headline: 'Start with how you live.',
        description: 'A bespoke kitchen shaped around the way you cook and gather.',
        action: 'Request a design consultation',
        alt: 'A person sets down plates at a limestone kitchen island.',
        direction: 'Natural daylight and a small everyday gesture show how the room might feel in use.',
        format: 'square',
        theme: 'interiors',
        image: { stem: 'mereform-routine', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'mereform-joinery',
        approach: 'Product-led',
        headline: 'Every edge earns its place.',
        description: 'Explore the stone, oak and details up close.',
        action: 'Request a design consultation',
        alt: 'A smoked-oak drawer beneath a pale limestone worktop.',
        direction: 'The close crop makes joinery and the material transition the reason to look.',
        format: 'square',
        theme: 'interiors',
        image: { stem: 'mereform-joinery', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'mereform-layout',
        approach: 'Concept-led',
        headline: 'A kitchen should follow your day.',
        description: 'Start with the moves you make most, then design the room around them.',
        action: 'Request a design consultation',
        alt: 'An overhead kitchen composition with a board, sink and bowl.',
        direction: 'An overhead view connects everyday actions and puts the layout first.',
        format: 'square',
        theme: 'interiors',
        image: { stem: 'mereform-layout', widths: squareWidths, width: 720, height: 720 },
      }
    ]
  },
  {
    id: 'fenmere',
    title: 'Fenmere Parfums',
    category: 'Fragrance',
    objective: 'Encourage fragrance shoppers to sample Rain Ledger before committing to a full bottle.',
    audience: 'Fragrance buyers drawn to dry woods and cooler, mineral scent profiles.',
    concepts: [
      {
        id: 'fenmere-cedar',
        approach: 'Product-led',
        headline: 'Cedar after rain.',
        description: 'A dry wood scent with a cool mineral edge.',
        action: 'Request a sample',
        alt: 'A glass perfume bottle on wet slate beside a piece of cedar.',
        direction: 'The bottle and scent references are immediately legible through restrained product photography.',
        format: 'square',
        theme: 'fragrance',
        image: { stem: 'fenmere-cedar', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'fenmere-dusk',
        approach: 'Lifestyle-led',
        headline: 'For the hour the city goes quiet.',
        description: 'Wear Rain Ledger when you want something dry, cool and close.',
        action: 'Request a sample',
        alt: 'A perfume bottle on a window ledge overlooking a rainy city at dusk.',
        direction: 'The quiet window scene associates the scent with a specific evening ritual.',
        format: 'square',
        theme: 'fragrance',
        image: { stem: 'fenmere-dusk', widths: squareWidths, width: 720, height: 720 },
      },
      {
        id: 'fenmere-boundary',
        approach: 'Concept-led',
        headline: 'Rain, with a dry finish.',
        description: 'Cool air and cedar meet in Rain Ledger.',
        action: 'Request a sample',
        alt: 'A glass perfume bottle where dry cedar meets wet slate.',
        direction: 'The boundary between wet stone and dry wood is a visual counterpart to the scent.',
        format: 'square',
        theme: 'fragrance',
        image: { stem: 'fenmere-boundary', widths: squareWidths, width: 720, height: 720 },
      }
    ]
  },
  {
    id: 'halvard',
    title: 'Halvard Bakehouse',
    category: 'Sourdough bakery',
    objective: 'Give local shoppers a reason to visit the bakehouse for fresh sourdough.',
    audience: 'Nearby residents who choose their bread for its freshness and craft.',
    concepts: [{
      id: 'halvard',
      approach: 'Atmosphere-led',
      headline: 'Made while the city sleeps.',
      description: 'Sourdough, baked before dawn.',
      action: 'Find the bakehouse',
      alt: 'Loaves of bread in a warmly lit bakehouse window.',
      direction: 'A wide night scene with one lit window makes the early bake the story. Heavy, condensed type gives the bakery its own voice.',
      format: 'wide',
      image: { stem: 'halvard-4x5', widths: portraitWidths, width: 1080, height: 1350 },
    }],
  },
  {
    id: 'marlow',
    title: 'Marlow & Pitch',
    category: 'Piano tuning',
    objective: 'Prompt owners of long-untuned pianos to book an at-home visit.',
    audience: 'People with an acoustic piano at home who have been putting off a tune.',
    concepts: [{
      id: 'marlow',
      approach: 'Craft-led',
      headline: 'Your piano has been patient.',
      description: 'Tuning and care, at home.',
      action: 'Book a tuning',
      alt: 'A close-up of the copper strings inside a piano.',
      direction: 'A vertical poster brings the viewer close to the strings. Warm copper tones and a quiet line of copy make regular care feel worthwhile.',
      format: 'portrait',
      image: { stem: 'marlow-4x5', widths: portraitWidths, width: 1080, height: 1350 },
    }],
  },
  {
    id: 'ottervale',
    title: 'Ottervale',
    category: 'Merino throws',
    objective: 'Encourage shoppers to browse a collection of merino throws.',
    audience: 'Design-conscious homeware shoppers looking for warmth and natural materials.',
    concepts: [{
      id: 'ottervale',
      approach: 'Product-led',
      headline: 'Winter, on our terms.',
      description: 'Merino throws, woven slowly.',
      action: 'Explore the throws',
      alt: 'A folded charcoal throw on a pale stone plinth.',
      direction: 'A square still life puts the weave and weight of the throw in focus. Soft daylight and restrained type give the product room on the page.',
      format: 'square',
      image: { stem: 'ottervale-4x5', widths: portraitWidths, width: 1080, height: 1350 },
    }],
  },
]
