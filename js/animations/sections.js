import { gsap, ScrollTrigger } from '../core/gsap.setup.js'

export class Sections {
  init() {
    this.#manifesto()
    this.#work()
    this.#webglTitle()
    this.#contactTitle()
    this.#magnetic()
    this.#navHide()
  }

  /* ── Manifesto word scrub ── */
  #manifesto() {
    const el = document.getElementById('manifesto-text')
    const raw = el.textContent.trim()
    el.innerHTML = raw.split(' ').map(w => `<span class="word">${w}</span>`).join(' ')

    const words = el.querySelectorAll('.word')

    ScrollTrigger.create({
      trigger: '#manifesto',
      start: 'top 85%',
      end: 'bottom 20%',
      scrub: true,
      onUpdate: self => {
        const pct = self.progress
        words.forEach((w, i) => {
          const threshold = i / words.length
          if (pct >= threshold) w.classList.add('lit')
          else w.classList.remove('lit')
        })
      }
    })
  }

  /* ── Work items stagger reveal ── */
  #work() {
    document.querySelectorAll('.work-item').forEach((item, i) => {
      gsap.to(item, {
        opacity: 1, y: 0, duration: .9, ease: 'expo.out',
        scrollTrigger: { trigger: item, start: 'top 82%' },
        delay: i * 0.07,
      })
    })
  }

  /* ── WebGL heading + service rows ── */
  #webglTitle() {
    // Heading clip reveal
    document.querySelectorAll('#webgl-heading .clip-inner').forEach((line, i) => {
      gsap.to(line, {
        yPercent: 0, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: '#webgl-heading', start: 'top 80%' },
        delay: i * 0.1,
      })
    })

    // Service rows stagger — same pattern as work items
    document.querySelectorAll('.service-row').forEach((row, i) => {
      gsap.to(row, {
        opacity: 1, y: 0, duration: .9, ease: 'expo.out',
        scrollTrigger: { trigger: row, start: 'top 85%' },
        delay: i * 0.06,
      })
    })
  }

  /* ── Contact email reveal ── */
  #contactTitle() {
    // Email line slides up
    gsap.to('#contact-email .clip-inner', {
      yPercent: 0, duration: 1.5, ease: 'expo.out',
      scrollTrigger: { trigger: '#contact-email', start: 'top 82%' },
    })

    // Arrow fades in with slight delay
    gsap.from('#contact-arrow-wrap', {
      opacity: 0, x: -20, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '#contact-email', start: 'top 82%' },
      delay: 0.4,
    })

    // Bottom meta row
    gsap.from('#contact-bottom', {
      opacity: 0, y: 12, duration: .8, ease: 'expo.out',
      scrollTrigger: { trigger: '#contact-email', start: 'top 75%' },
      delay: 0.6,
    })
  }

  /* ── Magnetic pull on hover ── */
  #magnetic() {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left - r.width  / 2) * .35
        const y = (e.clientY - r.top  - r.height / 2) * .35
        gsap.to(el, { x, y, duration: .45, ease: 'expo.out' })
      })
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.5)' })
      })
    })
  }

  /* ── Nav hide/show on scroll direction ── */
  #navHide() {
    const nav = document.getElementById('nav')
    let last = 0

    ScrollTrigger.create({
      onUpdate: s => {
        const cur = s.scroll()
        if (cur > last && cur > 80)
          gsap.to(nav, { yPercent: -120, duration: .4, ease: 'expo.out' })
        else
          gsap.to(nav, { yPercent: 0, duration: .4, ease: 'expo.out' })
        last = cur
      }
    })
  }
}
