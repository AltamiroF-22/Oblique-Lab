import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader'
import { RGBELoader }  from 'three/addons/loaders/RGBELoader'

const MODEL_URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb'
const HDRI_URL  = 'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr'

export class HeroScene {
  #scene
  #camera
  #renderer
  #model = null
  #clock
  #raf

  /* mouse lerp */
  #tRotX = 0; #tRotY = 0
  #cRotX = 0; #cRotY = 0
  #autoY = 0

  init(containerId) {
    const wrap = document.getElementById(containerId)
    const W = wrap.offsetWidth
    const H = wrap.offsetHeight

    this.#clock = new THREE.Clock()

    /* Scene */
    this.#scene = new THREE.Scene()

    /* Camera */
    this.#camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100)
    this.#camera.position.set(0, 0, 3.8)

    /* Renderer — filmic tone map for that moody PBR look */
    this.#renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.#renderer.setSize(W, H)
    this.#renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.#renderer.setClearColor(0x000000, 0)
    this.#renderer.toneMapping      = THREE.ACESFilmicToneMapping
    this.#renderer.toneMappingExposure = 0.75
    this.#renderer.outputColorSpace = THREE.SRGBColorSpace
    wrap.appendChild(this.#renderer.domElement)

    /* Accent rim light — acid yellow matching site palette */
    const rimLight = new THREE.PointLight(0xc8ff00, 1.8, 12)
    rimLight.position.set(3, 2, 2)
    this.#scene.add(rimLight)

    /* Subtle fill from opposite side */
    const fillLight = new THREE.PointLight(0x1a1a3e, 1.0, 10)
    fillLight.position.set(-3, -1, 1)
    this.#scene.add(fillLight)

    this.#bindMouse()
    window.addEventListener('resize', () => this.#onResize(wrap))

    /* Start the loop immediately — model will appear when loaded */
    this.#loop()

    /* Load assets async (behind the Loader overlay) */
    this.#loadAssets()
  }

  async #loadAssets() {
    try {
      /* 1. HDRI environment (PBR reflections) */
      const rgbe = new RGBELoader()
      const env  = await rgbe.loadAsync(HDRI_URL)
      env.mapping = THREE.EquirectangularReflectionMapping
      this.#scene.environment = env   // reflections only — bg stays dark

      /* 2. GLTF model */
      const loader = new GLTFLoader()
      const gltf   = await loader.loadAsync(MODEL_URL)

      this.#model = gltf.scene
      this.#model.scale.setScalar(1.5)
      this.#model.position.set(0.8, 0, 0)  /* shift right — text lives on left */

      /* Boost env map contrast a bit */
      this.#model.traverse(child => {
        if (child.isMesh && child.material) {
          child.material.envMapIntensity = 1.1
        }
      })

      /* Fade canvas in once model is ready */
      this.#renderer.domElement.style.transition = 'opacity 1.2s ease'
      this.#renderer.domElement.style.opacity    = '1'

      this.#scene.add(this.#model)
    } catch (err) {
      console.warn('[HeroScene] asset load failed:', err)
    }
  }

  #bindMouse() {
    window.addEventListener('mousemove', e => {
      this.#tRotX =  (e.clientY / window.innerHeight - 0.5) * 0.55
      this.#tRotY = -(e.clientX / window.innerWidth  - 0.5) * 0.75
    })
  }

  #loop() {
    const tick = () => {
      /* Smooth mouse lerp */
      this.#cRotX += (this.#tRotX - this.#cRotX) * 0.04
      this.#cRotY += (this.#tRotY - this.#cRotY) * 0.04

      if (this.#model) {
        this.#autoY += 0.003                                   /* slow auto-spin */
        const t = this.#clock.getElapsedTime()
        this.#model.rotation.x = this.#cRotX
        this.#model.rotation.y = this.#autoY + this.#cRotY
        this.#model.position.y = Math.sin(t * 0.55) * 0.12    /* gentle float */
      }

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
