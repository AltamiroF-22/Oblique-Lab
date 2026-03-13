export class AttractCanvas {
  #canvas
  #ctx
  #pts = []
  #mx = -9999
  #my = -9999
  #raf

  init(canvasId) {
    this.#canvas = document.getElementById(canvasId)
    this.#ctx    = this.#canvas.getContext('2d')
    this.#resize()
    this.#spawn()
    window.addEventListener('resize', () => this.#resize())
    window.addEventListener('mousemove', e => {
      const r    = this.#canvas.getBoundingClientRect()
      this.#mx   = e.clientX - r.left
      this.#my   = e.clientY - r.top
    })
    this.#loop()
  }

  #resize() {
    const r = this.#canvas.parentElement.getBoundingClientRect()
    this.#canvas.width  = r.width  || window.innerWidth
    this.#canvas.height = r.height || window.innerHeight
    this.#spawn()
  }

  #spawn() {
    const count = 70
    this.#pts = Array.from({ length: count }, () => ({
      x:  Math.random() * this.#canvas.width,
      y:  Math.random() * this.#canvas.height,
      vx: (Math.random() - .5) * .3,
      vy: (Math.random() - .5) * .3,
      r:  Math.random() * 3 + 1,
    }))
  }

  #loop() {
    const tick = () => {
      const { width: W, height: H } = this.#canvas
      this.#ctx.clearRect(0, 0, W, H)

      for (const p of this.#pts) {
        const dx = this.#mx - p.x
        const dy = this.#my - p.y
        const d  = Math.hypot(dx, dy)

        if (d < 220 && d > 0) {
          const f = ((220 - d) / 220) * .45
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }

        p.vx *= .93; p.vy *= .93
        p.x  += p.vx; p.y  += p.vy

        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0

        this.#ctx.beginPath()
        this.#ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        this.#ctx.fillStyle = `rgba(200,255,0,${.25 + (p.r / 4) * .4})`
        this.#ctx.fill()
      }

      this.#raf = requestAnimationFrame(tick)
    }
    tick()
  }

  destroy() { cancelAnimationFrame(this.#raf) }
}
