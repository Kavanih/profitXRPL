import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import ParticleField from './ParticleField'

const MESSAGES = [
  'Searching the Dark...',
  'Finding Signal...',
  'Aligning Frequency...',
  'Unlocking $PROFIT...',
]

interface Props {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: Props) {
  const [count, setCount] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)
  const [flash, setFlash] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Count from 0 to 100
    const duration = 3800
    const start = performance.now()
    let raf: number

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * 100))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        // Trigger flash and exit
        setFlash(true)
        setTimeout(() => {
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.6,
              onComplete,
            })
          } else {
            onComplete()
          }
        }, 600)
      }
    }
    raf = requestAnimationFrame(tick)

    // Cycle messages every ~950ms
    const msgInterval = setInterval(() => {
      setMsgIndex(i => Math.min(i + 1, MESSAGES.length - 1))
    }, 950)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(msgInterval)
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      <ParticleField count={120} opacity={0.5} />

      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20 animate-glow-pulse"
        style={{ background: 'radial-gradient(circle, #fb923c 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-15 animate-glow-pulse"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)', animationDelay: '1.5s' }} />

      {/* Flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            className="absolute inset-0 bg-white z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, times: [0, 0.3, 1] }}
          />
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-2 flex flex-col items-center gap-8">
        {/* Ring logo */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-2 border-orange-400 animate-rotate-slow"
            style={{ boxShadow: '0 0 20px #fb923c, inset 0 0 20px rgba(251,146,60,0.2)' }} />
          <div className="absolute inset-2 rounded-full border border-cyan-400/50 animate-rotate-slow"
            style={{ animationDirection: 'reverse', animationDuration: '8s' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-orange-400"
              style={{ boxShadow: '0 0 15px #fb923c' }} />
          </div>
        </div>

        {/* Message */}
        <AnimatePresence mode="wait">
          <motion.p
            key={msgIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-shimmer text-lg tracking-[0.3em] uppercase font-light"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            {MESSAGES[msgIndex]}
          </motion.p>
        </AnimatePresence>

        {/* Counter */}
        <div className="flex flex-col items-center gap-2">
          <span
            className="text-6xl font-black tabular-nums"
            style={{
              fontFamily: 'Orbitron, monospace',
              background: 'linear-gradient(90deg, #fb923c, #22d3ee, #a855f7)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 3s ease infinite',
            }}
          >
            {String(count).padStart(3, '0')}
          </span>

          {/* Progress bar */}
          <div className="w-64 h-px bg-white/10 relative overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #fb923c, #a855f7, #22d3ee)',
                width: `${count}%`,
              }}
            />
            <div className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 8px rgba(251,146,60,0.6)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
