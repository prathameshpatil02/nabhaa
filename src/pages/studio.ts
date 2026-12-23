import { studio } from '../data/studio'
import { processIntro, processSteps } from '../data/process'
import { site } from '../data/site'
import { renderFooter } from '../components/shared'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

export const studioPage: PageModule = {
  title: `Studio — ${site.name}`,
  description:
    'NABHAA Design Studio creates interiors with a sense of belonging. Designed with intent. Created to be experienced.',
  render() {
    return `
      <main id="main" class="page">
        <section class="container studio-hero">
          <p class="eyebrow reveal">${site.studioName}</p>
          <h1 class="studio-opening reveal">${studio.opening}</h1>
          <p class="lede reveal">${studio.intro}</p>
        </section>

        <section class="container studio-sections">
          ${studio.sections
            .map(
              (section) => `
            <article class="studio-section${section.orientation === 'portrait' ? ' studio-section--portrait' : ''}" id="${section.id}">
              <div class="reveal">
                <p class="studio-section__title">${section.title}</p>
                <p class="studio-section__text">${section.text}</p>
              </div>
              <div class="media clip-reveal">
                <img src="${section.image}" alt="${section.imageAlt}" loading="lazy" decoding="async" />
              </div>
            </article>
          `,
            )
            .join('')}
        </section>

        <section class="section">
          <div class="container">
            <div class="section-heading reveal">
              <p class="eyebrow">${processIntro.eyebrow}</p>
              <h2 class="display display-sm">${processIntro.title}</h2>
              <p class="lede">${processIntro.text}</p>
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

        <section class="cta-band">
          <div class="container cta-band__inner reveal">
            <p class="eyebrow">Contact</p>
            <h2 class="display display-sm">${site.closing}</h2>
            <a class="btn btn--maroon" href="${withBase('/contact')}" data-link>Work with NABHAA</a>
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
