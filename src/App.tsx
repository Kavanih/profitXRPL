import { useState, useCallback } from 'react'
import './index.css'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TokenInfo from './components/TokenInfo'
import RoadmapPath from './components/RoadmapPath'
import LoreSystem from './components/LoreSystem'
import Experience from './components/Experience'
import LiveEmbeds from './components/LiveEmbeds'
import FinalCTA from './components/FinalCTA'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <div className="relative bg-black min-h-screen overflow-x-hidden">
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <TokenInfo />
            <RoadmapPath />
            <LoreSystem />
            <Experience />
            <LiveEmbeds />
            <FinalCTA />
          </main>
          <footer className="py-8 text-center border-t border-white/5">
            <p
              className="text-xs text-white/20 tracking-widest uppercase"
              style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.55rem' }}
            >
              © 2026 $PROFIT · The Wizard of the Living Ledger · XRP Ledger
            </p>
          </footer>
        </>
      )}
    </div>
  )
}
