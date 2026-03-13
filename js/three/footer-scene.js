import * as THREE from 'three'

export class FooterScene {
  #scene
  #camera
  #renderer
  #knot
  #raf

  /* mouse influence — soft parallax */
  #tX = 0; #tY = 0
  #cX = 0; #cY = 0

  init(containerId) {
    const wrap = document.getElementById(containerId)
    const W = wrap.offsetWidth
    const H = wrap.offsetHeight

    this.#scene  = new THREE.Scene()

    this.#camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100)
    this.#camera.position.z = 4

    this.#renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.#renderer.setSize(W, H)
    this.#renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.#renderer.setClearColor(0x000000, 0)
    wrap.appendChild(this.#renderer.domElement)

    this.#buildKnot()
    this.#bindMouse()
    window.addEventListener('resize', () => this.#onResize(wrap))
    this.#loop()
  }

  #buildKnot() {
    /* Two nested knots — outer wireframe + inner solid faint */
    const geo = new THREE.TorusKnotGeometry(1.15, 0.38, 220, 20, 2, 3)

    const outer = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: 0xc8ff00,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    }))

    const inner = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: 0xc8ff00,
      wireframe: false,
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide,
    }))

    this.#knot = new THREE.Group()
    this.#knot.add(outer, inner)
    this.#scene.add(this.#knot)
  }

  #bindMouse() {
    window.addEventListener('mousemove', e => {
      this.#tX =  (e.clientX / window.innerWidth  - 0.5) * 0.6
      this.#tY = -(e.clientY / window.innerHeight - 0.5) * 0.4
    })
  }

  #loop() {
    const tick = () => {
      /* Smooth lerp on mouse */
      this.#cX += (this.#tX - this.#cX) * 0.025
      this.#cY += (this.#tY - this.#cY) * 0.025

      /* Constant slow spin + mouse nudge */
      this.#knot.rotation.x += 0.003 + this.#cY * 0.008
      this.#knot.rotation.y += 0.004 + this.#cX * 0.008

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
