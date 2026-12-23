import { site } from '../data/site'
import { getFeaturedProjects, projects } from '../data/projects'
import { services, servicesIntro } from '../data/services'
import { processIntro, processSteps } from '../data/process'
import { renderFooter, sectionHeading } from '../components/shared'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

const featured = getFeaturedProjects()
const heroProject = projects.find((project) => project.slug === 'living') ?? featured[0] ?? projects[0]
const featureProject = featured[0] ?? projects[0]

export const homePage: PageModule = {
  title: site.seo.title,
  description: site.seo.description,
  image: heroProject?.cover.src,
  render() {
    return `
      <main id="main" class="page">
        <section class="home-hero" aria-label="Studio collection">
          <div class="home-hero__frame">
            <div class="home-hero__media">
              <img
                src="${heroProject.cover.src}"
                alt="${heroProject.cover.alt}"
                fetchpriority="high"
                decoding="async"
              />
            </div>
            <div class="home-hero__caption">
              <p class="eyebrow">${heroProject.title}</p>
              <p class="eyebrow">${site.descriptor}</p>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container home-intro reveal">
            <img
              class="home-intro__mark"
              src="${site.logo.maroon}"
              alt=""
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
            />
            <p class="eyebrow">${site.studioName}</p>
            <h1>${site.statement}</h1>
            <p class="lede">${site.manifesto}</p>
            <a class="btn btn--maroon" href="${withBase('/studio')}" data-link>About the studio</a>
          </div>
        </section>

        <section class="section-tight">
          <div class="container">
            <div class="home-categories reveal">
              ${projects
                .map(
                  (project) =>
                    `<a href="${withBase(`/projects/${project.slug}`)}" data-link>${project.title}</a>`,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section home-works-section">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Studio collections',
              title: 'Spaces that reflect individuality',
              actionLabel: 'View all',
              actionHref: '/projects',
            })}
          </div>
          <div class="collections-mosaic">
            ${projects
              .map(
                (project, index) => `
              <a
                class="collection-card reveal collection-card--${index + 1}${project.orientation === 'portrait' ? ' collection-card--portrait' : ''}"
                href="${withBase(`/projects/${project.slug}`)}"
                data-link
                data-cursor="VIEW"
              >
                <div class="media collection-card__media">
                  <img src="${project.cover.src}" alt="${project.cover.alt}" loading="lazy" decoding="async" />
                </div>
                <div class="collection-card__meta">
                  <h3 class="collection-card__title">${project.title}</h3>
                  <span class="collection-card__detail">${project.typology}</span>
                </div>
              </a>
            `,
              )
              .join('')}
          </div>
        </section>

        <section class="section">
          <div class="container home-philosophy reveal">
            <p class="eyebrow">Philosophy</p>
            <p>${site.tagline}</p>
            <a class="btn btn--maroon" href="${withBase('/studio')}" data-link>Our philosophy</a>
          </div>
        </section>

        <section class="section">
          <div class="container">
            ${sectionHeading({
              eyebrow: servicesIntro.eyebrow,
              title: servicesIntro.title,
              actionLabel: 'All services',
              actionHref: '/services',
            })}
            <div class="home-services">
              ${services
                .map(
                  (service) => `
                <a class="home-service reveal" href="${withBase('/services')}" data-link>
                  <h3 class="home-service__title">${service.title}</h3>
                  <p class="home-service__text">${service.short}</p>
                </a>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section home-feature-section">
          <div class="home-feature reveal">
            <div class="media home-feature__media">
              <img
                src="${featureProject.cover.src}"
                alt="${featureProject.cover.alt}"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="home-feature__copy">
              <p class="eyebrow">Collection</p>
              <h2 class="display display-md">${featureProject.title}</h2>
              <p class="lede">${featureProject.statement}</p>
              <a class="btn btn--maroon" href="${withBase(`/projects/${featureProject.slug}`)}" data-link>
                View collection
              </a>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-heading reveal">
              <p class="eyebrow">${processIntro.eyebrow}</p>
              <h2 class="display display-sm">${processIntro.title}</h2>
            </div>
            <ol class="process-list">
              ${processSteps
                .map(
                  (step) => `
                <li class="process-item reveal">
                  <span class="process-item__id">${step.id}</span>
                  <div>
                    <h3 class="process-item__title">${step.title}</h3>
                    <p class="process-item__text">${step.text}</p>
                  </div>
                </li>
              `,
                )
                .join('')}
            </ol>
          </div>
        </section>

        <section class="section">
          <div class="container contact-invite reveal">
            <p class="eyebrow">Let's connect</p>
            <h2 class="display display-md">${site.closing}</h2>
            <p class="lede">Call ${site.phone} or write to ${site.email}.</p>
            <a class="btn btn--maroon" href="${withBase('/contact')}" data-link>Get in touch</a>
          </div>
        </section>

        ${renderFooter()}
      </main>
    `
  },
  afterMount() {
    initReveals()
  },
}
