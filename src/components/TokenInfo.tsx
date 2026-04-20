import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const LINKS = [
  { label: 'X (Twitter)', href: 'https://x.com', color: '#22d3ee', icon: '𝕏' },
  { label: 'Discord', href: 'https://discord.com', color: '#a855f7', icon: '◈' },
  { label: 'First Ledger', href: 'https://firstledger.net', color: '#fb923c', icon: '◎' },
  { label: 'X Magnetic', href: 'https://xmagnetic.org', color: '#ec4899', icon: '⬡' },
  { label: 'DEX Screener', href: 'https://dexscreener.com', color: '#4ade80', icon: '◉' },
]

const CONTRACT = 'rJwLNwaBUh9a7ajk9FeeLAuA791wVe3oyg'

export default function TokenInfo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const copyAddress = () => {
    navigator.clipboard.writeText(CONTRACT)
  }

  return (
    <section id="token" className="relative py-32 px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, #fb923c 0%, transparent 70%)', filter: 'blur(60px)' }} />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        style={{ position: 'relative', zIndex: 1, maxWidth: '64rem', marginLeft: 'auto', marginRight: 'auto', width: '100%' }}
      >
        {/* Section label */}
        <div className="flex flex-col items-center gap-3 mb-12">
          <span
            className="text-xs tracking-[0.5em] uppercase text-orange-400/70 font-medium"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            ◈ Token Portal ◈
          </span>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 900,
            background: 'linear-gradient(90deg, #fb923c, #22d3ee, #a855f7)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textAlign: 'center',
            lineHeight: 1.2,
          }}>
            The Living Ledger
          </h2>
          <p style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            XRP Ledger · Onchain · Immutable
          </p>
        </div>

        {/* Main glass panel */}
        <div
          className="rounded-3xl animate-border-glow"
          style={{
            padding: 'clamp(2rem, 4vw, 3.5rem)',
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            border: '1px solid rgba(251,146,60,0.3)',
          }}
        >
          {/* XRPL badge row */}
          <div className="flex justify-center gap-4 mb-10" style={{ flexWrap: 'wrap' }}>
            {[
              { dot: '#fb923c', label: 'Powered by XRPL' },
              { dot: '#22d3ee', label: 'Fast Settlement' },
              { dot: '#4ade80', label: 'Low Fees' },
            ].map(b => (
              <div key={b.label}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full"
                style={{ background: `${b.dot}0d`, border: `1px solid ${b.dot}25` }}
              >
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: b.dot }} />
                <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.6rem', color: b.dot, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  {b.label}
                </span>
              </div>
            ))}
          </div>

          {/* Address */}
          <div className="flex flex-col items-center gap-4 mb-10">
            <p style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem', letterSpacing: '0.5em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
              Coin Address
            </p>
            <button
              onClick={copyAddress}
              className="group transition-all duration-300 cursor-pointer w-full"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                padding: '1.1rem 1.5rem',
                borderRadius: '1rem',
                background: 'rgba(34,211,238,0.04)',
                border: '1px solid rgba(34,211,238,0.15)',
                fontFamily: 'monospace',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = 'rgba(34,211,238,0.5)'
                el.style.boxShadow = '0 0 30px rgba(34,211,238,0.15)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.borderColor = 'rgba(34,211,238,0.15)'
                el.style.boxShadow = 'none'
              }}
            >
              <span style={{ color: '#22d3ee', fontSize: 'clamp(0.75rem, 1.8vw, 1rem)', wordBreak: 'break-all', textAlign: 'center', lineHeight: 1.6, letterSpacing: '0.05em' }}>
                {CONTRACT}
              </span>
              <span className="flex-shrink-0 group-hover:text-cyan-400 transition-colors" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '1.1rem' }}>
                ⎘
              </span>
            </button>
            <p style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.2)' }}>
              Tap to copy address
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px mb-8"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(251,146,60,0.3), transparent)' }} />

          {/* Security warning */}
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem 1.5rem',
              borderRadius: '0.875rem',
              marginBottom: '2rem',
              background: 'rgba(251,146,60,0.05)',
              border: '1px solid rgba(251,146,60,0.18)',
            }}
          >
            <span style={{ color: '#fb923c', fontSize: '1.1rem', flexShrink: 0 }}>⚠</span>
            <p style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.62rem', color: 'rgba(251,146,60,0.7)', letterSpacing: '0.12em' }}>
              Beware of Scams — Only official links below
            </p>
          </div>

          {/* Links as glowing nodes */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.75rem 1.4rem',
                  borderRadius: '9999px',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: link.color,
                  background: `${link.color}0d`,
                  border: `1px solid ${link.color}30`,
                  cursor: 'pointer',
                  textDecoration: 'none',
                }}
                whileHover={{
                  scale: 1.08,
                  boxShadow: `0 0 24px ${link.color}55`,
                  borderColor: `${link.color}90`,
                  backgroundColor: `${link.color}18`,
                }}
              >
                <span style={{ fontSize: '1rem' }}>{link.icon}</span>
                {link.label}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
