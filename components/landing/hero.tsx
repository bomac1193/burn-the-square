'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-burn opacity-30" />

      {/* Burning particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-fire rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: typeof window !== 'undefined' ? window.innerHeight + 10 : 800,
              opacity: 0,
            }}
            animate={{
              y: -10,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Logo / Brand Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <BurningSquareLogo />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none"
        >
          <span className="fire-text">BURN</span>
          <br />
          <span className="text-white">THE SQUARE</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-xl md:text-2xl text-ash max-w-2xl mx-auto"
        >
          Music that plays back.
          <br />
          <span className="text-white">Adaptive audio for games.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/demo">
            <Button size="lg" className="min-w-[200px]">
              SEE IT LIVE
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="secondary" size="lg" className="min-w-[200px]">
              START BUILDING
            </Button>
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16 text-sm"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-fire">$280B</div>
            <div className="text-ash uppercase tracking-wide">Gaming Market</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-fire">90%</div>
            <div className="text-ash uppercase tracking-wide">Mute Game Audio</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pulse">42%</div>
            <div className="text-ash uppercase tracking-wide">More Engagement</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-ash rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-fire rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function BurningSquareLogo() {
  return (
    <motion.svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      className="mx-auto"
    >
      {/* Main square */}
      <motion.rect
        x="10"
        y="10"
        width="60"
        height="60"
        stroke="#FAFAFA"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Fire in corner */}
      <motion.path
        d="M55 25C55 25 60 15 65 20C70 25 75 35 70 45C65 55 55 55 55 55C55 55 62 50 62 40C62 30 55 25 55 25Z"
        fill="#FF4500"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: [0.8, 1, 0.8],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      <motion.path
        d="M50 30C50 30 55 22 58 25C62 28 65 35 62 42C58 50 50 50 50 50C50 50 55 46 55 38C55 30 50 30 50 30Z"
        fill="#DC143C"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: [0.7, 0.9, 0.7],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.2
        }}
      />
    </motion.svg>
  )
}
