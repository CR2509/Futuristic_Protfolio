'use client'

import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { key: 'hero', label: 'HOME' },
  { key: 'about', label: 'ABOUT' },
  { key: 'education', label: 'EDUCATION' },
  { key: 'skills', label: 'SKILLS' },
  { key: 'projects', label: 'PROJECTS' },
  { key: 'experience', label: 'EXPERIENCE' },
  { key: 'contact', label: 'CONTACT' },
]

export function NavHUD({ currentSection, onNavigate }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex justify-center py-4">
      <div className="flex items-center gap-1 px-4 py-2 bg-slate-900/70 backdrop-blur-xl border border-cyan-500/40 rounded-full shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400/20 ring-inset transition-shadow duration-300 hover:shadow-cyan-400/20">
        <span className="text-cyan-400 font-mono mr-2">[</span>
        {NAV_ITEMS.map((item, index) => (
          <button
            key={item.key}
            onClick={() => onNavigate?.(item.key)}
            className={cn(
              'relative px-3 py-1 text-xs font-mono uppercase tracking-wider transition-all duration-300 rounded',
              currentSection === item.key ? 'text-cyan-300' : 'text-slate-400 hover:text-cyan-400'
            )}
          >
            {currentSection === item.key && (
              <span className="absolute inset-0 bg-cyan-500/25 rounded ring-1 ring-cyan-400/30" />
            )}
            <span className="relative flex items-center gap-1">
              <span className="text-cyan-600">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-slate-500">/</span>
              <span>{item.label}</span>
            </span>
          </button>
        ))}
        <span className="text-cyan-400 font-mono ml-2">]</span>
      </div>
    </nav>
  )
}
