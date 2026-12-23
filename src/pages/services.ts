import { services, servicesIntro } from '../data/services'
import { site } from '../data/site'
import { renderFooter } from '../components/shared'
import { initReveals } from '../animations/reveals'
import type { PageModule } from '../router'
import { withBase } from '../utils/base'

export const servicesPage: PageModule = {
  title: `Services — ${site.name}`,
  description:
    'Interior architecture, residential and workspace design, space planning, visualisation, custom furniture, drawings and execution by NABHAA.',
  render() {
    return `
      <main id="main" class="page">
        <section class="container page-hero">
          <p class="eyebrow reveal">${servicesIntro.eyebrow}</p>
          <h1 class="reveal">${servicesIntro.title}</h1>
          <p class="lede reveal">
            From the first conversation to the finished room, each service is part of one considered process.
          </p>
        </section>

        <section class="section-tight">
          <div class="container services-layout">
            <div class="services-media reveal" data-services-media>
              ${services
                .map(
                  (service, index) => `
                <img
                  src="${service.image}"
                  alt="${index === 0 ? service.imageAlt : ''}"
                  data-service-image="${service.id}"
                  class="${index === 0 ? 'is-active' : ''}"
                  loading="${index === 0 ? 'eager' : 'lazy'}"
                  decoding="async"
                />
              `,
                )
                .join('')}
            </div>
            <div class="services-list">
              ${services
                .map(
                  (service, index) => `
                <button
                  class="service-item ${index === 0 ? 'is-active' : ''} reveal"
                  type="button"
                  data-service="${service.id}"
                  aria-expanded="${index === 0 ? 'true' : 'false'}"
                >
                  <span class="eyebrow">${service.short}</span>
                  <span class="service-item__title">${service.title}</span>
                  <span class="service-item__line" aria-hidden="true"></span>
                  <span class="service-item__desc">${service.description}</span>
                </button>
              `,
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="cta-band">
          <div class="container cta-band__inner reveal">
            <p class="eyebrow">Next</p>
            <h2 class="display display-sm">Tell us about the space you want to create.</h2>
            <a class="btn btn--maroon" href="${withBase('/contact')}" data-link>Begin a project</a>
          </div>
        </section>

        ${renderFooter()}
      </main>
    `
  },
  afterMount() {
    initReveals()

    const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-service]'))
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('[data-service-image]'))

    const activate = (id: string) => {
      items.forEach((item) => {
        const active = item.dataset.service === id
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-expanded', active ? 'true' : 'false')
      })
      images.forEach((image) => {
        image.classList.toggle('is-active', image.dataset.serviceImage === id)
      })
    }

    const onEnter = (event: Event) => {
      const id = (event.currentTarget as HTMLElement).dataset.service
      if (id) activate(id)
    }

    items.forEach((item) => {
      item.addEventListener('mouseenter', onEnter)
      item.addEventListener('focus', onEnter)
      item.addEventListener('click', onEnter)
    })

    return () => {
      items.forEach((item) => {
        item.removeEventListener('mouseenter', onEnter)
        item.removeEventListener('focus', onEnter)
        item.removeEventListener('click', onEnter)
      })
    }
  },
}
