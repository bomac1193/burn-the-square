'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const layers = [
  {
    id: 'adaptation',
    title: 'ADAPTATION ENGINE',
    description: 'Restructures music note-by-note. Responds to gameplay state in real-time.',
    details: [
      'State machine integration',
      'Smooth crossfades',
      'Stem-level control',
      'Zero latency transitions',
    ],
  },
  {
    id: 'licensing',
    title: 'LICENSING LAYER',
    description: 'Metadata infrastructure powered by CTAD protocol. Attribution. Royalties. Rights management.',
    details: [
      'Automatic royalty splits',
      'Real-time attribution',
      'Usage analytics',
      'Transparent payouts',
    ],
  },
  {
    id: 'generation',
    title: 'GENERATION LAYER',
    description: 'AI procedural music (DROPR capabilities). Fills gaps. Creates variations. Never ends.',
    details: [
      'Procedural compositions',
      'Infinite variations',
      'Style matching',
      'Seamless integration',
    ],
  },
]

export function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeLayer, setActiveLayer] = useState('adaptation')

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
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Three layers.
            <br />
            <span className="fire-text">Infinite possibilities.</span>
          </h2>
        </motion.div>

        {/* Interactive Stack Diagram */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Stack Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`
                  cursor-pointer p-6 border transition-all duration-300
                  ${activeLayer === layer.id
                    ? 'bg-black border-fire shadow-[0_0_20px_rgba(255,69,0,0.3)]'
                    : 'bg-black/50 border-smoke hover:border-ash'
                  }
                `}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-10 h-10 flex items-center justify-center font-mono text-lg font-bold
                    ${activeLayer === layer.id ? 'bg-fire text-black' : 'bg-smoke text-white'}
                  `}>
                    {3 - index}
                  </div>
                  <div>
                    <h3 className={`
                      font-bold uppercase tracking-tight
                      ${activeLayer === layer.id ? 'text-fire' : 'text-white'}
                    `}>
                      {layer.title}
                    </h3>
                    <p className="text-sm text-ash mt-1 hidden sm:block">
                      {layer.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Layer Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-black border border-smoke p-8"
          >
            {layers.map((layer) => (
              <div
                key={layer.id}
                className={activeLayer === layer.id ? 'block' : 'hidden'}
              >
                <h3 className="text-2xl font-black uppercase tracking-tighter text-fire mb-4">
                  {layer.title}
                </h3>
                <p className="text-ash mb-6">
                  {layer.description}
                </p>
                <ul className="space-y-3">
                  {layer.details.map((detail, index) => (
                    <motion.li
                      key={detail}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-fire" />
                      <span className="text-white">{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
