'use client'

import { useState, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Modal } from '@/components/ui'
import type { GameState, Stem } from '@/lib/db/types'

interface StateMatrixProps {
  states: GameState[]
  stems: Stem[]
  rules: Record<string, Record<string, number>> // stateId -> stemId -> volume
  onRuleChange: (stateId: string, stemId: string, volume: number) => void
  onAddState: (name: string, intensity: number) => void
  onDeleteState: (stateId: string) => void
  onUpdateState: (stateId: string, updates: { name?: string; intensity?: number }) => void
}

export function StateMatrix({
  states,
  stems,
  rules,
  onRuleChange,
  onAddState,
  onDeleteState,
  onUpdateState,
}: StateMatrixProps) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [newStateName, setNewStateName] = useState('')
  const [newStateIntensity, setNewStateIntensity] = useState(0.5)
  const [editingState, setEditingState] = useState<GameState | null>(null)

  const handleAddState = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newStateName.trim()) return
    onAddState(newStateName.trim(), newStateIntensity)
    setNewStateName('')
    setNewStateIntensity(0.5)
    setShowAddModal(false)
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingState) return
    onUpdateState(editingState.id, {
      name: editingState.name,
      intensity: editingState.intensity,
    })
    setEditingState(null)
  }

  if (states.length === 0) {
    return (
      <div className="bg-charcoal border border-smoke p-8 text-center">
        <h3 className="text-lg font-bold text-white mb-2">No states configured</h3>
        <p className="text-ash mb-4">Add gameplay states to configure adaptive rules.</p>
        <Button onClick={() => setShowAddModal(true)}>+ ADD STATE</Button>

        <AddStateModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          name={newStateName}
          intensity={newStateIntensity}
          onNameChange={setNewStateName}
          onIntensityChange={setNewStateIntensity}
          onSubmit={handleAddState}
        />
      </div>
    )
  }

  if (stems.length === 0) {
    return (
      <div className="bg-charcoal border border-smoke p-8 text-center">
        <h3 className="text-lg font-bold text-white mb-2">No stems available</h3>
        <p className="text-ash">Add tracks with stems to configure adaptation rules.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold uppercase tracking-tighter text-white">
          State Matrix
        </h2>
        <Button size="sm" onClick={() => setShowAddModal(true)}>
          + ADD STATE
        </Button>
      </div>

      {/* Matrix Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          {/* Header */}
          <thead>
            <tr>
              <th className="p-4 text-left text-xs text-ash uppercase tracking-wide border-b border-smoke">
                Stem
              </th>
              {states.map((state) => (
                <th
                  key={state.id}
                  className="p-4 text-center text-xs uppercase tracking-wide border-b border-smoke min-w-[120px]"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-white font-bold">{state.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingState(state)}
                        className="text-ash hover:text-fire transition-colors"
                        title="Edit state"
                      >
                        <EditIcon />
                      </button>
                      <button
                        onClick={() => onDeleteState(state.id)}
                        className="text-ash hover:text-error transition-colors"
                        title="Delete state"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {stems.map((stem) => (
              <tr key={stem.id} className="border-b border-smoke/50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-smoke flex items-center justify-center">
                      <StemIcon type={stem.stem_type} />
                    </div>
                    <span className="text-white uppercase text-sm font-medium">
                      {stem.stem_type}
                    </span>
                  </div>
                </td>

                {states.map((state) => {
                  const volume = rules[state.id]?.[stem.id] ?? 0.5
                  return (
                    <td key={state.id} className="p-4">
                      <VolumeCell
                        value={volume}
                        onChange={(v) => onRuleChange(state.id, stem.id, v)}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add State Modal */}
      <AddStateModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        name={newStateName}
        intensity={newStateIntensity}
        onNameChange={setNewStateName}
        onIntensityChange={setNewStateIntensity}
        onSubmit={handleAddState}
      />

      {/* Edit State Modal */}
      <Modal
        isOpen={!!editingState}
        onClose={() => setEditingState(null)}
        title="Edit State"
      >
        <form onSubmit={handleSaveEdit} className="space-y-6">
          <Input
            label="State Name"
            value={editingState?.name || ''}
            onChange={(e) => setEditingState(s => s ? { ...s, name: e.target.value } : null)}
          />

          <div>
            <label className="block text-sm font-medium text-white mb-2 uppercase tracking-wide">
              Intensity
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={editingState?.intensity || 0.5}
              onChange={(e) => setEditingState(s => s ? { ...s, intensity: parseFloat(e.target.value) } : null)}
              className="w-full"
            />
            <div className="text-right text-sm text-ash mt-1">
              {Math.round((editingState?.intensity || 0.5) * 100)}%
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="ghost" onClick={() => setEditingState(null)}>
              CANCEL
            </Button>
            <Button type="submit">SAVE CHANGES</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

function AddStateModal({
  isOpen,
  onClose,
  name,
  intensity,
  onNameChange,
  onIntensityChange,
  onSubmit,
}: {
  isOpen: boolean
  onClose: () => void
  name: string
  intensity: number
  onNameChange: (name: string) => void
  onIntensityChange: (intensity: number) => void
  onSubmit: (e: React.FormEvent) => void
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New State">
      <form onSubmit={onSubmit} className="space-y-6">
        <Input
          label="State Name"
          placeholder="e.g., combat, exploration, stealth"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          autoFocus
        />

        <div>
          <label className="block text-sm font-medium text-white mb-2 uppercase tracking-wide">
            Base Intensity
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={intensity}
            onChange={(e) => onIntensityChange(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="text-right text-sm text-ash mt-1">{Math.round(intensity * 100)}%</div>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            CANCEL
          </Button>
          <Button type="submit" disabled={!name.trim()}>
            ADD STATE
          </Button>
        </div>
      </form>
    </Modal>
  )
}

function VolumeCell({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 appearance-none bg-smoke cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-3
          [&::-webkit-slider-thumb]:h-3
          [&::-webkit-slider-thumb]:bg-fire
          [&::-webkit-slider-thumb]:cursor-pointer"
      />
      <motion.div
        className="w-full h-1 bg-smoke overflow-hidden"
        animate={{ opacity: value }}
      >
        <motion.div
          className="h-full bg-fire"
          animate={{ width: `${value * 100}%` }}
        />
      </motion.div>
      <span className="text-xs text-ash font-mono">{Math.round(value * 100)}%</span>
    </div>
  )
}

function StemIcon({ type }: { type: string }) {
  const icons: Record<string, ReactNode> = {
    drums: <DrumIcon />,
    bass: <BassIcon />,
    melody: <MelodyIcon />,
    harmony: <HarmonyIcon />,
    atmosphere: <AtmosphereIcon />,
    vocals: <VocalsIcon />,
    fx: <FxIcon />,
  }

  return icons[type] || <MelodyIcon />
}

function DrumIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth="2" stroke="currentColor" fill="none" />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  )
}

function BassIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15l4-8 4 8 4-8 4 8 4-8" />
    </svg>
  )
}

function MelodyIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  )
}

function HarmonyIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
    </svg>
  )
}

function AtmosphereIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  )
}

function VocalsIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  )
}

function FxIcon() {
  return (
    <svg className="w-4 h-4 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
}
