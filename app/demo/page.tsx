'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui'
import { Waveform, StemMeter, StateController, PlayButton, VolumeSlider } from '@/components/audio'
import { DEMO_STATES, STATE_COLORS, getStateDescription } from '@/lib/audio'

// Simulated stem volumes for demo (without actual audio files)
const STEM_CONFIGS: Record<string, Record<string, number>> = {
  explore: { drums: 0.3, bass: 0.5, melody: 0.8, atmosphere: 1.0 },
  combat: { drums: 1.0, bass: 1.0, melody: 0.8, atmosphere: 0.4 },
  stealth: { drums: 0.2, bass: 0.3, melody: 0.2, atmosphere: 0.9 },
  victory: { drums: 1.0, bass: 0.8, melody: 1.0, atmosphere: 1.0 },
}

export default function DemoPage() {
  const [activeState, setActiveState] = useState('explore')
  const [isPlaying, setIsPlaying] = useState(false)
  const [masterVolume, setMasterVolume] = useState(0.8)
  const [showCTA, setShowCTA] = useState(false)
  const [engagementTime, setEngagementTime] = useState(0)
  const [stemVolumes, setStemVolumes] = useState(STEM_CONFIGS.explore)

  // Track engagement time and show CTA after 30 seconds
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setEngagementTime((prev) => {
        if (prev >= 30 && !showCTA) {
          setShowCTA(true)
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPlaying, showCTA])

  // Update stem volumes when state changes
  useEffect(() => {
    const targetVolumes = STEM_CONFIGS[activeState] || STEM_CONFIGS.explore

    // Animate transition
    const startVolumes = { ...stemVolumes }
    const duration = 500
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic

      const newVolumes: Record<string, number> = {}
      Object.keys(targetVolumes).forEach((key) => {
        const start = startVolumes[key] || 0
        const end = targetVolumes[key]
        newVolumes[key] = start + (end - start) * eased
      })

      setStemVolumes(newVolumes)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [activeState])

  const handleStateChange = useCallback((stateId: string) => {
    setActiveState(stateId)
  }, [])

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev)
  }, [])

  const stateColor = STATE_COLORS[activeState] || '#FF4500'
  const stateDescription = getStateDescription(activeState)

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-smoke">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-black text-lg uppercase tracking-tighter">
            <span className="fire-text">BURN</span> THE SQUARE
          </Link>
          <Link href="/signup">
            <Button size="sm">BUILD THIS</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-20">
        {/* State Info */}
        <div className="text-center py-8">
          <motion.div
            key={activeState}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <h1
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter"
              style={{ color: stateColor }}
            >
              {activeState.toUpperCase()}
            </h1>
            <p className="text-ash">{stateDescription}</p>
          </motion.div>
        </div>

        {/* Waveform Visualization */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div
            className="w-full max-w-5xl h-48 md:h-64 bg-charcoal border border-smoke relative overflow-hidden"
            style={{
              boxShadow: isPlaying ? `0 0 40px ${stateColor}20` : 'none',
              borderColor: isPlaying ? stateColor : undefined,
            }}
          >
            <Waveform activeState={activeState} isPlaying={isPlaying} barCount={80} />

            {/* Not playing overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <p className="text-ash">Click play to start</p>
              </div>
            )}
          </div>
        </div>

        {/* Stem Meters */}
        <div className="max-w-3xl mx-auto w-full px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StemMeter label="Drums" volume={stemVolumes.drums} color={stateColor} />
            <StemMeter label="Bass" volume={stemVolumes.bass} color={stateColor} />
            <StemMeter label="Melody" volume={stemVolumes.melody} color={stateColor} />
            <StemMeter label="Atmosphere" volume={stemVolumes.atmosphere} color={stateColor} />
          </div>
        </div>

        {/* Controls */}
        <div className="bg-charcoal border-t border-smoke py-8 px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Play Button + Volume */}
            <div className="flex items-center justify-center gap-8">
              <PlayButton isPlaying={isPlaying} onToggle={togglePlay} />
              <div className="w-48">
                <VolumeSlider
                  value={masterVolume}
                  onChange={setMasterVolume}
                  label="Volume"
                />
              </div>
            </div>

            {/* State Controls */}
            <StateController
              states={DEMO_STATES.map((s) => ({ id: s.id, name: s.name }))}
              activeState={activeState}
              onStateChange={handleStateChange}
            />

            {/* Instructions */}
            <p className="text-center text-ash text-sm">
              Toggle between states to hear how the music adapts.
              <br className="hidden md:block" />
              {' '}Each state changes the mix of drums, bass, melody, and atmosphere.
            </p>
          </div>
        </div>
      </main>

      {/* Engagement CTA Overlay */}
      <AnimatePresence>
        {showCTA && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-lg mx-4 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white mb-4">
                Like what you hear?
              </h2>
              <p className="text-ash mb-8">
                Build adaptive audio like this for your game.
                <br />
                One SDK. Zero friction.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg">START BUILDING FREE</Button>
                </Link>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => setShowCTA(false)}
                >
                  Keep Exploring
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-black border-t border-smoke py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ash">
          <div>
            Note: This demo uses visual simulation. Real SDK includes full Tone.js audio engine.
          </div>
          <Link href="/" className="text-fire hover:underline">
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  )
}
