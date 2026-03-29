import { HUDPanel } from '@/components/ui/HUDPanel'
import { CharacterPlaceholder } from '@/components/scenePlaceholders/CharacterPlaceholder'

export function Hero() {
  return (
    <section
      id="zone-hero"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <HUDPanel title="System Online">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm">
                  <span className="animate-pulse">▶</span>
                  <span>INITIALIZING INTERFACE...</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  <span className="block text-cyan-400">Hello, I&apos;m</span>
                  <span
                    className="block mt-2"
                    style={{ textShadow: '0 0 30px rgba(0, 255, 255, 0.5)' }}
                  >
                    CHIRANTH
                  </span>
                </h1>
                <p className="text-xl text-slate-300 font-light leading-relaxed">
                  Full-Stack Developer • Creative Technologist • Problem Solver
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                  <span className="px-3 py-1 text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400">
                    REACT
                  </span>
                  <span className="px-3 py-1 text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400">
                    THREE.JS
                  </span>
                  <span className="px-3 py-1 text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400">
                    NODE.JS
                  </span>
                  <span className="px-3 py-1 text-xs font-mono bg-red-500/10 border border-red-500/30 rounded text-red-400">
                    AI/ML
                  </span>
                </div>
              </div>
            </HUDPanel>
            <a
              href="#zone-about"
              className="group flex items-center gap-3 px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 font-mono text-sm hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300"
            >
              <span>EXPLORE MY WORLD</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
          <div className="flex justify-center lg:justify-end">
            <CharacterPlaceholder />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cyan-400/50">
        <span className="text-xs font-mono uppercase tracking-widest">Scroll to Navigate</span>
        <div className="w-6 h-10 border border-cyan-400/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-cyan-400/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
