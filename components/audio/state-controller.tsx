'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { STATE_COLORS, STATE_DESCRIPTIONS } from '@/lib/audio'

interface StateControllerProps {
  states: Array<{ id: string; name: string }>
  activeState: string
  onStateChange: (stateId: string) => void
  disabled?: boolean
}

export function StateController({
  states,
  activeState,
  onStateChange,
  disabled = false,
}: StateControllerProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {states.map((state) => {
        const isActive = activeState === state.id
        const color = STATE_COLORS[state.id] || '#FAFAFA'
        const description = STATE_DESCRIPTIONS[state.id] || ''

        return (
          <motion.button
            key={state.id}
            onClick={() => !disabled && onStateChange(state.id)}
            disabled={disabled}
            className={cn(
              'relative px-8 py-4 font-bold uppercase tracking-wide text-sm transition-all',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              isActive
                ? 'text-black'
                : 'bg-smoke text-white hover:bg-ash'
            )}
            style={{
              backgroundColor: isActive ? color : undefined,
            }}
            whileHover={!disabled ? { scale: 1.02 } : undefined}
            whileTap={!disabled ? { scale: 0.98 } : undefined}
          >
            {/* Active glow effect */}
            {isActive && (
              <motion.div
                className="absolute inset-0 -z-10"
                style={{
                  backgroundColor: color,
                  filter: 'blur(20px)',
                  opacity: 0.5,
                }}
                animate={{
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}

            <span>{state.name}</span>

            {/* Description tooltip on hover */}
            {description && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-ash whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {description}
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}

interface PlayButtonProps {
  isPlaying: boolean
  onToggle: () => void
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function PlayButton({ isPlaying, onToggle, disabled = false, size = 'lg' }: PlayButtonProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  }

  return (
    <motion.button
      onClick={onToggle}
      disabled={disabled}
      className={cn(
        'rounded-full bg-fire text-black flex items-center justify-center',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'hover:shadow-[0_0_30px_rgba(255,69,0,0.5)] transition-shadow',
        sizes[size]
      )}
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
    >
      {isPlaying ? (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      ) : (
        <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </motion.button>
  )
}

interface VolumeSliderProps {
  value: number
  onChange: (value: number) => void
  label?: string
}

export function VolumeSlider({ value, onChange, label }: VolumeSliderProps) {
  return (
    <div className="flex items-center gap-4">
      {label && (
        <span className="text-xs text-ash uppercase tracking-wide w-16">{label}</span>
      )}
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 h-2 bg-smoke appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:bg-fire
          [&::-webkit-slider-thumb]:rounded-none
          [&::-webkit-slider-thumb]:cursor-pointer"
      />
      <span className="text-xs text-white font-mono w-10 text-right">
        {Math.round(value * 100)}%
      </span>
    </div>
  )
}
