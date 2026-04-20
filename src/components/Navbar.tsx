import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Portal', href: '#token' },
  { label: 'Path', href: '#path' },
  { label: 'Lore', href: '#lore' },
  { label: 'Access', href: '#cta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          width: 'max-content',
          maxWidth: 'calc(100vw - 2rem)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.55rem 1rem',
            borderRadius: '9999px',
            background: scrolled ? 'rgba(0,0,0,0.78)' : 'rgba(255,255,255,0.04)',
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
          <a
            href="#hero"
            style={{ position: 'relative', width: 30, height: 30, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
          >
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: '2px solid #fb923c', boxShadow: '0 0 12px #fb923c',
              animation: 'rotateSlow 8s linear infinite',
            }} />
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#fb923c', boxShadow: '0 0 8px #fb923c', position: 'relative' }} />
          </a>

          {/* Desktop nav links — hidden on mobile */}
          <div className="hidden sm:flex items-center" style={{ gap: '1.1rem' }}>
            <div style={{ width: 1, height: 18, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* $PROFIT CTA */}
          <a
            href="#token"
            className="glow-btn"
            style={{
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.58rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#fdba74',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            $PROFIT
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="sm:hidden"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.2rem 0.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              flexShrink: 0,
            }}
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: i === 2 ? 14 : 20,
                  height: 1.5,
                  borderRadius: 2,
                  background: menuOpen ? '#fb923c' : 'rgba(255,255,255,0.6)',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="sm:hidden"
            style={{
              position: 'fixed',
              top: '5rem',
              left: '1rem',
              right: '1rem',
              zIndex: 49,
              background: 'rgba(4,4,10,0.96)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '1.25rem',
              overflow: 'hidden',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem 1.25rem',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.65)',
                  textDecoration: 'none',
                  borderBottom: i < NAV_LINKS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#fb923c'
                  e.currentTarget.style.background = 'rgba(251,146,60,0.07)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.65)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <span style={{ color: '#fb923c', fontSize: '0.75rem' }}>◈</span>
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
