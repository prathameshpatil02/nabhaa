/**
 * ============================================================
 * NABHAA — Studio Collections (EDIT HERE)
 * ============================================================
 * Interiors drawn from the company profile.
 * These are spatial studies from the studio portfolio, not invented named projects.
 */

import { withBase } from '../utils/base'

const image = (file: string) => withBase(`/assets/images/collections/${file}`)

export type ProjectLayout = 'wide' | 'medium' | 'full' | 'narrow' | 'split'
export type ProjectOrientation = 'landscape' | 'portrait'

export interface ProjectImage {
  src: string
  alt: string
  orientation?: ProjectOrientation
}

export interface Project {
  id: string
  slug: string
  number: string
  title: string
  typology: string
  location?: string
  city?: string
  year?: string
  area?: string
  services: string[]
  status?: string
  cover: ProjectImage
  secondary?: ProjectImage
  gallery: ProjectImage[]
  materials: string[]
  statement: string
  philosophy: string
  sequence: string[]
  layout: ProjectLayout
  orientation: ProjectOrientation
  featured: boolean
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'living',
    number: '01',
    title: 'Living',
    typology: 'Residential Interior',
    services: ['Interior Architecture & Design', 'Residential Interiors'],
    layout: 'wide',
    orientation: 'landscape',
    featured: true,
    cover: {
      src: image('collection-living.jpg'),
      alt: 'Living room with layered ceiling, media wall, mural niche and marble floor',
    },
    secondary: {
      src: image('botanical-niche.jpg'),
      alt: 'Botanical mural niche with warm cove lighting',
      orientation: 'portrait',
    },
    gallery: [
      {
        src: image('collection-living.jpg'),
        alt: 'Living room with layered ceiling, media wall, mural niche and marble floor',
        orientation: 'landscape',
      },
      {
        src: image('botanical-niche.jpg'),
        alt: 'Botanical mural niche with warm cove lighting',
        orientation: 'portrait',
      },
    ],
    materials: ['Marble', 'Textured wall finish', 'Timber joinery', 'Brass lighting', 'Mural'],
    statement:
      'A living room composed as a sequence of layers — ceiling, wall, niche and floor — so the room feels defined rather than filled.',
    philosophy:
      'The media wall, botanical niche and seating sit in one clear composition. Light is used to edge the architecture, and each surface has a role in the story of the room.',
    sequence: [
      'Arrival across the marble floor',
      'Seating gathered toward the media wall',
      'Botanical niche as a lit pause in the plan',
    ],
  },
  {
    id: '02',
    slug: 'bedroom',
    number: '02',
    title: 'Bedroom',
    typology: 'Residential Interior',
    services: ['Residential Interiors', 'Furniture & Custom Design'],
    layout: 'full',
    orientation: 'landscape',
    featured: true,
    cover: {
      src: image('collection-bedroom.jpg'),
      alt: 'Bedroom with botanical mural, sage textiles and integrated bedside joinery',
    },
    gallery: [
      {
        src: image('collection-bedroom.jpg'),
        alt: 'Bedroom with botanical mural, sage textiles and integrated bedside joinery',
        orientation: 'landscape',
      },
    ],
    materials: ['Custom joinery', 'Upholstered headboard', 'Mural', 'Linen', 'Warm lighting'],
    statement:
      'A bedroom designed for rest: quiet joinery, a botanical mural and lighting that stays close to the bed.',
    philosophy:
      'Storage, bedside surfaces and seating are drawn into the architecture so the room remains calm. Texture and a muted palette give the space individuality without excess.',
    sequence: [
      'Wardrobe wall as a quiet threshold',
      'Bed set against the mural',
      'Desk and shelving for daily use',
    ],
  },
  {
    id: '03',
    slug: 'media-lounge',
    number: '03',
    title: 'Media Lounge',
    typology: 'Residential Interior',
    services: ['Interior Architecture & Design', 'Furniture & Custom Design'],
    layout: 'split',
    orientation: 'landscape',
    featured: true,
    cover: {
      src: image('collection-media.jpg'),
      alt: 'Media lounge with textured plaster wall, marble console and mirrored panels',
    },
    secondary: {
      src: image('media-wall.jpg'),
      alt: 'Media wall with patterned panel, timber console and cove lighting',
      orientation: 'portrait',
    },
    gallery: [
      {
        src: image('collection-media.jpg'),
        alt: 'Media lounge with textured plaster wall, marble console and mirrored panels',
        orientation: 'landscape',
      },
      {
        src: image('media-wall.jpg'),
        alt: 'Media wall with patterned panel, timber console and cove lighting',
        orientation: 'portrait',
      },
    ],
    materials: ['Textured plaster', 'Marble', 'Mirror', 'Brass detailing', 'Upholstery'],
    statement:
      'A compact lounge where the television wall, console and seating are composed as one interior.',
    philosophy:
      'Texture, reflection and a restrained palette keep the room visually rich without crowding it. Storage and display sit within the architecture of the wall.',
    sequence: [
      'Joinery wall with open shelving',
      'Media wall in textured plaster',
      'Mirrored plane reflecting the seating',
    ],
  },
  {
    id: '04',
    slug: 'study',
    number: '04',
    title: 'Study',
    typology: 'Workspace',
    services: ['Commercial & Workspace Design', 'Furniture & Custom Design'],
    layout: 'narrow',
    orientation: 'portrait',
    featured: true,
    cover: {
      src: image('collection-study.jpg'),
      alt: 'Study with botanical mural, custom desk, lit shelving and integrated storage',
      orientation: 'portrait',
    },
    secondary: {
      src: image('botanical-niche.jpg'),
      alt: 'Botanical mural detail from the same interior language',
      orientation: 'portrait',
    },
    gallery: [
      {
        src: image('collection-study.jpg'),
        alt: 'Study with botanical mural, custom desk, lit shelving and integrated storage',
        orientation: 'portrait',
      },
      {
        src: image('botanical-niche.jpg'),
        alt: 'Close view of the botanical mural and warm cove lighting',
        orientation: 'portrait',
      },
    ],
    materials: ['Timber floor', 'Custom desk', 'Mural', 'Lacquered storage', 'Cove lighting'],
    statement:
      'A room arranged around a botanical niche, a continuous desk and quiet storage, with space kept for rest.',
    philosophy:
      'The room is planned around use: a continuous work surface, concealed storage, a botanical backdrop and a rest setting held in one lit composition.',
    sequence: [
      'Window and mural as the far wall',
      'Desk and storage running the length of the room',
      'A rest setting kept close to the work surface',
    ],
  },
  {
    id: '05',
    slug: 'dining',
    number: '05',
    title: 'Dining',
    typology: 'Residential Interior',
    services: ['Residential Interiors', 'Furniture & Custom Design'],
    layout: 'medium',
    orientation: 'portrait',
    featured: false,
    cover: {
      src: image('dining.jpg'),
      alt: 'Dining interior with floral wallcovering, brass globe chandelier and mirrored panels',
      orientation: 'portrait',
    },
    secondary: {
      src: image('dining-chandelier.jpg'),
      alt: 'Brass globe chandelier against the floral dining wall',
      orientation: 'landscape',
    },
    gallery: [
      {
        src: image('dining.jpg'),
        alt: 'Dining interior with floral wallcovering, brass globe chandelier and mirrored panels',
        orientation: 'portrait',
      },
      {
        src: image('dining-chandelier.jpg'),
        alt: 'Brass globe chandelier against the floral dining wall',
        orientation: 'landscape',
      },
    ],
    materials: ['Floral wallcovering', 'Brass', 'Mirror', 'Marble'],
    statement:
      'A dining setting defined by pattern, reflection and a single lighting gesture above the table.',
    philosophy:
      'The floral wall, brass frames and chandelier give the room its identity. Mirrors extend the space without adding more furniture.',
    sequence: [
      'Chandelier marking the centre of the table',
      'Floral wall as the backdrop',
      'Mirrored panels opening the room',
    ],
  },
  {
    id: '06',
    slug: 'threshold',
    number: '06',
    title: 'Threshold',
    typology: 'Residential Interior',
    services: ['Interior Architecture & Design', 'Space Planning & Layout Development'],
    layout: 'wide',
    orientation: 'portrait',
    featured: false,
    cover: {
      src: image('threshold.jpg'),
      alt: 'Interior threshold with mandala wall, timber arch and warm lighting',
      orientation: 'portrait',
    },
    gallery: [
      {
        src: image('threshold.jpg'),
        alt: 'Interior threshold with mandala wall, timber arch and warm lighting',
        orientation: 'portrait',
      },
    ],
    materials: ['Timber', 'Decorative wall finish', 'Glass screen', 'Warm lighting'],
    statement:
      'A threshold between rooms, composed with a timber arch, a lit niche and a patterned wall.',
    philosophy:
      'The passage is treated as a designed moment. Light, material and a crafted opening give the transition its own character.',
    sequence: [
      'Patterned wall and pendant lighting',
      'Timber arch framing the next room',
      'Screened opening holding privacy and light',
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(
    (project) => project.slug === slug || project.id === slug || project.number === slug,
  )
}

export function getRelatedProjects(slug: string, count = 3): Project[] {
  return projects.filter((project) => project.slug !== slug && project.id !== slug).slice(0, count)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured)
}
