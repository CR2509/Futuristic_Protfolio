'use client'

import { cn } from '@/lib/utils'

export function FloatingIcon({ children, className, delay = 0 }) {
  return (
    <div
      className={cn('relative group cursor-pointer', className)}
      style={{
        animation: 'float 3s ease-in-out infinite',
        animationDelay: `${delay}s`,
      }}
    >
      <div className="absolute inset-0 bg-cyan-400/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative flex items-center justify-center w-16 h-16 bg-slate-900/80 border border-cyan-500/30 rounded-lg backdrop-blur-sm transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-lg group-hover:shadow-cyan-500/30">
        <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
          {children}
        </div>
      </div>
      <div className="absolute -top-1 -left-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}
