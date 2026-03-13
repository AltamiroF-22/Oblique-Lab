export class Particles {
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
    window.addEventListener('resize', () => { this.#resize(); this.#spawn() })
    window.addEventListener('mousemove', e => { this.#mx = e.clientX; this.#my = e.clientY })
    this.#loop()
  }

  #resize() {
    this.#canvas.width  = window.innerWidth
    this.#canvas.height = window.innerHeight
  }

  #spawn() {
    const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 9000), 120)
    this.#pts = Array.from({ length: count }, () => ({
      x: Math.random() * this.#canvas.width,
      y: Math.random() * this.#canvas.height,
      vx: (Math.random() - .5) * .5,
      vy: (Math.random() - .5) * .5,
      r:  Math.random() * 1.8 + .6,
    }))
  }

  #loop() {
    const { width: W, height: H } = this.#canvas
    const REPEL   = 90
    const CONNECT = 140

    const tick = () => {
      this.#ctx.clearRect(0, 0, W, H)

      for (const p of this.#pts) {
        const dx = p.x - this.#mx
        const dy = p.y - this.#my
        const d  = Math.hypot(dx, dy)

        if (d < REPEL && d > 0) {
          const f = ((REPEL - d) / REPEL) * .6
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }

        p.vx *= .94; p.vy *= .94
        p.x  += p.vx; p.y  += p.vy

        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0

        this.#ctx.beginPath()
        this.#ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        this.#ctx.fillStyle = 'rgba(200,255,0,.7)'
        this.#ctx.fill()
      }

      // Connections
      for (let i = 0; i < this.#pts.length; i++) {
        for (let j = i + 1; j < this.#pts.length; j++) {
          const a = this.#pts[i], b = this.#pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < CONNECT) {
            this.#ctx.beginPath()
            this.#ctx.moveTo(a.x, a.y)
            this.#ctx.lineTo(b.x, b.y)
            this.#ctx.strokeStyle = `rgba(200,255,0,${(1 - d / CONNECT) * .18})`
            this.#ctx.lineWidth = .6
            this.#ctx.stroke()
          }
        }
      }

      this.#raf = requestAnimationFrame(tick)
    }
    tick()
  }

  destroy() { cancelAnimationFrame(this.#raf) }
}
