/**
 * Cinematic scroll camera: scroll position drives 3D camera through zones.
 * GSAP ScrollTrigger; smoothstep interpolation; hero orbit, experience tilt, breathing + parallax.
 * Optim: refs for vectors, no alloc in useFrame.
 */
import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CAMERA_POSITIONS, SECTION_ORDER, SECTION_IDS } from '@/config/cameraPositions'
import { getMouse } from '@/lib/mouseParallax'

gsap.registerPlugin(ScrollTrigger)

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

function lerpKeyframes(a, b, t) {
  const st = smoothstep(t)
  return {
    position: [
      a.position[0] + (b.position[0] - a.position[0]) * st,
      a.position[1] + (b.position[1] - a.position[1]) * st,
      a.position[2] + (b.position[2] - a.position[2]) * st,
    ],
    lookAt: [
      a.lookAt[0] + (b.lookAt[0] - a.lookAt[0]) * st,
      a.lookAt[1] + (b.lookAt[1] - a.lookAt[1]) * st,
      a.lookAt[2] + (b.lookAt[2] - a.lookAt[2]) * st,
    ],
    fov: a.fov + (b.fov - a.fov) * st,
  }
}

const SECTION_IDS_ORDERED = SECTION_ORDER.map((k) => SECTION_IDS[k])
const HERO_MAX = 0.14
const ORBIT_SPEED = 0.18
const EXPERIENCE_TILT = 0.032
const BREATH = 0.018
const BREATH_SPEED = 0.4
const PARALLAX = 0.1
const EXPERIENCE_INDEX = SECTION_ORDER.indexOf('experience')

function getSectionProgress() {
  const scrollY = window.scrollY ?? document.documentElement.scrollTop
  const centerY = scrollY + window.innerHeight * 0.5
  const n = SECTION_IDS_ORDERED.length
  for (let i = 0; i < n; i++) {
    const el = document.getElementById(SECTION_IDS_ORDERED[i])
    if (!el) continue
    const top = el.offsetTop
    const h = el.offsetHeight
    if (centerY >= top && centerY < top + h) {
      const t = h > 0 ? (centerY - top) / h : 0
      return { index: Math.min(i, n - 2), t, sectionIndex: i }
    }
  }
  if (scrollY <= 0) return { index: 0, t: 0, sectionIndex: 0 }
  return { index: n - 2, t: 1, sectionIndex: n - 1 }
}

function orbitY(pos, cx, cz, angle) {
  const dx = pos.x - cx
  const dz = pos.z - cz
  const r = Math.sqrt(dx * dx + dz * dz)
  const a = Math.atan2(dz, dx) + angle
  pos.x = cx + r * Math.cos(a)
  pos.z = cz + r * Math.sin(a)
}

export function useScrollCamera() {
  const { camera } = useThree()
  const first = CAMERA_POSITIONS[0]
  const baseRef = useRef({
    position: new THREE.Vector3(...first.position),
    lookAt: new THREE.Vector3(...first.lookAt),
    fov: first.fov,
  })
  const targetRef = useRef({
    position: new THREE.Vector3(...first.position),
    lookAt: new THREE.Vector3(...first.lookAt),
    fov: first.fov,
  })
  const currentLookAtRef = useRef(new THREE.Vector3(...first.lookAt))
  const sectionIndexRef = useRef(0)
  const progressRef = useRef(0)
  const tiltAxisRef = useRef(new THREE.Vector3())
  const rightRef = useRef(new THREE.Vector3())
  const upRef = useRef(new THREE.Vector3(0, 1, 0))
  const forwardRef = useRef(new THREE.Vector3())
  const initRef = useRef(false)

  useEffect(() => {
    function update() {
      const { index, t, sectionIndex } = getSectionProgress()
      sectionIndexRef.current = sectionIndex
      progressRef.current = sectionIndex / (SECTION_IDS_ORDERED.length - 1)
      const a = CAMERA_POSITIONS[index]
      const b = CAMERA_POSITIONS[Math.min(index + 1, CAMERA_POSITIONS.length - 1)]
      const interp = lerpKeyframes(a, b, t)
      baseRef.current.position.set(...interp.position)
      baseRef.current.lookAt.set(...interp.lookAt)
      baseRef.current.fov = interp.fov
    }
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: update,
    })
    update()
    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => {
      trigger.kill()
      window.removeEventListener('resize', onResize)
    }
  }, [camera])

  useEffect(() => {
    if (initRef.current) return
    initRef.current = true
    camera.position.set(...first.position)
    camera.lookAt(new THREE.Vector3(...first.lookAt))
    camera.fov = first.fov
    camera.updateProjectionMatrix()
  }, [camera, first])

  useFrame((state) => {
    const base = baseRef.current
    const target = targetRef.current
    const progress = progressRef.current

    target.position.copy(base.position)
    target.lookAt.copy(base.lookAt)
    target.fov = base.fov

    if (progress < HERO_MAX) {
      orbitY(target.position, base.lookAt.x, base.lookAt.z, state.clock.elapsedTime * ORBIT_SPEED)
    }

    const t = state.clock.elapsedTime
    forwardRef.current.subVectors(currentLookAtRef.current, camera.position).normalize()
    rightRef.current.crossVectors(upRef.current, forwardRef.current).normalize()
    const breathX = Math.sin(t * BREATH_SPEED) * BREATH
    const breathY = Math.cos(t * BREATH_SPEED * 0.7) * BREATH * 0.5
    const mouse = getMouse()
    camera.position.lerp(target.position, 0.08)
    camera.position.addScaledVector(rightRef.current, breathX + mouse.x * PARALLAX)
    camera.position.y += breathY + mouse.y * PARALLAX
    currentLookAtRef.current.lerp(target.lookAt, 0.08)
    camera.lookAt(currentLookAtRef.current)
    if (sectionIndexRef.current === EXPERIENCE_INDEX) {
      camera.getWorldDirection(tiltAxisRef.current)
      camera.rotateOnWorldAxis(tiltAxisRef.current, EXPERIENCE_TILT)
    }
    camera.fov += (target.fov - camera.fov) * 0.08
    camera.updateProjectionMatrix()
  })
}
