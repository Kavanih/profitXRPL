import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const LORE_CARDS = [
  {
    title: 'THE GUIDE',
    icon: '◎',
    color: '#fb923c',
    preview: 'A hooded oracle walks the edge of shadow and light...',
    full: 'The Wizard does not speak in words. He speaks in patterns — in the rise and fall of the ledger, in the flicker of the neon rivers. He has always been here. Watching. Waiting for those brave enough to seek the signal in the dark.',
  },
  {
    title: 'THE TOKEN',
    icon: '◈',
    color: '#22d3ee',
    preview: 'Born on the XRPL — a living instrument of power...',
    full: '$PROFIT is not merely a token. It is a key. Forged on the XRP Ledger — immutable, fast, and incorruptible — it carries within it the encoded will of those who seek true value beyond the noise.',
  },
  {
    title: 'THE PURPOSE',
    icon: '⬡',
    color: '#a855f7',
    preview: 'Beyond speculation. Beyond hype. Beyond the ordinary...',
    full: 'The purpose of $PROFIT is not to make you rich. It is to make you wise. To show you that the greatest ledger is not a blockchain — it is the mind that learns to read the invisible flows of energy and opportunity.',
  },
  {
    title: 'THE MATH',
    icon: '◉',
    color: '#ec4899',
    preview: 'Numbers do not lie. The ledger never forgets...',
    full: 'Every transaction tells a story. Every wallet is a chapter. The math of $PROFIT is elegant — designed not for the greedy, but for the patient. For those who understand that compounding belief is the greatest formula.',
  },
  {
    title: 'THE HERO',
    icon: '◇',
    color: '#4ade80',
    preview: 'The hero is not found. The hero is forged...',
    full: 'You are the hero of this story. Not because you bought a token — but because you chose to walk the path when others looked away. Every step you take on this journey adds your light to the ledger. Your name will be remembered.',
  },
  {
    title: 'THE REWARD',
    icon: '★',
    color: '#fbbf24',
    preview: 'What awaits at the summit of mount moon...',
    full: 'The reward is not just profit — it is transformation. Those who carry the token to the waters of mount moon will receive more than wealth. They will receive the knowledge that they dared to believe, when the world could not see the signal.',
  },
]

export default function LoreSystem() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="lore" className="relative py-32 px-4 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #22d3ee 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
      </div>

      <div ref={ref} style={{ position: 'relative', zIndex: 1, maxWidth: '72rem', marginLeft: 'auto', marginRight: 'auto', width: '100%' }}>
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs tracking-[0.5em] uppercase text-cyan-400/70"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            ◈ Ancient Knowledge ◈
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black text-center leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span style={{
              background: 'linear-gradient(90deg, #22d3ee, #a855f7, #ec4899)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              The Lore System
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.5 } : {}}
            transition={{ delay: 0.3 }}
            className="text-sm tracking-widest uppercase text-center text-white/50"
            style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem' }}
          >
            Hover each card to reveal the truth
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LORE_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <LoreCard card={card} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LoreCard({ card }: { card: (typeof LORE_CARDS)[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative h-64 rounded-2xl cursor-pointer overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${card.color}20`,
        transition: 'all 0.4s ease',
        boxShadow: hovered ? `0 0 40px ${card.color}30, inset 0 0 40px ${card.color}08` : 'none',
        borderColor: hovered ? `${card.color}50` : `${card.color}20`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Glow corner */}
      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-full transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top right, ${card.color}30, transparent)`,
          opacity: hovered ? 1 : 0.3,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col">
        {/* Icon + Title always visible */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-2xl transition-all duration-300"
            style={{
              color: card.color,
              textShadow: hovered ? `0 0 20px ${card.color}` : `0 0 8px ${card.color}60`,
            }}
          >
            {card.icon}
          </span>
          <h3
            className="font-black tracking-widest text-sm"
            style={{
              fontFamily: 'Cinzel, serif',
              color: hovered ? card.color : 'rgba(255,255,255,0.8)',
              transition: 'color 0.3s ease',
            }}
          >
            {card.title}
          </h3>
        </div>

        {/* Text content */}
        <AnimatePresence mode="wait">
          {!hovered ? (
            <motion.p
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-white/40 text-sm leading-relaxed italic"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {card.preview}
            </motion.p>
          ) : (
            <motion.p
              key="full"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="text-white/75 text-sm leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {card.full}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Bottom hint */}
        <div className="mt-auto">
          <div
            className="w-full h-px transition-all duration-500"
            style={{
              background: hovered
                ? `linear-gradient(90deg, transparent, ${card.color}, transparent)`
                : 'rgba(255,255,255,0.05)',
            }}
          />
          <p
            className="text-xs mt-2 tracking-widest uppercase transition-colors duration-300"
            style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.5rem',
              color: hovered ? `${card.color}99` : 'rgba(255,255,255,0.2)',
            }}
          >
            {hovered ? 'Truth Revealed' : 'Hover to reveal'}
          </p>
        </div>
      </div>
    </div>
  )
}
