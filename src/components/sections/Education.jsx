import { HUDPanel } from '@/components/ui/HUDPanel'

const EDUCATION = [
  {
    degree: 'Master of Computer Science',
    school: 'University Name',
    year: '2020 - 2022',
    description: 'Specialized in AI and Machine Learning',
    gpa: '3.9/4.0',
  },
  {
    degree: 'Bachelor of Computer Science',
    school: 'Another University',
    year: '2016 - 2020',
    description: 'Focus on Software Engineering',
    gpa: '3.8/4.0',
  },
]

const CERTIFICATIONS = [
  { name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' },
  { name: 'Google Cloud Professional', issuer: 'Google', year: '2022' },
  { name: 'React Advanced Patterns', issuer: 'Frontend Masters', year: '2023' },
]

export function Education() {
  return (
    <section
      id="zone-education"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Education & <span className="text-cyan-400">Certifications</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm">KNOWLEDGE DATABASE // LOADING...</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-cyan-400 font-mono text-sm flex items-center gap-2">
              <span className="w-8 h-px bg-cyan-400" />
              ACADEMIC RECORDS
            </h3>
            {EDUCATION.map((edu, index) => (
              <HUDPanel key={index} variant="default">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xl font-semibold text-white">{edu.degree}</h4>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-cyan-400">{edu.school}</p>
                  <p className="text-slate-400 text-sm">{edu.description}</p>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs font-mono text-slate-500">GPA:</span>
                    <span className="text-green-400 font-mono">{edu.gpa}</span>
                  </div>
                </div>
              </HUDPanel>
            ))}
          </div>
          <div className="space-y-4">
            <h3 className="text-cyan-400 font-mono text-sm flex items-center gap-2">
              <span className="w-8 h-px bg-cyan-400" />
              CERTIFICATIONS
            </h3>
            <HUDPanel variant="accent">
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 bg-slate-800/50 rounded border border-red-500/20 hover:border-red-400/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded bg-red-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{cert.name}</h4>
                      <p className="text-slate-400 text-sm">{cert.issuer} • {cert.year}</p>
                    </div>
                    <div className="text-green-400 text-xs font-mono">VERIFIED</div>
                  </div>
                ))}
              </div>
            </HUDPanel>
          </div>
        </div>
      </div>
    </section>
  )
}
