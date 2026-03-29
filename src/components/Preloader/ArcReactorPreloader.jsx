/**
 * Preloader: arc reactor → breaks open → strong blue light burst → screen blurs → light slowly fades → name → app.
 * Edit DISPLAY_NAME to your name.
 */
import { useState, useEffect } from 'react'

const DISPLAY_NAME = 'CHIRANTH'

const PRELOADER_DURATION_MS = 7200

export function ArcReactorPreloader({ onComplete }) {
  const [phase, setPhase] = useState('idle') // idle | reactor | break | burst | blur | fade | name | exit

  useEffect(() => {
    const t1 = 400   // reactor visible, dim
    const t2 = t1 + 600   // reactor brightens
    const t3 = t2 + 400   // BREAK OPEN + strong blue light
    const t4 = t3 + 200   // blur kicks in
    const t5 = t4 + 2200  // light and blur slowly fade out
    const t6 = t5 + 800   // name slides in
    const t7 = t6 + 1800  // fade to black
    const t8 = PRELOADER_DURATION_MS  // show app

    const id1 = setTimeout(() => setPhase('reactor'), t1)
    const id2 = setTimeout(() => setPhase('break'), t2)
    const id3 = setTimeout(() => setPhase('burst'), t3)
    const id4 = setTimeout(() => setPhase('blur'), t4)
    const id5 = setTimeout(() => setPhase('fade'), t5)
    const id6 = setTimeout(() => setPhase('name'), t6)
    const id7 = setTimeout(() => setPhase('exit'), t7)
    const id8 = setTimeout(() => onComplete?.(), t8)

    return () => {
      [id1, id2, id3, id4, id5, id6, id7, id8].forEach(clearTimeout)
    }
  }, [onComplete])

  const showReactor = phase !== 'idle' && phase !== 'exit'
  const isBroken = phase === 'break' || phase === 'burst' || phase === 'blur' || phase === 'fade' || phase === 'name'
  const lightOn = phase === 'burst' || phase === 'blur' || phase === 'fade' || phase === 'name'
  const lightIntensity = phase === 'burst' || phase === 'blur' ? 1 : 0
  const blurAmount = phase === 'blur' ? 14 : phase === 'fade' ? 8 : phase === 'name' ? 3 : 0

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden"
      aria-hidden
    >
      {/* Arc reactor — breaks into segments that fly apart */}
      <div className="absolute flex items-center justify-center w-40 h-40">
        {/* Outer ring — breaks open */}
        <div
          className={`absolute w-48 h-48 rounded-full border-2 border-cyan-500/60 transition-all ${
            showReactor ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{
            boxShadow: isBroken ? 'none' : '0 0 30px rgba(34, 211, 238, 0.4)',
            animation: showReactor && !isBroken ? 'preloader-ring-spin 6s linear infinite' : isBroken ? 'preloader-ring-burst 0.55s ease-out forwards' : 'none',
          }}
        />
        {/* Reactor core — single circle that "breaks" by scaling out and fading; shards implied by ring burst */}
        <div
          className={`absolute w-24 h-24 rounded-full border-2 border-cyan-400 bg-cyan-500/40 ${
            showReactor ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
          style={{
            boxShadow: phase === 'reactor' ? '0 0 35px rgba(34, 211, 238, 0.7), inset 0 0 20px rgba(34, 211, 238, 0.4)' : 'none',
            animation: phase === 'break' ? 'preloader-core-burst 0.5s ease-out forwards' : 'none',
          }}
        />
        {/* Center dot — stays then vanishes in burst */}
        <div
          className={`absolute w-4 h-4 rounded-full bg-cyan-300 transition-all duration-200 ${
            phase === 'reactor' || phase === 'break' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{
            boxShadow: '0 0 20px rgba(34, 211, 238, 1), inset 0 0 8px rgba(255,255,255,0.6)',
          }}
        />
      </div>

      {/* Strong blue light burst — fills screen, then slowly fades out */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 150% 150% at 50% 50%, rgba(34, 211, 238, 0.85), rgba(6, 182, 212, 0.5), rgba(0,0,0,0.1) 60%, transparent 75%)',
          opacity: lightOn ? (phase === 'burst' || phase === 'blur' ? 1 : 0) : 0,
          transition: 'opacity 2.5s ease-out',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 120% 120% at 50% 50%, rgba(255,255,255,0.4), rgba(34, 211, 238, 0.25), transparent 55%)',
          opacity: lightOn ? (phase === 'burst' || phase === 'blur' ? 1 : 0) : 0,
          transition: 'opacity 2.2s ease-out',
        }}
      />

      {/* Blur overlay — screen blurs strongly then slowly fades with light */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-[1.8s] ease-out"
        style={{
          backdropFilter: `blur(${blurAmount}px)`,
          WebkitBackdropFilter: `blur(${blurAmount}px)`,
          background: phase === 'blur' ? 'rgba(6, 182, 212, 0.08)' : phase === 'fade' ? 'rgba(6, 182, 212, 0.03)' : 'transparent',
          opacity: blurAmount > 0 ? 1 : 0,
        }}
      />

      {/* Name: appears as light fades, slides up */}
      <div
        className={`relative z-10 mt-56 transition-all duration-[1.4s] ease-out ${
          phase === 'name' || phase === 'exit' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span
          className="text-3xl md:text-5xl font-extralight tracking-[0.25em] text-white uppercase"
          style={{
            textShadow: '0 0 30px rgba(34, 211, 238, 0.9), 0 0 60px rgba(6, 182, 212, 0.5), 0 0 90px rgba(34, 211, 238, 0.3)',
            letterSpacing: '0.28em',
          }}
        >
          {DISPLAY_NAME}
        </span>
        <div
          className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent transition-all duration-1000 ${
            phase === 'name' || phase === 'exit' ? 'opacity-90 w-full' : 'opacity-0 w-0'
          }`}
        />
      </div>

      {/* Exit: fade to black */}
      <div
        className={`absolute inset-0 bg-black pointer-events-none transition-opacity duration-1000 ${
          phase === 'exit' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
