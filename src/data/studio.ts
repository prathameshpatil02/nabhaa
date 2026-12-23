/**
 * ============================================================
 * NABHAA — Studio Content (EDIT HERE)
 * ============================================================
 * Source: company profile, About Us and Our Design Philosophy
 */

import { withBase } from '../utils/base'

const image = (file: string) => withBase(`/assets/images/collections/${file}`)

export const studio = {
  opening: 'LESS ABOUT FILLING SPACES. MORE ABOUT DEFINING THEM.',
  intro:
    "We don't just design spaces. We give them a sense of belonging. At NABHAA Designs, every space has a story waiting to unfold. Our approach goes beyond aesthetics, bringing together thoughtful planning, material exploration and a deep understanding of the people who inhabit each space.",
  sections: [
    {
      id: 'belonging',
      title: 'About us',
      text: 'From the first conceptual sketch to the finest finishing detail, we strive to create environments that feel timeless, purposeful and personal. We see design as a balance between imagination and functionality — where every element has an intention and every space has a character.',
      image: image('collection-living.jpg'),
      imageAlt: 'Living room interior with media wall, mural niche and marble floor',
      orientation: 'landscape' as const,
    },
    {
      id: 'philosophy',
      title: 'Our design philosophy',
      text: 'Less about filling spaces. More about defining them. We believe great design is not about how much you add, but how thoughtfully everything comes together. Our philosophy is rooted in simplicity, balance and individuality. We explore the relationship between light, form, texture and material to create spaces that are visually distinctive yet effortlessly functional.',
      image: image('dining.jpg'),
      imageAlt: 'Dining interior with floral wallcovering, brass globe chandelier and mirrored panels',
      orientation: 'portrait' as const,
    },
    {
      id: 'material',
      title: 'Material and detail',
      text: 'We value honest materials, purposeful details and compositions that stand the test of time. Every project is an opportunity to create something unique — something that doesn\'t just look beautiful, but feels right.',
      image: image('botanical-niche.jpg'),
      imageAlt: 'Botanical mural set within a softly lit architectural niche',
      orientation: 'portrait' as const,
    },
    {
      id: 'individuality',
      title: 'Individuality',
      text: 'Spaces that reflect individuality. Light, texture and composition are used to give each interior its own character, without filling a room for the sake of filling it.',
      image: image('collection-bedroom.jpg'),
      imageAlt: 'Bedroom with tropical mural, layered textiles and custom joinery',
      orientation: 'landscape' as const,
    },
    {
      id: 'intention',
      title: 'Intention',
      text: 'Every detail begins with intention. NABHAA — Designed with intent. Created to be experienced.',
      image: image('threshold.jpg'),
      imageAlt: 'Interior threshold with mandala wall detail, timber arch and warm lighting',
      orientation: 'portrait' as const,
    },
  ],
} as const
