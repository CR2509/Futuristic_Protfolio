/**
 * Camera keyframes per section. Scrolling drives the camera through these zones —
 * each section feels like a room; no flat page scroll. Used by useScrollCamera + GSAP ScrollTrigger.
 */
export const SECTION_ORDER = ['hero', 'about', 'education', 'skills', 'projects', 'experience', 'contact']

export const SECTION_IDS = {
  hero: 'zone-hero',
  about: 'zone-about',
  education: 'zone-education',
  skills: 'zone-skills',
  projects: 'zone-projects',
  experience: 'zone-experience',
  contact: 'zone-contact',
}

/** @type {{ position: [number,number,number], lookAt: [number,number,number], fov: number }[]} */
export const CAMERA_POSITIONS = [
  { position: [0, 1.8, 8], lookAt: [0.2, 0.1, 0], fov: 58 },
  { position: [3, 1.2, 6.5], lookAt: [0.5, 0.3, 0], fov: 52 },
  { position: [-2.5, 1.5, 6], lookAt: [-0.3, 0.2, 0], fov: 55 },
  { position: [5, 2, 4.5], lookAt: [1, 0.5, 0], fov: 62 },
  { position: [6.5, 1, 2.5], lookAt: [2, 0.3, 0], fov: 58 },
  { position: [6, 1.5, 2], lookAt: [1.5, 0.3, 0], fov: 52 },
  { position: [0, 2.2, 7], lookAt: [0, 0.5, 0], fov: 56 },
]
