'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { value: '90%', label: 'of gamers mute game audio', description: 'They use Spotify instead.' },
    { value: '0.001%', label: 'of gaming revenue reaches artists', description: '$280B industry. Nothing to creators.' },
    { value: '8', label: 'bars on repeat', description: 'The prison of static loops.' },
  ]

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white leading-tight">
            Gaming built a{' '}
            <span className="fire-text">$280B kingdom</span>
            <br />
            and forgot to learn the songs.
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-black border border-smoke p-8 text-center group hover:border-fire transition-colors"
            >
              <div className="text-5xl md:text-6xl font-black text-fire mb-3">
                {stat.value}
              </div>
              <div className="text-lg font-bold text-white uppercase tracking-tight mb-2">
                {stat.label}
              </div>
              <div className="text-ash text-sm">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          {/* The Square (boring static audio) */}
          <div className="bg-black border border-smoke p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-ash" />
              <span className="text-ash uppercase tracking-wide text-sm font-bold">The Square</span>
            </div>
            <div className="h-20 flex items-center justify-center gap-1">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 bg-ash/50"
                  style={{ height: `${20 + (i % 4) * 10}%` }}
                />
              ))}
            </div>
            <p className="text-ash text-sm mt-4 text-center">
              Static. Looping. Dead.
            </p>
          </div>

          {/* Burned (adaptive audio) */}
          <div className="bg-black border border-fire p-8 shadow-[0_0_20px_rgba(255,69,0,0.2)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-fire animate-flicker" />
              <span className="text-fire uppercase tracking-wide text-sm font-bold">Burned</span>
            </div>
            <div className="h-20 flex items-center justify-center gap-1">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 bg-gradient-to-t from-ember to-fire"
                  animate={{
                    height: ['30%', `${30 + Math.random() * 50}%`, '30%'],
                  }}
                  transition={{
                    duration: 0.5 + Math.random() * 0.5,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>
            <p className="text-fire text-sm mt-4 text-center">
              Alive. Adaptive. Breathing.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
