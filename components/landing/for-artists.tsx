'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui'
import Link from 'next/link'

export function ForArtists() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const valueProps = [
    {
      title: 'Upload once. Earn everywhere.',
      description: 'Your music plays in thousands of games. Every play counts.',
    },
    {
      title: 'Real-time royalties.',
      description: 'See your earnings as they happen. No more quarterly statements.',
    },
    {
      title: 'Your sound in a million controllers.',
      description: 'Reach players you never could through traditional streaming.',
    },
    {
      title: 'AI-assisted stem separation.',
      description: 'Upload your track. We handle the technical magic.',
    },
  ]

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-black border border-smoke overflow-hidden">
              {/* Dashboard Header */}
              <div className="px-4 py-3 border-b border-smoke flex items-center justify-between">
                <span className="text-sm text-ash">Artist Dashboard</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pulse rounded-full animate-pulse" />
                  <span className="text-xs text-pulse">Live</span>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-6">
                {/* Earnings Card */}
                <div className="bg-charcoal p-4 border border-smoke">
                  <div className="text-sm text-ash uppercase tracking-wide mb-2">This Month</div>
                  <div className="text-4xl font-black text-fire">$2,847</div>
                  <div className="text-sm text-pulse mt-1">↑ 23% from last month</div>
                </div>

                {/* Recent Activity */}
                <div>
                  <div className="text-sm text-ash uppercase tracking-wide mb-3">Recent Plays</div>
                  <div className="space-y-2">
                    {[
                      { game: 'Neon Drift', plays: '12.4K', time: '2m ago' },
                      { game: 'Shadow Realm', plays: '8.2K', time: '5m ago' },
                      { game: 'Cosmic Run', plays: '6.1K', time: '12m ago' },
                    ].map((item) => (
                      <div key={item.game} className="flex items-center justify-between text-sm py-2 border-b border-smoke/50">
                        <span className="text-white">{item.game}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-fire">{item.plays}</span>
                          <span className="text-ash">{item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Track Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">47</div>
                    <div className="text-xs text-ash uppercase">Games</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">2.1M</div>
                    <div className="text-xs text-ash uppercase">Total Plays</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">8</div>
                    <div className="text-xs text-ash uppercase">Tracks</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow */}
            <div className="h-1 bg-gradient-to-r from-transparent via-fire to-transparent mt-4" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-block bg-ember text-black px-3 py-1 text-sm font-bold uppercase tracking-wide mb-6">
              For Artists
            </div>

            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">
              Your music.
              <br />
              <span className="fire-text">In every game.</span>
            </h2>

            <div className="space-y-6 mb-8">
              {valueProps.map((prop, index) => (
                <motion.div
                  key={prop.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="border-l-2 border-fire pl-4"
                >
                  <h4 className="font-bold text-white mb-1">{prop.title}</h4>
                  <p className="text-sm text-ash">{prop.description}</p>
                </motion.div>
              ))}
            </div>

            <Link href="/signup?role=artist">
              <Button size="lg" variant="secondary">
                JOIN AS ARTIST
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
