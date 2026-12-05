import { site } from '../data/site'
import { formatYear } from '../utils/dom'
import { withBase } from '../utils/base'

export function renderLogo(options?: {
  showWord?: boolean
  className?: string
  mark?: 'primary' | 'white' | 'maroon'
}): string {
  const showWord = options?.showWord ?? true
  const className = options?.className ?? ''
  const mark =
    options?.mark === 'white'
      ? site.logo.white
      : options?.mark === 'maroon'
        ? site.logo.maroon
        : site.logo.primary

  return `
    <a href="${withBase('/')}" class="logo-link ${className}" data-link aria-label="NABHAA home">
      <img
        class="logo-mark"
        src="${mark}"
        alt="${site.logo.alt}"
        width="72"
        height="72"
        decoding="async"
      />
      ${showWord ? `<span class="logo-word">${site.name}</span>` : ''}
    </a>
  `
}

export function renderFooter(): string {
  return `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <img
            class="site-footer__butterfly"
            src="${site.logo.maroon}"
            alt=""
            width="72"
            height="72"
            loading="lazy"
            decoding="async"
          />
          <div class="site-footer__name">${site.name}</div>
          <p class="site-footer__tagline">${site.tagline}</p>
        </div>
        <div class="site-footer__grid">
          <nav class="site-footer__links" aria-label="Footer">
            <a href="${withBase('/projects')}" data-link>Projects</a>
            <a href="${withBase('/studio')}" data-link>Studio</a>
            <a href="${withBase('/services')}" data-link>Services</a>
            <a href="${withBase('/journal')}" data-link>Journal</a>
            <a href="${withBase('/contact')}" data-link>Contact</a>
          </nav>
          <div class="site-footer__social">
            <a href="mailto:${site.email}">${site.email}</a><br />
            <a href="${site.phoneHref}">${site.phone}</a>
          </div>
          <div class="site-footer__social">
            <a href="${site.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><br />
            <a href="${site.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a><br />
            <span>${site.location}</span>
          </div>
        </div>
        <div class="site-footer__bottom">
          <span>© ${formatYear()} ${site.name}</span>
          <span>Architecture · Interiors · Spatial Design</span>
        </div>
      </div>
    </footer>
  `
}

export function sectionHeading(options: {
  eyebrow?: string
  title: string
  actionLabel?: string
  actionHref?: string
}): string {
  return `
    <div class="section-heading reveal">
      <div class="section-heading__top">
        ${options.eyebrow ? `<p class="eyebrow">${options.eyebrow}</p>` : '<span></span>'}
        ${
          options.actionHref && options.actionLabel
            ? `<a class="btn btn--maroon" href="${withBase(options.actionHref)}" data-link>${options.actionLabel}</a>`
            : ''
        }
      </div>
      <h2 class="display display-sm">${options.title}</h2>
    </div>
  `
}
