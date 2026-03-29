/**
 * Cinematic 3D portfolio. Preloader (arc reactor + name) then main app.
 * Scroll = camera through zones; UI floats as holographic overlays.
 */
import { useState } from 'react'
import { ArcReactorPreloader } from '@/components/Preloader/ArcReactorPreloader'
import { SceneCanvas } from '@/components/three/SceneCanvas'
import { ScanLines } from '@/components/ui/ScanLines'
import { NavHUD } from '@/components/ui/NavHUD'
import { useCurrentSection, useScrollToSection } from '@/hooks/useCurrentSection'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Education } from '@/components/sections/Education'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Contact } from '@/components/sections/Contact'

function PortfolioContent() {
  const currentSection = useCurrentSection()
  const scrollToSection = useScrollToSection()

  return (
    <>
      <ScanLines />
      <NavHUD currentSection={currentSection} onNavigate={scrollToSection} />
      <div className="relative z-10 cinematic-content min-h-screen bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </>
  )
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <>
      {!preloaderDone && (
        <ArcReactorPreloader onComplete={() => setPreloaderDone(true)} />
      )}
      {preloaderDone && (
        <SceneCanvas>
          <PortfolioContent />
        </SceneCanvas>
      )}
    </>
  )
}
