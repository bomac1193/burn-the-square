'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui'
import Link from 'next/link'

export function Manifesto() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const lines = [
    'Before there were words,',
    'there was rhythm.',
    '',
    'Games built a $280 billion kingdom',
    'and forgot to learn the songs.',
    '',
    "We're here to burn the square.",
    '',
    'Sound unboxed.',
    'Music that plays back.',
    '',
    'Join the fire.',
  ]

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center py-24 md:py-32 px-6 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-charcoal to-black" />

      {/* Subtle fire glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fire/10 rounded-full blur-[100px]"
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="space-y-2"
        >
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className={`
                ${line === '' ? 'h-8' : ''}
                ${line.includes('burn the square') || line.includes('Join the fire')
                  ? 'text-2xl md:text-4xl font-black uppercase tracking-tighter fire-text'
                  : line.includes('Sound unboxed') || line.includes('plays back')
                  ? 'text-xl md:text-3xl font-bold text-white'
                  : 'text-xl md:text-2xl text-ash'
                }
              `}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: lines.length * 0.15 + 0.5 }}
          className="mt-16"
        >
          <Link href="/signup">
            <Button size="lg" className="fire-glow animate-pulse">
              ENTER THE FOLD
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
