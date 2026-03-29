import { useState } from 'react'
import { HUDPanel } from '@/components/ui/HUDPanel'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section
      id="zone-contact"
      className="relative min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Initiate <span className="text-cyan-400">Contact</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm">COMMUNICATION CHANNEL // OPEN</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <HUDPanel title="Send Message" variant="accent">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">
                  Identifier
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-red-500/30 rounded text-white placeholder-slate-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400/50 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">
                  Comm Link
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-red-500/30 rounded text-white placeholder-slate-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">
                  Transmission
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-red-500/30 rounded text-white placeholder-slate-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400/50 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-red-500/20 border border-red-500/50 rounded text-red-400 font-mono uppercase tracking-wider hover:bg-red-500/30 hover:border-red-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Transmit Message</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </HUDPanel>
          <div className="space-y-4">
            <HUDPanel title="Direct Links">
              <div className="space-y-4">
                {[
                  {
                    label: 'Email',
                    value: 'hello@yourname.com',
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'GitHub',
                    value: 'github.com/yourname',
                    icon: (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    ),
                  },
                  {
                    label: 'LinkedIn',
                    value: 'linkedin.com/in/yourname',
                    icon: (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ),
                  },
                  {
                    label: 'Twitter',
                    value: '@yourhandle',
                    icon: (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ),
                  },
                ].map((contact) => (
                  <a
                    key={contact.label}
                    href="#"
                    className="flex items-center gap-4 p-3 bg-slate-800/50 rounded border border-cyan-500/20 hover:border-cyan-400/40 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/30 transition-colors">
                      {contact.icon}
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-500 uppercase">{contact.label}</div>
                      <div className="text-white group-hover:text-cyan-400 transition-colors">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </HUDPanel>
            <HUDPanel title="Status">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping" />
                </div>
                <span className="text-green-400 font-mono">ONLINE & AVAILABLE</span>
              </div>
              <p className="text-slate-400 text-sm mt-3">
                Response time: Usually within 24 hours
              </p>
            </HUDPanel>
          </div>
        </div>
        <div className="mt-16 text-center border-t border-cyan-500/20 pt-8">
          <p className="text-slate-500 font-mono text-sm">
            © 2024 CHIRANTH // ALL SYSTEMS OPERATIONAL
          </p>
        </div>
      </div>
    </section>
  )
}
