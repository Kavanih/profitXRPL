import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import ParticleField from './ParticleField'

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current.querySelectorAll('.hero-line'),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      )
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/annimate1.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ zIndex: 0 }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />
      <div
        ref={overlayRef}
        className="absolute inset-0 animate-gradient"
        style={{
          zIndex: 2,
          background:
            'linear-gradient(135deg, rgba(251,146,60,0.08), rgba(168,85,247,0.08), rgba(34,211,238,0.06), rgba(236,72,153,0.05))',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0" style={{ zIndex: 3 }}>
        <ParticleField count={80} opacity={0.5} />
      </div>

      {/* Floating tarot cards */}
      <FloatingCards />

      {/* Main content */}
      <div
        ref={textRef}
        className="relative flex flex-col items-center text-center px-4 gap-6"
        style={{ zIndex: 10 }}
      >
        {/* Token badge */}
        <motion.div
          className="hero-line glass-panel px-5 py-2 rounded-full border animate-border-glow"
          initial={{ opacity: 0 }}
        >
          <span
            className="text-xs tracking-[0.4em] uppercase text-orange-300 font-medium"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            XRP Ledger · Living Ledger Token
          </span>
        </motion.div>

        {/* Main title */}
        <div className="hero-line flex flex-col items-center gap-1">
          <h1
            className="font-black text-5xl sm:text-7xl md:text-9xl leading-none tracking-tight neon-text"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            $PROFIT
          </h1>
          <p
            className="text-white/50 text-sm md:text-base tracking-[0.5em] uppercase font-light mt-2"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            The Wizard of the
          </p>
          <p
            className="text-2xl md:text-4xl font-bold tracking-[0.3em] uppercase"
            style={{
              fontFamily: 'Cinzel, serif',
              background: 'linear-gradient(90deg, #22d3ee, #a855f7, #ec4899)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            LIVING LEDGER
          </p>
        </div>

        {/* Subtext */}
        <div className="hero-line flex flex-col items-center gap-1">
          {['Search the Dark', 'Find the Profit', 'Unlock the Light Within'].map((line, i) => (
            <p
              key={i}
              className="text-sm md:text-base tracking-[0.3em] uppercase"
              style={{
                fontFamily: 'Orbitron, monospace',
                color: i === 1 ? '#fb923c' : 'rgba(255,255,255,0.5)',
                textShadow: i === 1 ? '0 0 20px rgba(251,146,60,0.6)' : 'none',
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hero-line flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href="#token"
            className="glow-btn px-8 py-4 rounded-full font-bold tracking-widest uppercase text-orange-300 text-sm cursor-pointer"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            Enter the Ledger
          </a>
          <a
            href="#path"
            className="px-8 py-4 rounded-full font-bold tracking-widest uppercase text-cyan-300 text-sm cursor-pointer"
            style={{
              fontFamily: 'Orbitron, monospace',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(34,211,238,0.3)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.borderColor = 'rgba(34,211,238,0.8)'
              el.style.boxShadow = '0 0 25px rgba(34,211,238,0.4)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.borderColor = 'rgba(34,211,238,0.3)'
              el.style.boxShadow = 'none'
            }}
          >
            View the Path
          </a>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-line flex flex-col items-center gap-2 mt-4 opacity-40"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-orange-400" />
          <span className="text-xs tracking-widest uppercase text-orange-300"
            style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.55rem' }}>
            Scroll to Begin
          </span>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{
          zIndex: 11,
          background: 'linear-gradient(to bottom, transparent, #000)',
        }}
      />
    </section>
  )
}

function FloatingCards() {
  const cards = [
    { label: 'WISDOM', color: '#fb923c', x: '-38vw', y: '10vh', delay: 0, rotate: -15 },
    { label: 'POWER', color: '#a855f7', x: '38vw', y: '5vh', delay: 0.8, rotate: 12 },
    { label: 'LEDGER', color: '#22d3ee', x: '-32vw', y: '-15vh', delay: 1.5, rotate: -8 },
    { label: 'PROFIT', color: '#ec4899', x: '34vw', y: '-20vh', delay: 0.4, rotate: 18 },
  ]

  return (
    <>
      {cards.map((card) => (
        <motion.div
          key={card.label}
          className="absolute hidden md:flex flex-col items-center justify-center w-20 h-28 rounded-xl"
          style={{
            left: '50%',
            top: '50%',
            x: card.x,
            y: card.y,
            zIndex: 5,
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${card.color}40`,
            boxShadow: `0 0 20px ${card.color}20`,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.4, 0.7, 0.4],
            y: [card.y, `calc(${card.y} - 12px)`, card.y],
            scale: [1, 1.04, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: card.delay,
            ease: 'easeInOut',
          }}
        >
          <div
            className="w-6 h-6 rounded-full mb-2"
            style={{ background: card.color, boxShadow: `0 0 12px ${card.color}` }}
          />
          <span
            className="text-xs font-bold tracking-widest"
            style={{ color: card.color, fontFamily: 'Orbitron, monospace', fontSize: '0.5rem' }}
          >
            {card.label}
          </span>
        </motion.div>
      ))}
    </>
  )
}
