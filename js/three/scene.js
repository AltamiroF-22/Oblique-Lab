import * as THREE from 'three'
import { ScrollTrigger } from '../core/gsap.setup.js'

export class ThreeScene {
  #scene
  #camera
  #renderer
  #points
  #raf

  /* mouse lerp targets */
  #tRotX = 0; #tRotY = 0
  #cRotX = 0; #cRotY = 0
  #autoY  = 0

  init(containerId) {
    const wrap = document.getElementById(containerId)
    const W    = wrap.offsetWidth
    const H    = wrap.offsetHeight

    /* Scene */
    this.#scene = new THREE.Scene()

    /* Camera */
    this.#camera = new THREE.PerspectiveCamera(65, W / H, .1, 100)
    this.#camera.position.z = 3

    /* Renderer */
    this.#renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.#renderer.setSize(W, H)
    this.#renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.#renderer.setClearColor(0x000000, 0)
    wrap.appendChild(this.#renderer.domElement)

    this.#buildParticles()
    this.#bindMouse()
    this.#bindScroll()
    window.addEventListener('resize', () => this.#onResize(wrap))
    this.#loop()
  }

  #buildParticles() {
    const count = 6000
    const pos   = new Float32Array(count * 3)
    const col   = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      /* Sphere shell distribution */
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 1.4 + (Math.random() - .5) * .7

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      /* Gradient: acid yellow → white */
      const t         = Math.random()
      col[i * 3]     = .78 + t * .22   // R
      col[i * 3 + 1] = 1.0              // G
      col[i * 3 + 2] = t * .35          // B
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color',    new THREE.BufferAttribute(col, 3))

    const mat = new THREE.PointsMaterial({
      size: .007, vertexColors: true,
      transparent: true, opacity: .85,
      sizeAttenuation: true,
    })

    this.#points = new THREE.Points(geo, mat)
    this.#scene.add(this.#points)
  }

  #bindMouse() {
    window.addEventListener('mousemove', e => {
      this.#tRotX = (e.clientY / window.innerHeight - .5) * .6
      this.#tRotY = (e.clientX / window.innerWidth  - .5) * 1.0
    })
  }

  #bindScroll() {
    ScrollTrigger.create({
      trigger: '#webgl',
      start:   'top bottom',
      end:     'bottom top',
      scrub:   true,
      onUpdate: s => {
        this.#camera.position.z = 3 - s.progress * 1.6
      }
    })
  }

  #loop() {
    const tick = () => {
      this.#autoY += .0008
      this.#cRotX += (this.#tRotX - this.#cRotX) * .04
      this.#cRotY += (this.#autoY + this.#tRotY - this.#cRotY) * .04

      this.#points.rotation.x = this.#cRotX
      this.#points.rotation.y = this.#cRotY

      this.#renderer.render(this.#scene, this.#camera)
      this.#raf = requestAnimationFrame(tick)
    }
    tick()
  }

  #onResize(wrap) {
    const W = wrap.offsetWidth, H = wrap.offsetHeight
    this.#camera.aspect = W / H
    this.#camera.updateProjectionMatrix()
    this.#renderer.setSize(W, H)
  }

  destroy() {
    cancelAnimationFrame(this.#raf)
    this.#renderer.dispose()
  }
}
