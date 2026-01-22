'use client'

import { GameState } from './engine'

export interface StateTransition {
  from: string
  to: string
  duration?: number // override default crossfade
}

export interface StateMachineConfig {
  states: GameState[]
  initialState?: string
  transitions?: StateTransition[]
  defaultCrossfade?: number
}

// Demo states for the interactive demo
export const DEMO_STATES: GameState[] = [
  {
    id: 'explore',
    name: 'EXPLORE',
    stemVolumes: {
      drums: 0.3,
      bass: 0.5,
      melody: 0.8,
      atmosphere: 1.0,
    },
    crossfadeMs: 2000,
  },
  {
    id: 'combat',
    name: 'COMBAT',
    stemVolumes: {
      drums: 1.0,
      bass: 1.0,
      melody: 0.8,
      atmosphere: 0.4,
    },
    crossfadeMs: 500,
  },
  {
    id: 'stealth',
    name: 'STEALTH',
    stemVolumes: {
      drums: 0.2,
      bass: 0.3,
      melody: 0.2,
      atmosphere: 0.9,
    },
    crossfadeMs: 3000,
  },
  {
    id: 'victory',
    name: 'VICTORY',
    stemVolumes: {
      drums: 1.0,
      bass: 0.8,
      melody: 1.0,
      atmosphere: 1.0,
    },
    crossfadeMs: 1000,
  },
]

// State color mappings for UI
export const STATE_COLORS: Record<string, string> = {
  explore: '#00FF88', // pulse green
  combat: '#FF4500', // fire orange
  stealth: '#4A4A4A', // ash gray
  victory: '#FFD700', // warning gold
}

// State descriptions for UI
export const STATE_DESCRIPTIONS: Record<string, string> = {
  explore: 'Ambient, melodic, open-world discovery',
  combat: 'Intense, rhythmic, high-energy action',
  stealth: 'Tense, minimal, careful movement',
  victory: 'Triumphant, full arrangement, celebration',
}

export function getStateColor(stateId: string): string {
  return STATE_COLORS[stateId] || '#FAFAFA'
}

export function getStateDescription(stateId: string): string {
  return STATE_DESCRIPTIONS[stateId] || ''
}

// Calculate interpolated state between two states (for smooth transitions)
export function interpolateStates(
  fromState: GameState,
  toState: GameState,
  progress: number // 0-1
): Record<string, number> {
  const result: Record<string, number> = {}

  // Get all stem IDs from both states
  const allStemIds = new Set([
    ...Object.keys(fromState.stemVolumes),
    ...Object.keys(toState.stemVolumes),
  ])

  allStemIds.forEach((stemId) => {
    const fromVolume = fromState.stemVolumes[stemId] ?? 0
    const toVolume = toState.stemVolumes[stemId] ?? 0
    result[stemId] = fromVolume + (toVolume - fromVolume) * progress
  })

  return result
}

// State machine class for more complex state management
export class StateMachine {
  private states: Map<string, GameState> = new Map()
  private transitions: Map<string, StateTransition> = new Map()
  private currentState: string | null = null
  private defaultCrossfade: number

  constructor(config: StateMachineConfig) {
    this.defaultCrossfade = config.defaultCrossfade ?? 2000

    // Register states
    config.states.forEach((state) => {
      this.states.set(state.id, state)
    })

    // Register transitions
    config.transitions?.forEach((transition) => {
      const key = `${transition.from}->${transition.to}`
      this.transitions.set(key, transition)
    })

    // Set initial state
    if (config.initialState) {
      this.currentState = config.initialState
    }
  }

  getState(stateId: string): GameState | undefined {
    return this.states.get(stateId)
  }

  getCurrentState(): GameState | undefined {
    if (!this.currentState) return undefined
    return this.states.get(this.currentState)
  }

  canTransition(toStateId: string): boolean {
    return this.states.has(toStateId)
  }

  getTransitionDuration(fromStateId: string, toStateId: string): number {
    const key = `${fromStateId}->${toStateId}`
    const transition = this.transitions.get(key)
    if (transition?.duration) return transition.duration

    // Use target state's crossfade or default
    const targetState = this.states.get(toStateId)
    return targetState?.crossfadeMs ?? this.defaultCrossfade
  }

  transition(toStateId: string): GameState | undefined {
    if (!this.canTransition(toStateId)) {
      console.warn(`Cannot transition to state "${toStateId}"`)
      return undefined
    }

    this.currentState = toStateId
    return this.states.get(toStateId)
  }

  getAllStates(): GameState[] {
    return Array.from(this.states.values())
  }
}
