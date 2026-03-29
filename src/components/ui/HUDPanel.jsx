'use client'

import { cn } from '@/lib/utils'

export function HUDPanel({ children, className, title, variant = 'default' }) {
  const variantStyles = {
    default: 'border-cyan-500/30 shadow-cyan-500/20',
    accent: 'border-red-500/30 shadow-red-500/20',
    warning: 'border-amber-500/30 shadow-amber-500/20',
  }
  const glowColors = {
    default: 'bg-cyan-500',
    accent: 'bg-red-500',
    warning: 'bg-amber-500',
  }

  return (
    <div
      className={cn(
        'relative rounded-lg p-6',
        'bg-slate-900/70 backdrop-blur-xl border',
        'shadow-lg shadow-cyan-500/10',
        'ring-1 ring-cyan-400/20 ring-inset',
        'transition-shadow duration-300 hover:shadow-cyan-400/15 hover:shadow-xl',
        variantStyles[variant],
        className
      )}
    >
      <div className={cn('absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg',
        variant === 'default' ? 'border-cyan-400' : variant === 'accent' ? 'border-red-400' : 'border-amber-400'
      )} />
      <div className={cn('absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg',
        variant === 'default' ? 'border-cyan-400' : variant === 'accent' ? 'border-red-400' : 'border-amber-400'
      )} />
      <div className={cn('absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg',
        variant === 'default' ? 'border-cyan-400' : variant === 'accent' ? 'border-red-400' : 'border-amber-400'
      )} />
      <div className={cn('absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-lg',
        variant === 'default' ? 'border-cyan-400' : variant === 'accent' ? 'border-red-400' : 'border-amber-400'
      )} />

      <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none">
        <div
          className={cn('absolute inset-x-0 h-px opacity-50', glowColors[variant])}
          style={{ animation: 'scanLine 3s linear infinite' }}
        />
      </div>

      {title && (
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cyan-500/20">
          <div className={cn('w-2 h-2 rounded-full animate-pulse', glowColors[variant])} />
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">{title}</span>
        </div>
      )}

      {children}
    </div>
  )
}
