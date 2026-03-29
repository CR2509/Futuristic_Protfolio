import { HUDPanel } from '@/components/ui/HUDPanel'
import { FloatingIcon } from '@/components/ui/FloatingIcon'

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'Three.js', level: 75 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'GraphQL', level: 78 },
      { name: 'AWS', level: 72 },
    ],
  },
  {
    title: 'Tools & Other',
    skills: [
      { name: 'Git', level: 92 },
      { name: 'Docker', level: 75 },
      { name: 'Figma', level: 80 },
      { name: 'AI/ML', level: 70 },
      { name: 'CI/CD', level: 78 },
    ],
  },
]

export function Skills() {
  return (
    <section
      id="zone-skills"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Technical <span className="text-cyan-400">Arsenal</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm">SYSTEM CAPABILITIES // ACTIVE</p>
        </div>
        <div className="flex justify-center gap-6 mb-12">
          {['⚛', '📦', '🚀', '🔧', '🤖'].map((icon, i) => (
            <FloatingIcon key={i} delay={i * 0.2}>
              <span className="text-2xl">{icon}</span>
            </FloatingIcon>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <HUDPanel
              key={category.title}
              title={category.title}
              variant={catIndex === 1 ? 'accent' : 'default'}
            >
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          catIndex === 1
                            ? 'bg-gradient-to-r from-red-500 to-red-400'
                            : 'bg-gradient-to-r from-cyan-500 to-cyan-400'
                        }`}
                        style={{
                          width: `${skill.level}%`,
                          boxShadow: catIndex === 1
                            ? '0 0 10px rgba(239, 68, 68, 0.5)'
                            : '0 0 10px rgba(0, 255, 255, 0.5)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </HUDPanel>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Languages', value: '6+' },
            { label: 'Frameworks', value: '10+' },
            { label: 'Tools', value: '20+' },
            { label: 'Platforms', value: '5+' },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center p-4 bg-slate-900/50 border border-cyan-500/20 rounded-lg"
            >
              <div className="text-2xl font-bold text-cyan-400">{item.value}</div>
              <div className="text-xs text-slate-400 font-mono uppercase">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
