import { getProjectBySlug, getRelatedProjects, projects } from '../data/projects'
import { site } from '../data/site'
import { renderFooter } from '../components/shared'
import { initReveals } from '../animations/reveals'
import { initLightbox } from '../components/Lightbox'
import { setHeaderInverse } from '../components/Header'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

const materialColors: Record<string, string> = {
  stone: '#D9C6B3',
  plaster: '#EFE9DE',
  timber: '#8A3F3A',
  wood: '#8A3F3A',
  teak: '#6B3E2E',
  oak: '#A67C52',
  brass: '#B18A52',
  concrete: '#9A9590',
  marble: '#E8E4DC',
  steel: '#4A4744',
  brick: '#8A3F3A',
  earth: '#B7A993',
  linen: '#E7DFD2',
  cane: '#C4A574',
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
      title: `Project not found — ${site.name}`,
      description: site.seo.description,
      render() {
        return `
          <main id="main" class="page not-found">
            <p class="eyebrow">404</p>
            <h1 class="display display-md">This project could not be found.</h1>
            <a class="btn btn--maroon" href="${withBase('/projects')}" data-link>Back to projects</a>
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
    inverseHeader: true,
    render() {
      return `
        <main id="main" class="page" style="padding-top:0">
          <section class="project-detail-hero-bleed">
            <div class="media project-detail-hero-bleed__media">
              <img src="${project.cover.src}" alt="${project.cover.alt}" fetchpriority="high" decoding="async" />
            </div>
            <div class="project-detail-hero-bleed__veil"></div>
            <div class="container project-detail-hero-bleed__copy">
              <p class="eyebrow">Project ${project.number}</p>
              <h1 class="display display-lg">${project.title}</h1>
              <p class="project-detail-hero-bleed__meta">
                ${project.location} · ${project.year} · ${project.typology}
              </p>
            </div>
          </section>

          <section class="section section-tight">
            <div class="container project-facts reveal">
              <div class="meta-item"><span>Location</span><strong>${project.location}</strong></div>
              <div class="meta-item"><span>Year</span><strong>${project.year}</strong></div>
              <div class="meta-item"><span>Typology</span><strong>${project.typology}</strong></div>
              <div class="meta-item"><span>Area</span><strong>${project.area}</strong></div>
              <div class="meta-item"><span>Services</span><strong>${project.services.join(' · ')}</strong></div>
              <div class="meta-item"><span>Status</span><strong>${project.status}</strong></div>
            </div>
          </section>

          <section class="section section-tight">
            <div class="container">
              <p class="project-statement reveal">${project.statement}</p>
            </div>
          </section>

          <section class="section section-tight">
            <div class="container project-gallery">
              ${gallery
                .map(
                  (image, i) => `
                <button
                  type="button"
                  class="media clip-reveal"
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
                <p class="eyebrow" style="margin-bottom:1rem">Narrative</p>
                <p class="lede" style="max-width:40rem">${project.philosophy}</p>
              </div>
              <div class="reveal">
                <p class="eyebrow" style="margin-bottom:1rem">Spatial sequence</p>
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

          <section class="section section-tight">
            <div class="container">
              <p class="eyebrow reveal" style="margin-bottom:1.25rem">Materials</p>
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

          <section class="section section-tight">
            <div class="container">
              <div class="section-heading reveal">
                <p class="eyebrow">Continue</p>
                <h2 class="display display-sm">Related projects</h2>
              </div>
              <div class="related-grid">
                ${related
                  .map(
                    (item) => `
                  <a class="journal-card reveal" href="${withBase(`/projects/${item.slug}`)}" data-link data-cursor="VIEW">
                    <div class="media">
                      <img src="${item.cover.src}" alt="${item.cover.alt}" loading="lazy" decoding="async" />
                    </div>
                    <div class="journal-card__meta">
                      <span>${item.number}</span>
                      <span>${item.city}</span>
                    </div>
                    <h3 class="journal-card__title">${item.title}</h3>
                  </a>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <section class="container page-next reveal">
            <div>
              <p class="page-next__label">Next project</p>
              <a href="${withBase(`/projects/${next.slug}`)}" data-link>
                <h2 class="page-next__title">${next.title}</h2>
              </a>
            </div>
            <a class="btn btn--maroon" href="${withBase('/projects')}" data-link>All projects</a>
          </section>

          ${renderFooter()}
        </main>
      `
    },
    afterMount() {
      setHeaderInverse(true)
      initReveals()
      const hero = document.querySelector<HTMLElement>('.project-detail-hero-bleed')
      const syncHeader = () => {
        if (!hero) return
        setHeaderInverse(hero.getBoundingClientRect().bottom > 120)
      }
      window.addEventListener('scroll', syncHeader, { passive: true })
      syncHeader()

      const lightboxCleanup = initLightbox()
      return () => {
        window.removeEventListener('scroll', syncHeader)
        setHeaderInverse(false)
        lightboxCleanup()
      }
    },
  }
}
