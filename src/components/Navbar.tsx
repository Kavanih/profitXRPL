import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Portal', href: '#token' },
  { label: 'Path', href: '#path' },
  { label: 'Lore', href: '#lore' },
  { label: 'Access', href: '#cta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-auto"
    >
      <div
        className="flex items-center gap-6 px-6 py-3 rounded-full"
        style={{
          background: scrolled
            ? 'rgba(0,0,0,0.7)'
            : 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: scrolled
            ? '0 0 30px rgba(251,146,60,0.15), 0 8px 32px rgba(0,0,0,0.4)'
            : '0 0 20px rgba(251,146,60,0.08)',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo Ring */}
        <a href="#hero" className="relative w-8 h-8 flex-shrink-0">
          <div
            className="w-8 h-8 rounded-full border-2 border-orange-400 animate-rotate-slow"
            style={{ boxShadow: '0 0 12px #fb923c' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-2.5 h-2.5 rounded-full bg-orange-400"
              style={{ boxShadow: '0 0 8px #fb923c' }}
            />
          </div>
        </a>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10" />

        {/* Links */}
        {NAV_LINKS.map(link => (
          <a
            key={link.label}
            href={link.href}
            className="relative text-sm font-medium tracking-widest uppercase text-white/60 hover:text-white transition-colors duration-300 group"
            style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem' }}
          >
            {link.label}
            <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-orange-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
          </a>
        ))}

        {/* CTA pill */}
        <a
          href="#token"
          className="glow-btn px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-orange-300 cursor-pointer"
          style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.6rem' }}
        >
          $PROFIT
        </a>
      </div>
    </motion.nav>
  )
}
