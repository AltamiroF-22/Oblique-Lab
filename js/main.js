/* ─── OBLIQUE — Boot Sequence ─────────────────────────── */

import { GsapSetup }    from './core/gsap.setup.js'
import { LenisScroll }  from './core/lenis.js'
import { Cursor }       from './core/cursor.js'
import { Loader }       from './animations/loader.js'
import { Hero }         from './animations/hero.js'
import { Sections }     from './animations/sections.js'
import { HeroScene }    from './three/hero-scene.js'
import { PhysicsWorld } from './canvas/physics-world.js'
import { ThreeScene }   from './three/scene.js'
import { FooterScene }  from './three/footer-scene.js'

/* 1 — Register GSAP plugins before anything touches GSAP */
GsapSetup.init()

/* 2 — Prep hero (set hidden states, prevent flash) */
const hero = new Hero()
hero.prep()

/* 3 — Infrastructure */
new Cursor().init()
new LenisScroll().init()

/* 4 — Canvas & WebGL systems (start rendering before loader exits) */
new HeroScene().init('hero-canvas-wrap')
new PhysicsWorld().init('physics-canvas')
new ThreeScene().init('webgl-canvas-wrap')
new FooterScene().init('footer-canvas-wrap')

/* 5 — Loader → animate everything after exit */
new Loader().init(() => {
  hero.init()
  new Sections().init()
})
