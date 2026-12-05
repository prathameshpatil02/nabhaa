import { site } from '../data/site'
import { getFeaturedProjects, projects } from '../data/projects'
import { services } from '../data/services'
import { journalArticles } from '../data/journal'
import { renderFooter, sectionHeading } from '../components/shared'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

const featured = getFeaturedProjects()
const heroProject = featured[0] ?? projects[0]
const selectedWorks = featured.slice(0, 3)
const featureProject = featured[1] ?? featured[0] ?? projects[0]
const servicePreview = services.slice(0, 5)
const journalPreview = journalArticles.slice(0, 3)
const categories = Array.from(new Set(projects.map((p) => p.typology))).slice(0, 5)

export const homePage: PageModule = {
  title: site.seo.title,
  description: site.seo.description,
  image: heroProject?.cover.src,
  render() {
    return `
      <main id="main" class="page">
        <section class="home-hero" aria-label="Featured interior">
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
              <p class="eyebrow">${heroProject.location}</p>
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
            <p class="eyebrow">${site.name}</p>
            <h1>${site.statement}</h1>
            <p class="lede">${site.manifesto}</p>
            <a class="btn btn--maroon" href="${withBase('/studio')}" data-link>About the studio</a>
          </div>
        </section>

        <section class="section-tight">
          <div class="container">
            <div class="home-categories reveal">
              ${categories
                .map(
                  (category) =>
                    `<a href="${withBase('/projects')}" data-link>${category}</a>`,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Selected work',
              title: 'Projects',
              actionLabel: 'View all',
              actionHref: '/projects',
            })}
            <div class="home-works">
              ${selectedWorks
                .map(
                  (project) => `
                <a
                  class="work-item reveal"
                  href="${withBase(`/projects/${project.slug}`)}"
                  data-link
                  data-cursor="VIEW"
                >
                  <div class="media work-item__media">
                    <img src="${project.cover.src}" alt="${project.cover.alt}" loading="lazy" decoding="async" />
                  </div>
                  <div class="work-item__meta">
                    <h3 class="work-item__title">${project.title}</h3>
                    <span class="work-item__detail">${project.location}</span>
                    <span class="work-item__detail">${project.year}</span>
                  </div>
                </a>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Capabilities',
              title: 'Services',
              actionLabel: 'All services',
              actionHref: '/services',
            })}
            <div class="home-services">
              ${servicePreview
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

        <section class="section">
          <div class="container home-feature reveal">
            <div class="media home-feature__media">
              <img
                src="${featureProject.cover.src}"
                alt="${featureProject.cover.alt}"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="home-feature__copy">
              <p class="eyebrow">Featured</p>
              <h2 class="display display-md">${featureProject.title}</h2>
              <p class="lede">${featureProject.statement}</p>
              <a class="btn btn--maroon" href="${withBase(`/projects/${featureProject.slug}`)}" data-link>
                View project
              </a>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container home-philosophy reveal">
            <p class="eyebrow">Approach</p>
            <p>${site.statement}</p>
            <a class="btn btn--maroon" href="${withBase('/studio')}" data-link>Our philosophy</a>
          </div>
        </section>

        <section class="section">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Journal',
              title: 'From the studio',
              actionLabel: 'All entries',
              actionHref: '/journal',
            })}
            <div class="home-journal">
              ${journalPreview
                .map(
                  (article) => `
                <a class="journal-card reveal" href="${withBase(`/journal/${article.slug}`)}" data-link data-cursor="READ">
                  <div class="media">
                    <img src="${article.cover}" alt="${article.coverAlt}" loading="lazy" decoding="async" />
                  </div>
                  <div class="journal-card__meta">
                    <span>${article.category}</span>
                    <span>${article.date}</span>
                  </div>
                  <h3 class="journal-card__title">${article.title}</h3>
                </a>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container contact-invite reveal">
            <p class="eyebrow">Contact</p>
            <h2 class="display display-md">Let's create a place worth remembering.</h2>
            <p class="lede">Share a few details about your project. The studio responds with care.</p>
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
