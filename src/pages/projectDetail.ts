import { getProjectBySlug, getRelatedProjects, projects } from '../data/projects'
import { site } from '../data/site'
import { renderFooter } from '../components/shared'
import { initReveals } from '../animations/reveals'
import { initLightbox } from '../components/Lightbox'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

const materialColors: Record<string, string> = {
  marble: '#E8E4DC',
  timber: '#8A3F3A',
  wood: '#8A3F3A',
  brass: '#B18A52',
  mural: '#8A6A4A',
  linen: '#E7DFD2',
  plaster: '#D9C6B3',
  mirror: '#C9C4BC',
  joinery: '#C4A574',
  upholstery: '#B7A993',
  wallcovering: '#C9A3A8',
  glass: '#D5DDE3',
  lighting: '#C4A574',
  textile: '#B7A993',
  floor: '#C4B7A4',
  lacquer: '#EFE9DE',
}

function swatchFor(material: string): string {
  const key = Object.keys(materialColors).find((k) => material.toLowerCase().includes(k))
  return materialColors[key || ''] || '#B7A993'
}

function nextProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return projects[0]
  return projects[(index + 1) % projects.length]
}

export function projectDetailPage(slug: string): PageModule {
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: `Collection not found — ${site.name}`,
      description: site.seo.description,
      render() {
        return `
          <main id="main" class="page not-found">
            <p class="eyebrow">404</p>
            <h1 class="display display-md">This collection could not be found.</h1>
            <a class="btn btn--maroon" href="${withBase('/projects')}" data-link>Back to collections</a>
          </main>
        `
      },
    }
  }

  const related = getRelatedProjects(project.slug)
  const gallery = [...project.gallery]
  const next = nextProject(project.slug)

  return {
    title: `${project.title} — ${site.name}`,
    description: project.statement,
    image: project.cover.src,
    render() {
      return `
        <main id="main" class="page">
          <section class="project-open project-open--bleed${project.orientation === 'portrait' ? ' project-open--portrait' : ''}">
            <div class="project-open__media reveal">
              <img src="${project.cover.src}" alt="${project.cover.alt}" fetchpriority="high" decoding="async" />
            </div>
            <div class="project-open__intro reveal">
              <p class="eyebrow">${project.typology}</p>
              <h1 class="display display-lg">${project.title}</h1>
              <p class="lede">${site.studioName}</p>
            </div>
          </section>

          <section class="section-tight">
            <div class="container project-facts reveal">
              <div class="meta-item"><span>Collection</span><strong>${project.number}</strong></div>
              <div class="meta-item"><span>Typology</span><strong>${project.typology}</strong></div>
              <div class="meta-item"><span>Services</span><strong>${project.services.join(' · ')}</strong></div>
            </div>
          </section>

          <section class="section-tight">
            <div class="container">
              <p class="project-statement reveal">${project.statement}</p>
            </div>
          </section>

          <section class="section">
            <div class="container project-gallery ${gallery.length === 1 ? 'project-gallery--single' : ''} ${project.orientation === 'portrait' ? 'project-gallery--portrait' : ''}">
              ${gallery
                .map(
                  (image, i) => `
                <button
                  type="button"
                  class="media clip-reveal${(image.orientation ?? project.orientation) === 'portrait' ? ' media--portrait' : ''}"
                  data-lightbox="${image.src}"
                  data-lightbox-alt="${image.alt}"
                  data-cursor="EXPLORE"
                  aria-label="Open image ${i + 1}"
                >
                  <img src="${image.src}" alt="${image.alt}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
                </button>
              `,
                )
                .join('')}
            </div>
          </section>

          <section class="section">
            <div class="container project-deep">
              <div class="reveal">
                <p class="eyebrow" style="margin-bottom:0.85rem">Narrative</p>
                <p class="lede">${project.philosophy}</p>
              </div>
              <div class="reveal">
                <p class="eyebrow" style="margin-bottom:0.85rem">Spatial sequence</p>
                <ol class="sequence-list">
                  ${project.sequence
                    .map(
                      (step, i) => `
                    <li>
                      <span>${String(i + 1).padStart(2, '0')}</span>
                      <div>${step}</div>
                    </li>
                  `,
                    )
                    .join('')}
                </ol>
              </div>
            </div>
          </section>

          <section class="section-tight">
            <div class="container">
              <p class="eyebrow reveal" style="margin-bottom:1rem">Materials</p>
              <ul class="material-swatches reveal">
                ${project.materials
                  .map(
                    (material) => `
                  <li>
                    <span class="material-swatches__chip" style="background:${swatchFor(material)}"></span>
                    <span>${material}</span>
                  </li>
                `,
                  )
                  .join('')}
              </ul>
            </div>
          </section>

          <section class="section">
            <div class="container">
              <div class="section-heading reveal">
                <p class="eyebrow">Continue</p>
                <h2 class="display display-sm">More collections</h2>
              </div>
              <div class="related-grid">
                ${related
                  .map(
                    (item) => `
                  <a class="journal-card reveal${item.orientation === 'portrait' ? ' journal-card--portrait' : ''}" href="${withBase(`/projects/${item.slug}`)}" data-link data-cursor="VIEW">
                    <div class="media">
                      <img src="${item.cover.src}" alt="${item.cover.alt}" loading="lazy" decoding="async" />
                    </div>
                    <h3 class="journal-card__title">${item.title}</h3>
                    <p class="journal-card__meta"><span>${item.typology}</span></p>
                  </a>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <section class="container page-next reveal">
            <div>
              <p class="page-next__label">Next collection</p>
              <a href="${withBase(`/projects/${next.slug}`)}" data-link>
                <h2 class="page-next__title">${next.title}</h2>
              </a>
            </div>
            <a class="btn btn--maroon" href="${withBase('/projects')}" data-link>All collections</a>
          </section>

          ${renderFooter()}
        </main>
      `
    },
    afterMount() {
      initReveals()
      return initLightbox()
    },
  }
}
