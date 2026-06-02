import * as THREE from 'three'
import { gsap } from 'gsap'
import { createCrystal, destroyCrystal } from './crystal.js'
import { createParticles, destroyParticles } from './particles.js'

let renderer, scene, camera, crystal, particles
let rafId = null
let mouseX = 0, mouseY = 0
let targetX = 0, targetY = 0
let isReduced = false
let isMobile = false

export function init(canvas) {
  isMobile  = window.innerWidth < 768
  isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── Renderer ──
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setClearColor(0x020202, 0)
  renderer.toneMapping    = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2

  // ── Scene + Camera ──
  scene  = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.set(0, 0, 6)

  // ── Environment map for physical material reflections ──
  try {
    const pmrem    = new THREE.PMREMGenerator(renderer)
    const envScene = new THREE.Scene()
    const cL = new THREE.PointLight('#00D9FF', 3, 30)
    cL.position.set(-4, 3, 4)
    const vL = new THREE.PointLight('#9B6DFF', 2, 30)
    vL.position.set(4, -2, 2)
    envScene.add(cL, vL)
    const envTex = pmrem.fromScene(envScene).texture
    scene.environment = envTex
    pmrem.dispose()
    envScene.clear()
  } catch (_) {
    // Env map is enhancement-only; silently skip if it fails
  }

  // ── Objects ──
  crystal   = createCrystal(scene)
  particles = createParticles(scene)

  // ── Events ──
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('resize',    onResize)

  // Start render loop
  tick()
}

export function destroy() {
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('resize',    onResize)
  if (crystal)   destroyCrystal(crystal, scene)
  if (particles) destroyParticles(particles, scene)
  if (renderer)  renderer.dispose()
  crystal = particles = renderer = null
}

// ── Called from Hero ScrollTrigger (progress 0→1) ──
export function onHeroScroll(progress) {
  if (!crystal) return
  const mesh = crystal.mesh
  // Rotate and scale down as hero exits
  gsap.to(mesh.rotation, { y: progress * Math.PI * 0.8, duration: 0.1, overwrite: 'auto' })
  gsap.to(mesh.scale,    {
    x: 1 - progress * 0.4,
    y: 1 - progress * 0.4,
    z: 1 - progress * 0.4,
    duration: 0.1, overwrite: 'auto',
  })
  gsap.to(mesh.position, {
    x: 2.5 - progress * 1.2,
    y: -progress * 0.6,
    duration: 0.1, overwrite: 'auto',
  })
}

// ── Reveal crystal after preloader ──
export function setCrystalVisible(targetScale) {
  if (!crystal) return
  gsap.to(crystal.mesh.scale, {
    x: targetScale, y: targetScale, z: targetScale,
    duration: 1.2, ease: 'power3.out',
  })
}

// ── Contact section: fade particles in, drift camera ──
export function activateParticles(progress) {
  if (!particles) return
  particles.points.visible = true
  particles.mat.uniforms.uOpacity.value = Math.min(progress * 1.8, 1)
  camera.position.z = 6 - progress * 4
}

export function deactivateParticles() {
  if (!particles) return
  particles.mat.uniforms.uOpacity.value = 0
  particles.points.visible = false
  camera.position.z = 6
}

// ── Internals ──
function onMouseMove(e) {
  mouseX = (e.clientX / window.innerWidth  - 0.5) * 2
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2
}

function onResize() {
  if (!renderer || !camera) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function tick() {
  rafId = requestAnimationFrame(tick)

  const t = performance.now() * 0.001

  // Dampened mouse
  targetX += (mouseX - targetX) * 0.04
  targetY += (mouseY - targetY) * 0.04

  if (crystal && !isReduced) {
    crystal.mesh.rotation.y += 0.0025
    crystal.mesh.rotation.x += (targetY * 0.12 - crystal.mesh.rotation.x) * 0.025
  }

  if (particles) {
    particles.mat.uniforms.uTime.value = t
  }

  renderer.render(scene, camera)
}
