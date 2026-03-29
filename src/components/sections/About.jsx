import { HUDPanel } from '@/components/ui/HUDPanel'

export function About() {
  return (
    <section
      id="zone-about"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <HUDPanel title="Personnel File" className="max-w-3xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-cyan-500/30 to-cyan-700/30 border border-cyan-500/50 flex items-center justify-center">
                <span className="text-3xl font-bold text-cyan-400">CH</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">About Me</h2>
                <p className="text-cyan-400 font-mono text-sm">CLASSIFIED // LEVEL 5 ACCESS</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  I&apos;m a passionate developer who thrives at the intersection of
                  creativity and technology. With a love for building immersive
                  digital experiences, I specialize in creating applications that
                  are both functional and visually stunning.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  When I&apos;m not coding, you&apos;ll find me exploring the latest
                  in AI, experimenting with 3D graphics, or contributing to
                  open-source projects.
                </p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/50 rounded border border-cyan-500/20">
                  <h4 className="text-cyan-400 font-mono text-xs mb-2">STATUS</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white">Available for opportunities</span>
                  </div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded border border-cyan-500/20">
                  <h4 className="text-cyan-400 font-mono text-xs mb-2">LOCATION</h4>
                  <span className="text-white">Your City, Country</span>
                </div>
                <div className="p-4 bg-slate-800/50 rounded border border-cyan-500/20">
                  <h4 className="text-cyan-400 font-mono text-xs mb-2">EXPERIENCE</h4>
                  <span className="text-white">5+ Years in Development</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: '50+', label: 'Projects' },
                { value: '30+', label: 'Happy Clients' },
                { value: '5+', label: 'Years Exp' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-slate-800/30 rounded border border-cyan-500/10">
                  <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-mono uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </HUDPanel>
      </div>
    </section>
  )
}
