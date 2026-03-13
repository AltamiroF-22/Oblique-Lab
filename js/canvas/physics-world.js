import Matter from 'matter-js'
import { ScrollTrigger } from '../core/gsap.setup.js'

const { Engine, Render, Runner, Bodies, Body, World, Mouse, MouseConstraint, Events } = Matter

export class PhysicsWorld {
  #engine
  #render
  #runner
  #world
  #bodies = []
  #canvas

  init(canvasId) {
    this.#canvas = document.getElementById(canvasId)
    const W = window.innerWidth
    const H = window.innerHeight

    /* Engine */
    this.#engine = Engine.create()
    this.#world  = this.#engine.world
    this.#engine.gravity.y = .9

    /* Renderer */
    this.#render = Render.create({
      canvas: this.#canvas,
      engine: this.#engine,
      options: {
        width: W, height: H,
        wireframes: false,
        background: 'transparent',
      }
    })

    /* Walls */
    const wallOpts = { isStatic: true, render: { fillStyle: 'transparent', strokeStyle: 'transparent' } }
    const walls = [
      Bodies.rectangle(W / 2, H + 50, W * 2, 100, wallOpts),
      Bodies.rectangle(-50,   H / 2, 100, H * 2,  wallOpts),
      Bodies.rectangle(W + 50, H / 2, 100, H * 2, wallOpts),
    ]

    /* Shapes */
    const palette = ['#c8ff00', '#ff006e', '#8b5cf6', '#06b6d4', '#f97316', '#c8ff00']
    this.#bodies = Array.from({ length: 14 }, (_, i) => {
      const x     = 80 + Math.random() * (W - 160)
      const y     = -150 - Math.random() * 600
      const size  = 28 + Math.random() * 52
      const color = palette[i % palette.length]
      const isFill = Math.random() > .5

      const opts = {
        restitution: .55, friction: .08, frictionAir: .01,
        render: {
          fillStyle:   isFill ? color : 'transparent',
          strokeStyle: color,
          lineWidth:   isFill ? 0 : 2,
        }
      }

      const roll = Math.random()
      if (roll < .4)  return Bodies.circle(x, y, size / 2, opts)
      if (roll < .7)  return Bodies.rectangle(x, y, size, size, opts)
      return Bodies.polygon(x, y, Math.floor(3 + Math.random() * 4), size / 2, opts)
    })

    /* Mouse constraint */
    const mouse = Mouse.create(this.#canvas)
    const mc    = MouseConstraint.create(this.#engine, {
      mouse,
      constraint: { stiffness: .18, render: { visible: false } }
    })
    this.#render.mouse = mouse

    World.add(this.#world, [...walls, ...this.#bodies, mc])

    /* Run */
    Render.run(this.#render)
    this.#runner = Runner.create()
    Runner.run(this.#runner, this.#engine)

    this.#bindScroll()
    this.#bindResize()
  }

  #bindScroll() {
    let dropped = false
    ScrollTrigger.create({
      trigger: '#physics',
      start: 'top 70%',
      onEnter: () => {
        if (dropped) return
        dropped = true
        // Re-drop bodies from above
        this.#bodies.forEach(b => {
          Body.setPosition(b, { x: 80 + Math.random() * (window.innerWidth - 160), y: -80 - Math.random() * 300 })
          Body.setVelocity(b, { x: (Math.random() - .5) * 4, y: 0 })
          Body.setAngularVelocity(b, (Math.random() - .5) * .2)
        })
      }
    })
  }

  #bindResize() {
    window.addEventListener('resize', () => {
      const W = window.innerWidth, H = window.innerHeight
      this.#render.canvas.width  = W
      this.#render.canvas.height = H
      this.#render.options.width  = W
      this.#render.options.height = H
    })
  }

  destroy() {
    Runner.stop(this.#runner)
    Render.stop(this.#render)
  }
}
