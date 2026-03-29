# Cinematic 3D Portfolio

A **new** portfolio project (built from scratch). **Preloader**: arc reactor (black → blue light) + your name, then the main experience. Scrolling moves the **camera through a 3D world**; UI floats as holographic overlays.

## Preloader

- Full-screen black → arc reactor powers up (bright blue light) → your name slides in with a subtle futuristic animation → fade to black → main page.
- **Change your name**: edit `DISPLAY_NAME` in `src/components/Preloader/ArcReactorPreloader.jsx`.

## Experience

- **Scroll = camera travel** through Hero → About → Education → Skills → Projects → Experience → Contact.
- **3D world**: dark metallic floor, fog, neon cyan/red lights, particles, central energy core with rotating ring.
- **Hologram character** near the core; camera orbits slightly in the hero zone.
- **Effects**: mouse parallax, camera breathing, light flicker, particle drift.
- **UI**: Iron-Man-style HUD panels, glassmorphism, neon borders, scan-line overlay.

## Tech stack

- **React** + **Vite**
- **Three.js** via **@react-three/fiber**
- **@react-three/drei**
- **GSAP** + **ScrollTrigger**
- **Tailwind CSS**

## Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

## Deployment

- **Vercel**: Connect the repo; framework is set to Vite in `vercel.json`. Build output: `dist`.
- **Netlify**: Build command `npm run build`, publish directory `dist`.
- **Static**: Run `npm run build` and deploy the `dist` folder.

## Project structure

```
src/
  components/
    three/SceneCanvas.jsx   # Fullscreen 3D scene
    ui/ScanLines.jsx, NavHUD.jsx, HUDPanel.jsx
    sections/Hero.jsx ... Contact.jsx
  config/cameraPositions.js # Camera keyframes per zone
  hooks/useScrollCamera.js, useCurrentSection.js
  lib/mouseParallax.js
  App.jsx
```

## Performance

- Particle count capped; instanced mesh (single draw call).
- Canvas mounted client-only; `dpr` capped at 2; `powerPreference: 'high-performance'`.
- Refs and `useMemo` in `useFrame` to avoid allocations. See comments in `SceneCanvas.jsx` and `useScrollCamera.js`.
