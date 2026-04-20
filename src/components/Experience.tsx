import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['30px', '-30px'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax neon river background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, zIndex: 0 }}
      >
        <div
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage: 'url(/image02.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.35,
          }}
        />
      </motion.div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.4) 70%, #000 100%)',
        }}
      />

      {/* Animated color overlay */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          zIndex: 2,
          background: 'linear-gradient(135deg, rgba(251,146,60,0.1), rgba(168,85,247,0.1), rgba(34,211,238,0.08))',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity, position: 'relative', zIndex: 3, maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto', width: '100%', textAlign: 'center', padding: '0 1rem' }}
      >
        {/* Small label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-10"
        >
          <span
            className="text-xs tracking-[0.5em] uppercase text-orange-400/60"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            ◈ The Question ◈
          </span>
        </motion.div>

        {/* Big statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <p
            className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span className="text-white">Do You have what it takes</span>
          </p>
          <p
            className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{
              fontFamily: 'Cinzel, serif',
              background: 'linear-gradient(90deg, #fb923c, #a855f7, #22d3ee)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 4s ease infinite',
            }}
          >
            to carry the token of power
          </p>
          <p
            className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight text-white"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            to the waters of
          </p>
          <p
            className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight"
            style={{
              fontFamily: 'Cinzel, serif',
              background: 'linear-gradient(90deg, #ec4899, #a855f7, #fbbf24)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 3s ease infinite',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 30px rgba(168,85,247,0.5))',
            }}
          >
            mount moon...
          </p>
        </motion.div>

        {/* Wizard image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <div
            className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden animate-float"
            style={{
              border: '1px solid rgba(251,146,60,0.3)',
              boxShadow: '0 0 60px rgba(251,146,60,0.2), 0 0 120px rgba(168,85,247,0.1)',
            }}
          >
            <img
              src="/photo_2026-04-20_08-18-18.jpg"
              alt="The Wizard"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8) 100%)',
              }}
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span
                className="text-xs tracking-widest uppercase text-orange-300"
                style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.6rem' }}
              >
                The Wizard of the Living Ledger
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
