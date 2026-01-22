'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface WaveformProps {
  activeState: string
  isPlaying: boolean
  barCount?: number
}

const stateConfigs: Record<string, { intensity: number; color: string; speed: number }> = {
  explore: { intensity: 0.6, color: '#00FF88', speed: 0.8 },
  combat: { intensity: 1.0, color: '#FF4500', speed: 1.5 },
  stealth: { intensity: 0.3, color: '#4A4A4A', speed: 0.4 },
  victory: { intensity: 0.9, color: '#FFD700', speed: 1.2 },
}

export function Waveform({ activeState, isPlaying, barCount = 64 }: WaveformProps) {
  const [bars, setBars] = useState<number[]>([])
  const animationRef = useRef<number | undefined>(undefined)
  const config = stateConfigs[activeState] || stateConfigs.explore

  useEffect(() => {
    // Initialize bars with random heights
    setBars(Array.from({ length: barCount }, () => Math.random() * 0.5 + 0.2))
  }, [barCount])

  useEffect(() => {
    if (!isPlaying) return

    let time = 0
    const animate = () => {
      time += 0.016 * config.speed

      setBars(prev => prev.map((_, i) => {
        // Create wave pattern based on position and time
        const wave = Math.sin(i * 0.2 + time * 3) * 0.3
        const noise = Math.random() * 0.2
        const base = 0.3 + config.intensity * 0.4

        return Math.max(0.1, Math.min(1, base + wave + noise))
      }))

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, config])

  return (
    <div className="w-full h-full flex items-center justify-center gap-[2px] px-4">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="flex-1 max-w-2 rounded-sm"
          animate={{
            height: `${height * 100}%`,
            backgroundColor: config.color,
            opacity: isPlaying ? (0.6 + height * 0.4) : 0.3,
          }}
          transition={{
            duration: 0.1,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

interface StemMeterProps {
  label: string
  volume: number
  color?: string
}

export function StemMeter({ label, volume, color = '#FF4500' }: StemMeterProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-ash uppercase tracking-wide">{label}</span>
        <span className="text-white font-mono">{Math.round(volume * 100)}%</span>
      </div>
      <div className="h-2 bg-smoke overflow-hidden">
        <motion.div
          className="h-full"
          style={{ backgroundColor: color }}
          animate={{ width: `${volume * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
