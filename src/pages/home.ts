import { site } from '../data/site'
import { getFeaturedProjects } from '../data/projects'
import { services } from '../data/services'
import { journalArticles } from '../data/journal'
import { processSteps } from '../data/process'
import { renderFooter, renderProjectBlock, sectionHeading } from '../components/shared'
import { setHeaderInverse } from '../components/Header'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

const featured = getFeaturedProjects().slice(0, 4)
const servicePreview = services.slice(0, 4)
const journalPreview = journalArticles.slice(0, 3)
const heroImage = featured[0]?.cover

export const homePage: PageModule = {
  title: site.seo.title,
  description: site.seo.description,
  inverseHeader: true,
  image: heroImage?.src,
  render() {
    return `
      <main id="main" class="page home-page" style="padding-top:0">
        <section class="home-hero" aria-label="Introduction">
          <div class="home-hero__media" aria-hidden="true">
            <img
              src="${heroImage?.src ?? ''}"
              alt=""
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div class="home-hero__veil"></div>
          <div class="home-hero__content">
            <div class="home-hero__identity">
              <img
                class="home-hero__butterfly"
                src="${site.logo.white}"
                alt=""
                width="88"
                height="88"
                decoding="async"
              />
              <p class="home-hero__name">${site.name}</p>
              <p class="eyebrow home-hero__descriptor">${site.descriptor}</p>
            </div>
            <h1 class="home-hero__title">
              <span class="home-hero__line">${site.heroLead}</span>
              <span class="home-hero__line">${site.heroEmphasis}</span>
            </h1>
            <p class="lede home-hero__sub">${site.manifesto}</p>
            <div class="home-hero__actions">
              <a class="btn btn--ivory" href="${withBase('/projects')}" data-link>View projects</a>
              <a class="btn btn--ivory" href="${withBase('/contact')}" data-link>Begin a conversation</a>
            </div>
            <p class="home-hero__scroll" aria-hidden="true">
              <span>Scroll</span>
              <span class="home-hero__scroll-line"></span>
            </p>
          </div>
        </section>

        <section class="section home-intro-section">
          <div class="container home-intro">
            <div class="home-intro__lines" aria-hidden="true">
              <div class="construction-line reveal"></div>
              <div class="construction-line reveal"></div>
              <div class="construction-line reveal"></div>
            </div>
            <div class="reveal">
              <p class="eyebrow" style="margin-bottom:1rem">Studio</p>
              <h2 class="display display-md" style="margin-bottom:1.25rem">
                An architecture and interiors practice shaped by light, material and place.
              </h2>
              <p class="lede">${site.manifesto}</p>
              <a class="btn btn--maroon" href="${withBase('/studio')}" data-link style="margin-top:1.75rem">About the studio</a>
            </div>
          </div>
        </section>

        <section class="section section-tight">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Selected work',
              title: 'Projects',
              actionLabel: 'All projects',
              actionHref: '/projects',
            })}
            <div class="home-projects">
              ${featured.map((project) => renderProjectBlock(project)).join('')}
            </div>
          </div>
        </section>

        <section class="home-statement">
          <div class="container">
            <img
              class="home-statement__mark reveal"
              src="${site.logo.maroon}"
              alt=""
              width="72"
              height="72"
              loading="lazy"
              decoding="async"
            />
            <p class="reveal">${site.statement}</p>
          </div>
        </section>

        <section class="section home-philosophy">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Approach',
              title: 'How a place comes into being',
            })}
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

        <section class="section section-tight home-services">
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Capabilities',
              title: 'Services',
              actionLabel: 'All services',
              actionHref: '/services',
            })}
            <div class="home-services__grid">
              ${servicePreview
                .map(
                  (service) => `
                <a class="home-service reveal" href="${withBase('/services')}" data-link>
                  <span class="home-service__id">${service.id.slice(0, 2).toUpperCase()}</span>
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
          <div class="container">
            ${sectionHeading({
              eyebrow: 'Writing',
              title: 'Journal',
              actionLabel: 'All entries',
              actionHref: '/journal',
            })}
            <div class="home-journal-grid">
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

        <section class="cta-band">
          <div class="container cta-band__inner reveal">
            <p class="eyebrow">Contact</p>
            <h2 class="display display-md">Let's create a place worth remembering.</h2>
            <p class="lede">Share a few details about your project. The studio responds with care.</p>
            <a class="btn btn--maroon" href="${withBase('/contact')}" data-link>Start a conversation</a>
          </div>
        </section>

        ${renderFooter()}
      </main>
    `
  },
  afterMount() {
    setHeaderInverse(true)
    initReveals()

    const hero = document.querySelector<HTMLElement>('.home-hero')
    const syncHeader = () => {
      if (!hero) return
      setHeaderInverse(hero.getBoundingClientRect().bottom > 120)
    }
    window.addEventListener('scroll', syncHeader, { passive: true })
    syncHeader()

    return () => {
      window.removeEventListener('scroll', syncHeader)
      setHeaderInverse(false)
    }
  },
}
