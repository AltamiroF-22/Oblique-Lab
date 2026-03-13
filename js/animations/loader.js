import { gsap } from '../core/gsap.setup.js'

export class Loader {
  #el
  #numEl
  #barEl
  #onComplete

  init(onComplete) {
    this.#onComplete = onComplete
    this.#el    = document.getElementById('loader')
    this.#numEl = document.getElementById('loader-num')
    this.#barEl = document.getElementById('loader-bar')
    this.#run()
  }

  #run() {
    const obj = { v: 0 }

    gsap.to(obj, {
      v: 100,
      duration: 2.2,
      ease: 'expo.inOut',
      onUpdate: () => {
        const n = Math.round(obj.v)
        this.#numEl.textContent = n
        this.#barEl.style.width = n + '%'
      },
      onComplete: () => this.#exit(),
    })
  }

  #exit() {
    gsap.timeline({ onComplete: () => {
      this.#el.style.display = 'none'
      this.#onComplete?.()
    }})
    .to(this.#el, { yPercent: -100, duration: 1, ease: 'expo.inOut' })
  }
}
