import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EMBEDS = [
  {
    title: 'First Ledger',
    color: '#fb923c',
    icon: '◎',
    desc: 'Track $PROFIT on First Ledger — the native XRPL explorer.',
    url: 'https://firstledger.net',
    btnLabel: 'Open First Ledger',
  },
  {
    title: 'X Magnetic',
    color: '#22d3ee',
    icon: '⬡',
    desc: 'Discover the community signal on X Magnetic.',
    url: 'https://xmagnetic.org',
    btnLabel: 'Open X Magnetic',
  },
  {
    title: 'DEX Screener',
    color: '#a855f7',
    icon: '◉',
    desc: 'Live price action and trading data on DEX Screener.',
    url: 'https://dexscreener.com',
    btnLabel: 'Open DEX Screener',
  },
]

export default function LiveEmbeds() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="embeds" className="relative py-32 px-4 overflow-hidden">
      {/* BG glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #fb923c 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
        <div
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
      </div>

      <div ref={ref} style={{ position: 'relative', zIndex: 1, maxWidth: '72rem', marginLeft: 'auto', marginRight: 'auto', width: '100%' }}>
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs tracking-[0.5em] uppercase text-purple-400/70"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            ◈ Live Intelligence ◈
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-black text-center"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span style={{
              background: 'linear-gradient(90deg, #fb923c, #a855f7)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              The Experience
            </span>
          </motion.h2>
        </div>

        {/* Embed cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EMBEDS.map((embed, i) => (
            <motion.div
              key={embed.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * i }}
              className="flex flex-col rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: `1px solid ${embed.color}25`,
              }}
            >
              {/* Card header */}
              <div
                className="flex items-center gap-3 px-5 py-4"
                style={{
                  background: `linear-gradient(90deg, ${embed.color}10, transparent)`,
                  borderBottom: `1px solid ${embed.color}20`,
                }}
              >
                <span
                  className="text-xl"
                  style={{ color: embed.color, textShadow: `0 0 12px ${embed.color}` }}
                >
                  {embed.icon}
                </span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: embed.color }}
                  />
                  <span
                    className="font-bold tracking-widest text-sm uppercase"
                    style={{ fontFamily: 'Orbitron, monospace', color: embed.color, fontSize: '0.65rem' }}
                  >
                    {embed.title}
                  </span>
                </div>
              </div>

              {/* Placeholder content with animated lines */}
              <div className="flex-1 p-5 flex flex-col gap-4">
                {/* Animated shimmer bars */}
                <div className="flex flex-col gap-2">
                  {[80, 60, 90, 50].map((w, j) => (
                    <div
                      key={j}
                      className="h-2 rounded-full"
                      style={{
                        width: `${w}%`,
                        background: `linear-gradient(90deg, ${embed.color}20, ${embed.color}40, ${embed.color}20)`,
                        backgroundSize: '200% auto',
                        animation: `shimmer ${2 + j * 0.3}s linear infinite`,
                      }}
                    />
                  ))}
                </div>

                {/* Fake price display */}
                <div
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: `${embed.color}08`, border: `1px solid ${embed.color}15` }}
                >
                  <span className="text-white/40 text-xs" style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.55rem' }}>
                    $PROFIT
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ fontFamily: 'Orbitron, monospace', color: embed.color }}
                  >
                    LIVE ↗
                  </span>
                </div>

                <p className="text-white/40 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {embed.desc}
                </p>

                {/* CTA */}
                <a
                  href={embed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 py-3 rounded-xl font-bold tracking-widest uppercase text-xs cursor-pointer transition-all duration-300"
                  style={{
                    fontFamily: 'Orbitron, monospace',
                    fontSize: '0.6rem',
                    color: embed.color,
                    background: `${embed.color}10`,
                    border: `1px solid ${embed.color}30`,
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = `${embed.color}20`
                    el.style.boxShadow = `0 0 20px ${embed.color}30`
                    el.style.borderColor = `${embed.color}60`
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.background = `${embed.color}10`
                    el.style.boxShadow = 'none'
                    el.style.borderColor = `${embed.color}30`
                  }}
                >
                  {embed.btnLabel}
                  <span>↗</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
