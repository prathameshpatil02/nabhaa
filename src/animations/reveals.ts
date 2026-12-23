import { gsap, ScrollTrigger } from '../utils/motion'
import { prefersReducedMotion } from '../utils/dom'

export function initReveals(scope: ParentNode = document): void {
  if (prefersReducedMotion()) {
    scope.querySelectorAll('.reveal, .clip-reveal, .construction-line').forEach((el) => {
      el.classList.add('is-in')
    })
    return
  }

  const revealIfVisible = (el: HTMLElement, threshold: number) => {
    if (el.getBoundingClientRect().top < window.innerHeight * threshold) {
      el.classList.add('is-in')
    }
  }

  scope.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    revealIfVisible(el, 0.88)
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => el.classList.add('is-in'),
    })
  })

  scope.querySelectorAll<HTMLElement>('.clip-reveal').forEach((el) => {
    revealIfVisible(el, 0.9)
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => el.classList.add('is-in'),
    })
  })

  scope.querySelectorAll<HTMLElement>('.construction-line').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      onEnter: () => el.classList.add('is-in'),
    })
  })

  window.setTimeout(() => {
    scope.querySelectorAll<HTMLElement>('.reveal, .clip-reveal, .construction-line').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
        el.classList.add('is-in')
      }
    })
  }, 900)
}

export function initParallax(scope: ParentNode = document): void {
  if (prefersReducedMotion()) return

  scope.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: Number(el.dataset.parallax || 8),
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement || el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  })
}
