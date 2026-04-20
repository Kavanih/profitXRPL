import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const MILESTONES = [
  { label: 'Launch', icon: '◎', color: '#fb923c', desc: 'The signal ignites. The ledger awakens.' },
  { label: 'Fellowship', icon: '◈', color: '#22d3ee', desc: 'Believers gather. The circle forms.' },
  { label: 'Heroes', icon: '⬡', color: '#a855f7', desc: 'Chosen ones emerge from the dark.' },
  { label: 'Portal', icon: '◉', color: '#ec4899', desc: 'The gate opens. Access granted.' },
  { label: 'Riddles', icon: '◇', color: '#4ade80', desc: 'Puzzles of power. Wisdom rewarded.' },
  { label: 'Legend', icon: '★', color: '#fbbf24', desc: 'The myth is written. $PROFIT lives.' },
  { label: 'Council', icon: '⬢', color: '#f472b6', desc: 'Governance ascends. The ledger governs.' },
]

export default function RoadmapPath() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section id="path" ref={sectionRef} style={{ position: 'relative', padding: '8rem 1rem', overflow: 'hidden' }}>
      {/* Parallax neon river background */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY, zIndex: 0 }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/image02.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, #000 0%, transparent 20%, transparent 80%, #000 100%)',
        }} />
      </motion.div>

      {/* Glow */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 800, height: 600, borderRadius: '50%', opacity: 0.08,
          background: 'radial-gradient(ellipse, #a855f7 0%, transparent 65%)',
          filter: 'blur(80px)',
        }} />
      </div>

      {/* Content wrapper — centered with inline styles */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto', width: '100%' }}>
        {/* Section header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '5rem' }}>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem', letterSpacing: '0.5em', textTransform: 'uppercase', color: 'rgba(168,85,247,0.7)' }}
          >
            ◈ The Journey ◈
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.2 }}
          >
            <span style={{
              background: 'linear-gradient(90deg, #fb923c, #a855f7, #22d3ee)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              The Path of $PROFIT
            </span>
          </motion.h2>
        </div>

        {/* Path grid */}
        <div style={{ position: 'relative' }}>
          {/* Vertical center spine */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 1,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(to bottom, transparent, rgba(251,146,60,0.3), rgba(168,85,247,0.3), rgba(34,211,238,0.3), transparent)',
          }} />

          {MILESTONES.map((m, i) => (
            <MilestoneNode key={m.label} milestone={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MilestoneNode({
  milestone,
  index,
}: {
  milestone: (typeof MILESTONES)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: isLeft ? 'flex-start' : 'flex-end',
        marginBottom: '3rem',
        width: '100%',
      }}
    >
      {/* Center dot on spine */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: 14,
        height: 14,
        borderRadius: '50%',
        background: milestone.color,
        boxShadow: `0 0 14px ${milestone.color}, 0 0 28px ${milestone.color}60`,
        zIndex: 2,
      }} />

      {/* Card — 44% wide, sitting on its respective side */}
      <MilestoneCard milestone={milestone} index={index} isLeft={isLeft} />
    </motion.div>
  )
}

function MilestoneCard({
  milestone,
  index,
  isLeft,
}: {
  milestone: (typeof MILESTONES)[0]
  index: number
  isLeft: boolean
}) {
  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.borderColor = `${milestone.color}60`
    e.currentTarget.style.boxShadow = `0 0 30px ${milestone.color}25`
  }
  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.borderColor = `${milestone.color}25`
    e.currentTarget.style.boxShadow = 'none'
  }

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        width: '44%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1.25rem 1.5rem',
        borderRadius: '1rem',
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${milestone.color}25`,
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default',
        /* Push card toward the spine */
        marginRight: isLeft ? '6%' : undefined,
        marginLeft: isLeft ? undefined : '6%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ color: milestone.color, textShadow: `0 0 10px ${milestone.color}`, fontSize: '1.2rem' }}>
          {milestone.icon}
        </span>
        <span style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '0.55rem',
          color: 'rgba(255,255,255,0.3)',
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '1rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: milestone.color,
        }}>
          {milestone.label}
        </h3>
        <span style={{ color: '#4ade80', fontSize: '0.85rem' }}>✔</span>
      </div>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.85rem',
        color: 'rgba(255,255,255,0.5)',
        lineHeight: 1.6,
        paddingLeft: '2.2rem',
      }}>
        {milestone.desc}
      </p>
    </div>
  )
}
