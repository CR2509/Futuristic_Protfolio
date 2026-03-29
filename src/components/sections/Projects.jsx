import { HUDPanel } from '@/components/ui/HUDPanel'

const PROJECTS = [
  {
    title: 'AI Dashboard',
    description: 'Real-time analytics dashboard with ML-powered insights and predictive modeling.',
    tech: ['React', 'Python', 'TensorFlow', 'D3.js'],
    status: 'DEPLOYED',
    image: '/placeholder-project-1.jpg',
  },
  {
    title: '3D Portfolio Experience',
    description: 'Immersive portfolio website with Three.js animations and scroll-based navigation.',
    tech: ['Three.js', 'React', 'GSAP', 'WebGL'],
    status: 'LIVE',
    image: '/placeholder-project-2.jpg',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory and payment processing.',
    tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    status: 'DEPLOYED',
    image: '/placeholder-project-3.jpg',
  },
  {
    title: 'Real-time Collaboration Tool',
    description: 'WebSocket-based collaboration platform with live editing and video conferencing.',
    tech: ['WebRTC', 'Socket.io', 'Node.js', 'MongoDB'],
    status: 'BETA',
    image: '/placeholder-project-4.jpg',
  },
]

export function Projects() {
  return (
    <section
      id="zone-projects"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm">MISSION ARCHIVES // DECLASSIFIED</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <HUDPanel
              key={project.title}
              variant={index === 0 ? 'accent' : 'default'}
              className="group cursor-pointer hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="space-y-4">
                <div className="relative h-48 bg-slate-800 rounded overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-slate-900"
                    style={{
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 text-xs font-mono rounded ${
                      project.status === 'LIVE' || project.status === 'DEPLOYED'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2 py-1 text-xs font-mono bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded">
                      3D PREVIEW READY
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-slate-800 text-slate-300 rounded border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 py-2 text-sm font-mono text-cyan-400 border border-cyan-500/30 rounded hover:bg-cyan-500/10 transition-colors">
                    VIEW DEMO
                  </button>
                  <button className="flex-1 py-2 text-sm font-mono text-slate-400 border border-slate-600 rounded hover:bg-slate-800 transition-colors">
                    SOURCE CODE
                  </button>
                </div>
              </div>
            </HUDPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
