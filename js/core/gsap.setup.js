import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Draggable }     from 'gsap/Draggable'

export class GsapSetup {
  static init() {
    gsap.registerPlugin(ScrollTrigger, Draggable)
    gsap.defaults({ ease: 'expo.out', duration: 1 })
  }
}

export { gsap, ScrollTrigger, Draggable }
