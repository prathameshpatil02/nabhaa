/**
 * ============================================================
 * NABHAA — Site Content (EDIT HERE)
 * ============================================================
 * Source: NABHAA DESIGNS_COMPANY PROFILE.pdf
 */

import { withBase } from '../utils/base'

export const site = {
  name: 'NABHAA',
  studioName: 'NABHAA Design Studio',
  descriptor: 'INTERIOR DESIGN · SPATIAL STORYTELLING',
  tagline: 'Thoughtful by nature. Timeless by design.',
  statement: 'Less about filling spaces. More about defining them.',
  manifesto:
    'NABHAA Designs believes every space has a story waiting to unfold. Thoughtful planning, material exploration and a deep understanding of the people who inhabit each space shape environments that feel timeless, purposeful and personal.',
  aboutLead: "We don't just design spaces. We give them a sense of belonging.",
  closing: 'Designed with intent. Created to be experienced.',
  url: 'https://nabhaadesignstudio.com',
  email: 'nabhaastudio@gmail.com',
  phone: '+91 89752 01571',
  phoneHref: 'tel:+918975201571',
  location: '',
  logo: {
    primary: withBase('/assets/logo/nabhaa-butterfly.png'),
    vector: withBase('/assets/logo/nabhaa-logo-from-vector.png'),
    pdf: withBase('/assets/logo/nabhaa-logo-vector.pdf'),
    svg: withBase('/assets/logo/nabhaa-butterfly.svg'),
    stackedDescriptor: withBase('/assets/logo/nabhaa-lockup-stacked-descriptor.png'),
    stacked: withBase('/assets/logo/nabhaa-lockup-stacked.png'),
    horizontal: withBase('/assets/logo/nabhaa-lockup-horizontal.png'),
    horizontalReversed: withBase('/assets/logo/nabhaa-lockup-horizontal-reversed.png'),
    symbolOnly: withBase('/assets/logo/nabhaa-symbol-only.png'),
    maroon: withBase('/assets/logo/nabhaa-butterfly-maroon.png'),
    white: withBase('/assets/logo/nabhaa-butterfly-white.png'),
    charcoal: withBase('/assets/logo/nabhaa-butterfly-charcoal.png'),
    socialIvory: withBase('/assets/brand/og-ivory.png'),
    socialMaroon: withBase('/assets/brand/og-maroon.png'),
    favicon: withBase('/favicon.ico'),
    appleTouch: withBase('/assets/logo/favicon-180.png'),
    alt: 'NABHAA — stylized architectural butterfly mark',
  },
  typography: {
    display: 'Cormorant Garamond',
    sans: 'Manrope',
    note: 'Editorial serif for headlines; Manrope for navigation and body.',
  },
  seo: {
    title: 'NABHAA — Interior Design · Spatial Storytelling',
    description:
      'NABHAA Design Studio creates interiors that feel timeless, purposeful and personal. Less about filling spaces. More about defining them.',
  },
} as const

export const navLinks = [
  { label: 'Collections', href: '/projects' },
  { label: 'Studio', href: '/studio' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
] as const

export type NavLink = (typeof navLinks)[number]
