# AI MASTER TASK — Build an Awwwards-Level Interactive Website

You are a senior creative developer specializing in **high-end interactive websites similar to Awwwards, FWA, and Webby award winners**.

Your task is to build a **highly immersive animated website** with advanced motion design, physics interactions, and WebGL visuals.

The experience must feel **cinematic, reactive, and fluid**.

---

# Technical Stack (required)

Use the following technologies:

Animation:
- GSAP
- ScrollTrigger

Scrolling:
- Lenis

Physics:
- Matter.js (or equivalent)

3D / WebGL:
- Three.js

Rendering:
- Canvas API
- WebGL

Styling:
- Tailwind CSS

Architecture:
- Vanilla JavaScript (ES Modules)

Do NOT use heavy frameworks like React or Vue.

---

# Interaction Systems

The website must implement multiple layers of interaction.

## Scroll-driven animation

Use GSAP + ScrollTrigger to animate sections during scroll.

Examples:

- parallax sections
- pinned sections
- progressive image reveals
- horizontal scrolling segments
- animated typography
- scale / rotation transitions

Scroll animations must feel **cinematic and synchronized with the scroll velocity**.

---

## Mouse interaction

Mouse movement should actively affect the interface.

Examples:

- custom animated cursor
- magnetic buttons
- particle attraction
- parallax movement
- glow / light effects
- distortion shaders

The UI should feel **alive and reactive**.

---

## Physics simulation

Integrate a physics engine for dynamic behavior.

Possible interactions:

- floating shapes reacting to mouse forces
- draggable objects with inertia
- colliding particles
- gravity-driven motion
- physics-based UI elements

Use Matter.js or a similar physics library.

---

## Three.js WebGL Scene

Include at least one **Three.js powered section**.

Possible implementations:

- interactive 3D hero scene
- particle galaxy
- floating 3D objects
- shader-based background
- camera motion tied to scroll

The WebGL scene should integrate with scroll progression.

Example:

scroll progress → camera movement.

---

# Motion Design Style

The visual language should resemble modern Awwwards sites.

Key characteristics:

- large typography
- dramatic transitions
- smooth motion
- layered parallax
- immersive backgrounds
- minimal but dynamic UI

The site should feel **premium and experimental**.

---

# Effects to Include

Implement several of the following:

- split text animations
- parallax layers
- physics particles
- scroll-triggered reveals
- cursor-based distortion
- interactive backgrounds
- animated hero intro
- floating UI elements
- shader effects

---

# Performance Rules

Maintain high performance.

Follow these guidelines:

- use requestAnimationFrame loops
- animate transform and opacity
- avoid layout thrashing
- minimize DOM writes
- keep WebGL draw calls efficient

---

# Code Architecture

Use modular ES modules.

Example structure:

```
root/
 ├── index.html
 ├── css/
 │   ├── input.css
 │   └── output.css
 ├── js/
 │   ├── main.js
 │   ├── core/
 │   │   ├── gsap.setup.js
 │   │   ├── lenis.js
 │   │   ├── mouse.js
 │   │   └── raf-loop.js
 │   ├── animations/
 │   │   ├── hero.js
 │   │   ├── sections.js
 │   │   └── scroll-effects.js
 │   ├── canvas/
 │   │   ├── physics-world.js
 │   │   ├── particles.js
 │   │   └── mouse-force.js
 │   ├── three/
 │   │   ├── scene.js
 │   │   ├── camera.js
 │   │   └── renderer.js
 │   └── lib/
```

Each module must export **one ES6 class**.

---

# User Experience Goal

The final result should feel like a **modern interactive studio website**.

The page must emphasize:

- motion
- depth
- fluid interaction
- visual storytelling

The interface should feel **alive, reactive, and immersive**.

Aim for the quality level seen in **top Awwwards websites**.