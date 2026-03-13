import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap.setup.js'

export class LenisScroll {
  #lenis

  init() {
    this.#lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    // Feed GSAP ticker → Lenis RAF → ScrollTrigger
    gsap.ticker.add(time => this.#lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    this.#lenis.on('scroll', ScrollTrigger.update)
  }

  get instance() { return this.#lenis }
}
