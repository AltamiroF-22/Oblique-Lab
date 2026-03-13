import { gsap } from './gsap.setup.js'

export class Cursor {
  #dot
  #ring
  #rx = window.innerWidth / 2
  #ry = window.innerHeight / 2
  #mx = window.innerWidth / 2
  #my = window.innerHeight / 2

  init() {
    this.#dot  = document.getElementById('cur-dot')
    this.#ring = document.getElementById('cur-ring')

    window.addEventListener('mousemove', e => {
      this.#mx = e.clientX
      this.#my = e.clientY
      gsap.to(this.#dot, { x: e.clientX, y: e.clientY, duration: 0.08, ease: 'none' })
    })

    this.#loop()
    this.#bindHovers()
  }

  #loop() {
    const tick = () => {
      this.#rx += (this.#mx - this.#rx) * 0.1
      this.#ry += (this.#my - this.#ry) * 0.1
      gsap.set(this.#ring, { x: this.#rx, y: this.#ry })
      requestAnimationFrame(tick)
    }
    tick()
  }

  #bindHovers() {
    document.querySelectorAll('a, button, .magnetic, .work-item').forEach(el => {
      el.addEventListener('mouseenter', () => this.#ring.classList.add('big'))
      el.addEventListener('mouseleave', () => this.#ring.classList.remove('big'))
    })
  }
}
