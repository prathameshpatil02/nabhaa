/**
 * ============================================================
 * NABHAA — Services Data (EDIT HERE)
 * ============================================================
 * Source: company profile, What We Do
 */

import { withBase } from '../utils/base'

const image = (file: string) => withBase(`/assets/images/collections/${file}`)

export interface Service {
  id: string
  title: string
  short: string
  description: string
  image: string
  imageAlt: string
}

export const servicesIntro = {
  eyebrow: 'What we do',
  title: 'A complete approach to shaping spaces.',
} as const

export const services: Service[] = [
  {
    id: 'interior-architecture',
    title: 'Interior Architecture & Design',
    short: 'Spaces composed with intent.',
    description:
      'We shape interiors as complete spatial stories — planning, volume, material and detail working together so every element has intention.',
    image: image('collection-living.jpg'),
    imageAlt: 'Living interior with layered ceiling, media wall and marble floor',
  },
  {
    id: 'residential',
    title: 'Residential Interiors',
    short: 'Homes that feel personal and lasting.',
    description:
      'Homes designed around the people who live there — rooms that feel natural, function easily and hold a sense of belonging.',
    image: image('collection-bedroom.jpg'),
    imageAlt: 'Bedroom interior with botanical mural and integrated joinery',
  },
  {
    id: 'commercial',
    title: 'Commercial & Workspace Design',
    short: 'Places that support how people work and gather.',
    description:
      'Workspaces and commercial interiors planned for clarity, comfort and character, with layouts that serve daily use.',
    image: image('collection-study.jpg'),
    imageAlt: 'Study and workspace with custom desk, storage and botanical mural',
  },
  {
    id: 'space-planning',
    title: 'Space Planning & Layout Development',
    short: 'Plans that unlock the possibilities of a room.',
    description:
      'We study circulation, proportion and adjacency so each layout supports lifestyle, function and the character of the space.',
    image: image('threshold.jpg'),
    imageAlt: 'Interior threshold with timber arch, screen and layered lighting',
  },
  {
    id: 'visualisation',
    title: '3D Visualisation & Rendering',
    short: 'See the space before it is built.',
    description:
      'Visual studies help refine form, light, material and atmosphere before work begins on site.',
    image: image('collection-media.jpg'),
    imageAlt: 'Media lounge interior with textured plaster wall and marble console',
  },
  {
    id: 'furniture',
    title: 'Furniture & Custom Design',
    short: 'Pieces made for the room they belong to.',
    description:
      'Custom furniture, joinery and detailing are developed as part of the interior, so storage, seating and surfaces belong to the whole composition.',
    image: image('dining.jpg'),
    imageAlt: 'Dining interior with floral wall, brass globe chandelier and mirrored panels',
  },
  {
    id: 'drawings',
    title: 'Working & Technical Drawings',
    short: 'Drawings that carry the design into making.',
    description:
      'Detailed drawings, material selections and technical documentation keep the original concept precise through fabrication and installation.',
    image: image('botanical-niche.jpg'),
    imageAlt: 'Botanical mural niche framed by warm cove lighting',
  },
  {
    id: 'coordination',
    title: 'Design Coordination & Execution',
    short: 'From drawing to a finished, lived-in space.',
    description:
      'We coordinate the work on site with care, protecting the original vision through execution and finishing.',
    image: image('kitchen-site.jpg'),
    imageAlt: 'Interior during execution, with ceiling details and joinery in progress',
  },
]
