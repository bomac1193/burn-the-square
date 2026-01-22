'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Card, Input, Modal } from '@/components/ui'

interface Track {
  id: string
  title: string
  bpm: number
  duration_ms: number
  stems: {
    id: string
    type: string
    uploaded: boolean
  }[]
  created_at: string
}

// Mock data for demo
const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    bpm: 128,
    duration_ms: 240000,
    stems: [
      { id: '1', type: 'drums', uploaded: true },
      { id: '2', type: 'bass', uploaded: true },
      { id: '3', type: 'melody', uploaded: true },
      { id: '4', type: 'atmosphere', uploaded: true },
    ],
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Shadow Protocol',
    bpm: 90,
    duration_ms: 180000,
    stems: [
      { id: '5', type: 'drums', uploaded: true },
      { id: '6', type: 'bass', uploaded: true },
      { id: '7', type: 'melody', uploaded: false },
      { id: '8', type: 'atmosphere', uploaded: true },
    ],
    created_at: '2026-01-10T10:00:00Z',
  },
]

export default function TracksPage() {
  const [tracks, setTracks] = useState<Track[]>(mockTracks)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [newTrackTitle, setNewTrackTitle] = useState('')
  const [newTrackBpm, setNewTrackBpm] = useState('')

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleCreateTrack = (e: React.FormEvent) => {
    e.preventDefault()
    const newTrack: Track = {
      id: Date.now().toString(),
      title: newTrackTitle,
      bpm: parseInt(newTrackBpm) || 120,
      duration_ms: 0,
      stems: [
        { id: `${Date.now()}-1`, type: 'drums', uploaded: false },
        { id: `${Date.now()}-2`, type: 'bass', uploaded: false },
        { id: `${Date.now()}-3`, type: 'melody', uploaded: false },
        { id: `${Date.now()}-4`, type: 'atmosphere', uploaded: false },
      ],
      created_at: new Date().toISOString(),
    }
    setTracks([newTrack, ...tracks])
    setNewTrackTitle('')
    setNewTrackBpm('')
    setShowUploadModal(false)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-white">
            Your Tracks
          </h1>
          <p className="text-ash mt-1">
            Upload and manage your music for adaptive audio
          </p>
        </div>
        <Button onClick={() => setShowUploadModal(true)}>
          + UPLOAD TRACK
        </Button>
      </div>

      {/* Tracks List */}
      {tracks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-charcoal border border-smoke p-12 text-center"
        >
          <div className="w-16 h-16 bg-smoke flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No tracks yet</h3>
          <p className="text-ash mb-6">Upload your first track to start creating adaptive music.</p>
          <Button onClick={() => setShowUploadModal(true)}>
            UPLOAD YOUR FIRST TRACK
          </Button>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover>
                <div className="flex items-center gap-6">
                  {/* Play Button Placeholder */}
                  <button className="w-12 h-12 bg-fire text-black flex items-center justify-center shrink-0 hover:shadow-[0_0_20px_rgba(255,69,0,0.5)] transition-shadow">
                    <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>

                  {/* Track Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-lg truncate">{track.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-ash">
                      <span>{track.bpm} BPM</span>
                      <span>{formatDuration(track.duration_ms)}</span>
                      <span>{new Date(track.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Stems Status */}
                  <div className="flex items-center gap-2">
                    {track.stems.map((stem) => (
                      <div
                        key={stem.id}
                        className={`w-8 h-8 flex items-center justify-center border text-xs uppercase ${
                          stem.uploaded
                            ? 'border-pulse bg-pulse/10 text-pulse'
                            : 'border-smoke bg-smoke/20 text-ash'
                        }`}
                        title={`${stem.type}: ${stem.uploaded ? 'Uploaded' : 'Pending'}`}
                      >
                        {stem.type.charAt(0).toUpperCase()}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm">
                      EDIT
                    </Button>
                  </div>
                </div>

                {/* Waveform Placeholder */}
                <div className="mt-4 h-16 bg-black/50 flex items-center justify-center gap-1 px-4">
                  {[...Array(80)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-fire/30"
                      style={{
                        height: `${20 + Math.sin(i * 0.2) * 30 + Math.random() * 20}%`,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Upload New Track"
      >
        <form onSubmit={handleCreateTrack} className="space-y-6">
          <Input
            label="Track Title"
            placeholder="e.g., Neon Drift"
            value={newTrackTitle}
            onChange={(e) => setNewTrackTitle(e.target.value)}
            autoFocus
          />

          <Input
            label="BPM"
            type="number"
            placeholder="120"
            value={newTrackBpm}
            onChange={(e) => setNewTrackBpm(e.target.value)}
          />

          <div>
            <label className="block text-sm font-medium text-white mb-3 uppercase tracking-wide">
              Upload Stems
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['drums', 'bass', 'melody', 'atmosphere'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className="p-4 border border-dashed border-smoke hover:border-fire text-center transition-colors"
                >
                  <div className="text-2xl mb-2">
                    {type === 'drums' ? '🥁' : type === 'bass' ? '🎸' : type === 'melody' ? '🎹' : '🌌'}
                  </div>
                  <div className="text-sm text-ash uppercase">{type}</div>
                  <div className="text-xs text-ash mt-1">Click to upload</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-ash mt-3">
              Supported formats: WAV, MP3, FLAC (max 50MB per file)
            </p>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowUploadModal(false)}
            >
              CANCEL
            </Button>
            <Button type="submit" disabled={!newTrackTitle.trim()}>
              CREATE TRACK
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
