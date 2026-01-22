'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui'
import Link from 'next/link'

const states = [
  { id: 'explore', label: 'EXPLORE', color: 'bg-pulse' },
  { id: 'combat', label: 'COMBAT', color: 'bg-fire' },
  { id: 'stealth', label: 'STEALTH', color: 'bg-ash' },
  { id: 'victory', label: 'VICTORY', color: 'bg-warning' },
]

export function DemoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeState, setActiveState] = useState('explore')

  return (
    <section ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Feel the difference.
          </h2>
          <p className="text-ash mt-4 text-lg">
            Toggle states. Hear music adapt in real-time.
          </p>
        </motion.div>

        {/* Demo Player */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-charcoal border border-smoke p-8"
        >
          {/* Waveform Placeholder */}
          <div className="h-32 md:h-48 flex items-center justify-center gap-1 mb-8 bg-black/50 p-4">
            {[...Array(60)].map((_, i) => {
              const baseHeight = 20 + (Math.sin(i * 0.3) * 30)
              const stateModifier = activeState === 'combat' ? 1.5 :
                                   activeState === 'stealth' ? 0.5 :
                                   activeState === 'victory' ? 1.3 : 1

              return (
                <motion.div
                  key={i}
                  className={`w-1 md:w-2 ${
                    activeState === 'combat' ? 'bg-gradient-to-t from-ember to-fire' :
                    activeState === 'stealth' ? 'bg-gradient-to-t from-smoke to-ash' :
                    activeState === 'victory' ? 'bg-gradient-to-t from-fire to-warning' :
                    'bg-gradient-to-t from-pulse/50 to-pulse'
                  }`}
                  animate={{
                    height: `${baseHeight * stateModifier}%`,
                    opacity: activeState === 'stealth' ? 0.5 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />
              )
            })}
          </div>

          {/* Stem Layers Visualization */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {['DRUMS', 'BASS', 'MELODY', 'ATMOSPHERE'].map((stem, index) => {
              const stemConfig: Record<string, number[]> = {
                explore: [0.3, 0.5, 0.8, 1],
                combat: [1, 1, 0.8, 0.4],
                stealth: [0.2, 0.3, 0.2, 0.8],
                victory: [1, 0.8, 1, 1],
              }
              const volume = stemConfig[activeState][index]

              return (
                <div key={stem} className="text-center">
                  <div className="h-2 bg-smoke mb-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-fire"
                      animate={{ width: `${volume * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="text-xs text-ash uppercase tracking-wide">{stem}</span>
                </div>
              )
            })}
          </div>

          {/* State Toggle Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {states.map((state) => (
              <button
                key={state.id}
                onClick={() => setActiveState(state.id)}
                className={`
                  px-6 py-3 font-bold uppercase tracking-wide text-sm transition-all
                  ${activeState === state.id
                    ? `${state.color} text-black shadow-lg`
                    : 'bg-smoke text-white hover:bg-ash'
                  }
                `}
              >
                {state.label}
              </button>
            ))}
          </div>

          {/* Note */}
          <p className="text-center text-ash text-sm mt-6">
            This is a visual preview. <Link href="/demo" className="text-fire hover:underline">Try the full demo</Link> with real audio.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/demo">
            <Button size="lg">
              EXPERIENCE FULL DEMO
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
