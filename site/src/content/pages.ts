import { seo } from './site'

export const pageMeta = {
  '/': {
    title: seo.title,
    description: seo.description,
  },
  '/privacy': {
    title: 'Privacy statement: Blackwell Studio',
    description: 'Draft privacy statement for Blackwell Studio. Pending owner and legal review.',
  },
  '/terms': {
    title: 'Creative services terms: Blackwell Studio',
    description:
      'Draft creative services terms and cancellation terms for Blackwell Studio. Pending owner and legal review. Services for business clients only.',
  },
} as const

export type PublicPath = keyof typeof pageMeta
