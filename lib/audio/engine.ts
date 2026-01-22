'use client'

import * as Tone from 'tone'

export type StemType = 'drums' | 'bass' | 'melody' | 'harmony' | 'vocals' | 'atmosphere' | 'fx'

export interface Stem {
  id: string
  type: StemType
  url: string
  player: Tone.Player | null
  volume: Tone.Volume | null
  loaded: boolean
}

export interface GameState {
  id: string
  name: string
  stemVolumes: Record<string, number> // stemId -> volume (0-1)
  crossfadeMs?: number
}

export interface EngineConfig {
  crossfadeTime?: number // seconds
  masterVolume?: number // 0-1
}

class BurnEngine {
  private stems: Map<string, Stem> = new Map()
  private states: Map<string, GameState> = new Map()
  private currentState: string | null = null
  private isPlaying = false
  private crossfadeTime: number
  private masterVolume: Tone.Volume | null = null
  private initialized = false

  constructor(config: EngineConfig = {}) {
    this.crossfadeTime = config.crossfadeTime ?? 2
  }

  async initialize(): Promise<void> {
    if (this.initialized) return

    // Create master volume
    this.masterVolume = new Tone.Volume(0).toDestination()
    this.initialized = true
  }

  async loadStem(id: string, type: StemType, url: string): Promise<void> {
    if (!this.initialized) {
      await this.initialize()
    }

    // Create player
    const player = new Tone.Player({
      url,
      loop: true,
      fadeIn: 0.1,
      fadeOut: 0.1,
    })

    // Create volume node
    const volume = new Tone.Volume(-Infinity)

    // Connect: player -> volume -> master
    player.connect(volume)
    if (this.masterVolume) {
      volume.connect(this.masterVolume)
    }

    // Store stem
    const stem: Stem = {
      id,
      type,
      url,
      player,
      volume,
      loaded: false,
    }

    this.stems.set(id, stem)

    // Wait for audio to load
    await Tone.loaded()
    stem.loaded = true
  }

  async loadStems(stems: Array<{ id: string; type: StemType; url: string }>): Promise<void> {
    const loadPromises = stems.map((s) => this.loadStem(s.id, s.type, s.url))
    await Promise.all(loadPromises)
  }

  registerState(state: GameState): void {
    this.states.set(state.id, state)
  }

  registerStates(states: GameState[]): void {
    states.forEach((state) => this.registerState(state))
  }

  setState(stateId: string): void {
    const state = this.states.get(stateId)
    if (!state) {
      console.warn(`State "${stateId}" not found`)
      return
    }

    const now = Tone.now()
    const crossfadeTime = (state.crossfadeMs ?? this.crossfadeTime * 1000) / 1000

    // Update each stem's volume based on state configuration
    this.stems.forEach((stem, id) => {
      if (!stem.volume) return

      const targetVolume = state.stemVolumes[id] ?? 0
      const dbValue = targetVolume > 0 ? Tone.gainToDb(targetVolume) : -Infinity

      // Ramp to new volume
      stem.volume.volume.rampTo(dbValue, crossfadeTime, now)
    })

    this.currentState = stateId
  }

  async play(): Promise<void> {
    if (this.isPlaying) return

    // Start audio context (required for browser autoplay policies)
    await Tone.start()

    // Start all players
    this.stems.forEach((stem) => {
      if (stem.player && stem.loaded) {
        stem.player.start()
      }
    })

    this.isPlaying = true
  }

  stop(): void {
    if (!this.isPlaying) return

    this.stems.forEach((stem) => {
      if (stem.player) {
        stem.player.stop()
      }
    })

    this.isPlaying = false
  }

  pause(): void {
    if (!this.isPlaying) return

    Tone.Transport.pause()
    this.isPlaying = false
  }

  resume(): void {
    if (this.isPlaying) return

    Tone.Transport.start()
    this.isPlaying = true
  }

  setMasterVolume(volume: number): void {
    if (this.masterVolume) {
      const dbValue = volume > 0 ? Tone.gainToDb(volume) : -Infinity
      this.masterVolume.volume.value = dbValue
    }
  }

  setStemVolume(stemId: string, volume: number): void {
    const stem = this.stems.get(stemId)
    if (stem?.volume) {
      const dbValue = volume > 0 ? Tone.gainToDb(volume) : -Infinity
      stem.volume.volume.rampTo(dbValue, 0.1)
    }
  }

  getCurrentState(): string | null {
    return this.currentState
  }

  getStems(): Stem[] {
    return Array.from(this.stems.values())
  }

  getStates(): GameState[] {
    return Array.from(this.states.values())
  }

  isInitialized(): boolean {
    return this.initialized
  }

  isCurrentlyPlaying(): boolean {
    return this.isPlaying
  }

  dispose(): void {
    this.stop()

    this.stems.forEach((stem) => {
      stem.player?.dispose()
      stem.volume?.dispose()
    })

    this.masterVolume?.dispose()

    this.stems.clear()
    this.states.clear()
    this.initialized = false
  }
}

// Singleton instance for easy access
let engineInstance: BurnEngine | null = null

export function getEngine(config?: EngineConfig): BurnEngine {
  if (!engineInstance) {
    engineInstance = new BurnEngine(config)
  }
  return engineInstance
}

export function createEngine(config?: EngineConfig): BurnEngine {
  return new BurnEngine(config)
}

export { BurnEngine }
