import { getArticleBySlug, journalArticles } from '../data/journal'
import { site } from '../data/site'
import { renderFooter } from '../components/shared'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

export const journalPage: PageModule = {
  title: `Journal — ${site.name}`,
  description: 'Editorial notes on architecture, light, material, climate and atmosphere from NABHAA.',
  render() {
    return `
      <main id="main" class="page">
        <section class="container page-hero">
          <p class="eyebrow reveal">Journal</p>
          <h1 class="reveal">From the studio</h1>
          <p class="lede reveal">
            Short essays on light, courtyards, material memory, climate and atmosphere.
          </p>
        </section>

        <section class="section-tight">
          <div class="container journal-grid">
            ${journalArticles
              .map(
                (article, index) => `
              <a
                class="journal-card reveal${index === 0 ? ' journal-card--feature' : ''}"
                href="${withBase(`/journal/${article.slug}`)}"
                data-link
                data-cursor="READ"
              >
                <div class="media">
                  <img src="${article.cover}" alt="${article.coverAlt}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" />
                </div>
                <div>
                  <div class="journal-card__meta">
                    <span>${article.category}</span>
                    <span>${article.date}</span>
                    <span>${article.readTime}</span>
                  </div>
                  <h2 class="journal-card__title">${article.title}</h2>
                  <p class="lede" style="font-size:0.95rem;margin-top:0.65rem">${article.excerpt}</p>
                </div>
              </a>
            `,
              )
              .join('')}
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

export function journalDetailPage(slug: string): PageModule {
  const article = getArticleBySlug(slug)

  if (!article) {
    return {
      title: `Article not found — ${site.name}`,
      description: site.seo.description,
      render() {
        return `
          <main id="main" class="page not-found">
            <p class="eyebrow">404</p>
            <h1 class="display display-md">This article could not be found.</h1>
            <a class="btn btn--maroon" href="${withBase('/journal')}" data-link>Back to journal</a>
          </main>
        `
      },
    }
  }

  return {
    title: `${article.title} — ${site.name}`,
    description: article.excerpt,
    image: article.cover,
    render() {
      return `
        <main id="main" class="page">
          <article class="container article-layout">
            <div class="article-hero">
              <p class="eyebrow reveal">${article.category} · ${article.date}</p>
              <h1 class="display display-lg reveal">${article.title}</h1>
              <p class="lede reveal">${article.subtitle}</p>
              <div class="media clip-reveal article-hero__media">
                <img src="${article.cover}" alt="${article.coverAlt}" fetchpriority="high" decoding="async" />
              </div>
            </div>
            <div class="article-body reveal">
              ${article.body.map((paragraph) => `<p>${paragraph}</p>`).join('')}
            </div>
            <div class="article-footer reveal">
              <a class="btn btn--maroon" href="${withBase('/journal')}" data-link>All journal entries</a>
            </div>
          </article>
          ${renderFooter()}
        </main>
      `
    },
    afterMount() {
      initReveals()
    },
  }
}
