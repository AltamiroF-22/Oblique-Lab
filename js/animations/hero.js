import { gsap, ScrollTrigger } from '../core/gsap.setup.js'

export class Hero {
  #els = {}

  prep() {
    this.#els = {
      content:  document.getElementById('hero-content'),
      titleIn:  document.querySelector('#hero-title .clip-inner'),
      tagIn:    document.querySelector('#hero-tagline .clip-inner'),
      eyebrow:  document.getElementById('hero-eyebrow'),
      sub:      document.getElementById('hero-sub'),
      cta:      document.getElementById('hero-cta'),
      nav:      document.getElementById('nav'),
    }

    // Show content wrapper, hide children
    gsap.set(this.#els.content, { opacity: 1 })
    gsap.set([this.#els.titleIn, this.#els.tagIn], { yPercent: 112 })
    gsap.set([this.#els.eyebrow, this.#els.sub, this.#els.cta, this.#els.nav], { opacity: 0, y: 20 })
  }

  init() {
    const { titleIn, tagIn, eyebrow, sub, cta, nav } = this.#els

    gsap.timeline()
      .to([titleIn, tagIn], {
        yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.08
      })
      .to(eyebrow, { opacity: 1, y: 0, duration: .9 }, '-=.9')
      .to([sub, cta], { opacity: 1, y: 0, duration: .8, stagger: .12 }, '-=.6')
      .to(nav,  { opacity: 1, y: 0, duration: .7 }, '-=.7')

    this.#scrollParallax()
  }

  #scrollParallax() {
    // Content drifts up on scroll
    gsap.to('#hero-content', {
      yPercent: -18, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    })
    // Canvas fades out
    gsap.to('#hero-canvas-wrap', {
      opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: '20% top', end: 'bottom top', scrub: true }
    })
  }
}
