import { HUDPanel } from '@/components/ui/HUDPanel'

const EXPERIENCES = [
  {
    role: 'Senior Software Engineer',
    company: 'Tech Company',
    period: '2022 - Present',
    location: 'Remote',
    description: 'Leading frontend architecture for enterprise applications. Implemented micro-frontend architecture reducing load times by 40%.',
    achievements: [
      'Led team of 5 engineers',
      'Reduced bundle size by 60%',
      'Implemented CI/CD pipeline',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Startup Inc',
    period: '2020 - 2022',
    location: 'New York, NY',
    description: 'Built and scaled SaaS platform from MVP to 100k+ users. Full ownership of backend services and database architecture.',
    achievements: [
      'Scaled to 100k+ users',
      'Built real-time features',
      'Integrated payment systems',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2018 - 2020',
    location: 'San Francisco, CA',
    description: 'Created interactive web experiences for Fortune 500 clients. Specialized in animations and performance optimization.',
    achievements: [
      'Delivered 30+ projects',
      '98% client satisfaction',
      'Won 2 design awards',
    ],
  },
]

export function Experience() {
  return (
    <section
      id="zone-experience"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Work <span className="text-cyan-400">Experience</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm">MISSION HISTORY // CHRONOLOGICAL</p>
        </div>
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-cyan-500/50 to-transparent transform md:-translate-x-1/2" />
          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-cyan-500 rounded-full transform -translate-x-1/2 border-4 border-slate-900 z-10">
                  <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-20" />
                </div>
                <div className="md:hidden pl-8 mb-2">
                  <span className="text-cyan-400 font-mono text-sm">{exp.period}</span>
                </div>
                <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <HUDPanel variant={index === 0 ? 'accent' : 'default'}>
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                          <p className="text-cyan-400">{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <div className="hidden md:block text-cyan-400 font-mono text-sm">{exp.period}</div>
                          <div className="text-slate-500 text-xs flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{exp.description}</p>
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono text-cyan-400 uppercase">Key Achievements</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </HUDPanel>
                </div>
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
