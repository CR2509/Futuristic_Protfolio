'use client'

export function CharacterPlaceholder() {
  return (
    <div className="relative flex items-center justify-center">
      <div
        className="absolute w-64 h-64 rounded-full border-2 border-cyan-400/30"
        style={{
          animation: 'pulse 2s ease-in-out infinite',
          boxShadow: '0 0 40px rgba(0, 255, 255, 0.2), inset 0 0 40px rgba(0, 255, 255, 0.1)',
        }}
      />
      <div
        className="absolute w-48 h-48 rounded-full border border-cyan-500/50"
        style={{ animation: 'spin 10s linear infinite' }}
      >
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full" />
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-red-500 rounded-full" />
      </div>
      <div
        className="absolute w-32 h-32 rounded-full border border-cyan-400/70"
        style={{ animation: 'spin 8s linear infinite reverse' }}
      />
      <div className="relative w-24 h-36 flex flex-col items-center justify-center">
        <div
          className="w-12 h-12 rounded-full bg-gradient-to-b from-cyan-400/30 to-cyan-600/30 border border-cyan-400/50"
          style={{ boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)' }}
        >
          <div className="flex justify-center gap-2 pt-4">
            <div className="w-2 h-1 bg-cyan-300 rounded-full animate-pulse" />
            <div className="w-2 h-1 bg-cyan-300 rounded-full animate-pulse" />
          </div>
        </div>
        <div
          className="w-16 h-20 mt-1 border border-cyan-400/50 rounded-sm relative"
          style={{
            background: 'linear-gradient(180deg, rgba(0, 255, 255, 0.1) 0%, rgba(0, 100, 150, 0.1) 100%)',
            clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
          }}
        >
          <div className="flex justify-center pt-2">
            <div
              className="w-6 h-6 rounded-full bg-cyan-400/50 border border-cyan-300"
              style={{
                boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), inset 0 0 10px rgba(0, 255, 255, 0.5)',
                animation: 'pulse 1.5s ease-in-out infinite',
              }}
            />
          </div>
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute inset-x-0 top-1/3 h-px bg-cyan-400" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-cyan-400" />
            <div className="absolute inset-y-0 left-1/3 w-px bg-cyan-400" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-cyan-400" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span
          className="text-xs font-mono text-cyan-400 uppercase tracking-widest"
          style={{ textShadow: '0 0 10px rgba(0, 255, 255, 0.5)' }}
        >
          [ YOUR CHARACTER ]
        </span>
      </div>
    </div>
  )
}
