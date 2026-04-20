import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ParticleField from './ParticleField'

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video darker */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/annimate2.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ zIndex: 0, filter: 'brightness(0.3) saturate(1.4)' }}
      />

      {/* Overlays */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0.5) 70%, #000 100%)',
        }}
      />
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          zIndex: 2,
          background: 'linear-gradient(135deg, rgba(251,146,60,0.12), rgba(168,85,247,0.12), rgba(34,211,238,0.08))',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0" style={{ zIndex: 3 }}>
        <ParticleField count={60} opacity={0.4} />
      </div>

      {/* Slow glow pulse */}
      <div
        className="absolute inset-0 animate-glow-pulse pointer-events-none"
        style={{
          zIndex: 4,
          background: 'radial-gradient(ellipse at center, rgba(251,146,60,0.15) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div ref={ref} className="relative flex flex-col items-center text-center px-4 gap-8" style={{ zIndex: 5 }}>
        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.6em] uppercase text-orange-400/60"
          style={{ fontFamily: 'Orbitron, monospace' }}
        >
          ◈ Final Ritual ◈
        </motion.span>

        {/* Main text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3"
        >
          <h2
            className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span style={{
              background: 'linear-gradient(90deg, #fb923c, #22d3ee)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 4s ease infinite',
            }}>
              The Ledger is Alive...
            </span>
          </h2>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight text-white"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Are You Ready,{' '}
            <span style={{
              background: 'linear-gradient(90deg, #ec4899, #a855f7, #fbbf24)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 3s ease infinite',
            }}>
              HERO?
            </span>
          </h2>
        </motion.div>

        {/* Decorative ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-24 h-24"
        >
          <div
            className="absolute inset-0 rounded-full border-2 border-orange-400 animate-rotate-slow"
            style={{ boxShadow: '0 0 30px #fb923c, 0 0 60px rgba(251,146,60,0.3)' }}
          />
          <div
            className="absolute inset-3 rounded-full border border-purple-500/60 animate-rotate-slow"
            style={{ animationDirection: 'reverse', animationDuration: '8s' }}
          />
          <div
            className="absolute inset-6 rounded-full border border-cyan-400/40 animate-rotate-slow"
            style={{ animationDuration: '16s' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-5 h-5 rounded-full bg-orange-400"
              style={{ boxShadow: '0 0 20px #fb923c, 0 0 40px rgba(251,146,60,0.5)' }}
            />
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="#token"
            className="relative inline-flex items-center gap-3 px-8 py-4 sm:px-12 sm:py-5 rounded-full font-black tracking-widest uppercase text-sm cursor-pointer overflow-hidden group"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            {/* Animated gradient bg */}
            <div
              className="absolute inset-0 animate-gradient rounded-full"
              style={{
                background: 'linear-gradient(90deg, #fb923c, #a855f7, #22d3ee, #ec4899, #fb923c)',
                backgroundSize: '300% 100%',
                opacity: 0.9,
              }}
            />
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ boxShadow: '0 0 40px rgba(251,146,60,0.8), 0 0 80px rgba(251,146,60,0.4)' }}
            />
            <span className="relative text-black font-black">Enter the System</span>
            <span className="relative text-black text-lg">⬡</span>
          </a>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.4 } : {}}
          transition={{ delay: 0.8 }}
          style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', textAlign: 'center', wordBreak: 'break-all', maxWidth: '22rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}
        >
          XRP Ledger<br/>rJwLNwaBUh9a7ajk9FeeLAuA791wVe3oyg
        </motion.p>
      </div>

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ zIndex: 6, background: 'linear-gradient(to bottom, transparent, #000)' }}
      />
    </section>
  )
}
