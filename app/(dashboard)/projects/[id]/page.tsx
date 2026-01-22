'use client'

import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button, Card, Input, Modal } from '@/components/ui'
import { StateMatrix } from '@/components/dashboard/state-matrix'
import {
  supabase,
  getProject,
  getGameStates,
  createGameState,
  updateGameState,
  deleteGameState,
  getAdaptationRules,
  createAdaptationRule,
  updateAdaptationRule,
} from '@/lib/db'
import { maskApiKey } from '@/lib/utils'
import type { Project, GameState, Stem, AdaptationRule } from '@/lib/db/types'

type Tab = 'overview' | 'states' | 'tracks' | 'rules' | 'export'

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [project, setProject] = useState<Project | null>(null)
  const [states, setStates] = useState<GameState[]>([])
  const [stems, setStems] = useState<Stem[]>([])
  const [rules, setRules] = useState<Record<string, Record<string, number>>>({})
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(true)
  const [showApiKey, setShowApiKey] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    loadProjectData()
  }, [resolvedParams.id])

  const loadProjectData = async () => {
    try {
      // Load project
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .select('*')
        .eq('id', resolvedParams.id)
        .single()

      if (projectError) throw projectError
      setProject(projectData)

      // Load states
      const statesData = await getGameStates(resolvedParams.id)
      setStates(statesData || [])

      // For demo, we'll create some mock stems
      // In production, these would come from tracks assigned to the project
      const mockStems: Stem[] = [
        { id: 'drums-1', track_id: 'track-1', stem_type: 'drums', file_url: '', created_at: '' },
        { id: 'bass-1', track_id: 'track-1', stem_type: 'bass', file_url: '', created_at: '' },
        { id: 'melody-1', track_id: 'track-1', stem_type: 'melody', file_url: '', created_at: '' },
        { id: 'atmosphere-1', track_id: 'track-1', stem_type: 'atmosphere', file_url: '', created_at: '' },
      ]
      setStems(mockStems)

      // Load rules
      const rulesData = await getAdaptationRules(resolvedParams.id)
      const rulesMap: Record<string, Record<string, number>> = {}
      rulesData?.forEach((rule: any) => {
        if (!rulesMap[rule.state_id]) {
          rulesMap[rule.state_id] = {}
        }
        rulesMap[rule.state_id][rule.stem_id] = rule.volume
      })
      setRules(rulesMap)
    } catch (error) {
      console.error('Failed to load project:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddState = async (name: string, intensity: number) => {
    try {
      const newState = await createGameState(resolvedParams.id, name, intensity)
      setStates([...states, newState])
    } catch (error) {
      console.error('Failed to create state:', error)
    }
  }

  const handleUpdateState = async (stateId: string, updates: { name?: string; intensity?: number }) => {
    try {
      const updatedState = await updateGameState(stateId, updates)
      setStates(states.map(s => s.id === stateId ? updatedState : s))
    } catch (error) {
      console.error('Failed to update state:', error)
    }
  }

  const handleDeleteState = async (stateId: string) => {
    if (!confirm('Delete this state?')) return
    try {
      await deleteGameState(stateId)
      setStates(states.filter(s => s.id !== stateId))
    } catch (error) {
      console.error('Failed to delete state:', error)
    }
  }

  const handleRuleChange = async (stateId: string, stemId: string, volume: number) => {
    // Update local state immediately
    setRules(prev => ({
      ...prev,
      [stateId]: {
        ...prev[stateId],
        [stemId]: volume,
      },
    }))

    // In production, save to database
    // await createAdaptationRule({ ... }) or updateAdaptationRule({ ... })
  }

  const copyApiKey = async () => {
    if (project) {
      await navigator.clipboard.writeText(project.api_key)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const generateExportConfig = () => {
    return {
      projectId: project?.id,
      apiKey: project?.api_key,
      states: states.map(state => ({
        id: state.id,
        name: state.name,
        intensity: state.intensity,
        stemVolumes: rules[state.id] || {},
      })),
      stems: stems.map(stem => ({
        id: stem.id,
        type: stem.stem_type,
      })),
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-fire animate-pulse" />
          <span className="text-ash">Loading project...</span>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-white mb-4">Project not found</h2>
        <Link href="/projects">
          <Button>Back to Projects</Button>
        </Link>
      </div>
    )
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'states', label: 'States' },
    { id: 'rules', label: 'Rules' },
    { id: 'export', label: 'Export' },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <Link href="/projects" className="text-ash hover:text-fire transition-colors text-sm mb-4 inline-block">
          ← Back to Projects
        </Link>
        <h1 className="text-3xl font-black uppercase tracking-tighter text-white">
          {project.name}
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-smoke mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors ${
              activeTab === tab.id
                ? 'text-fire border-b-2 border-fire'
                : 'text-ash hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* API Key Card */}
            <Card>
              <h3 className="text-lg font-bold text-white mb-4">API Key</h3>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-black px-4 py-3 font-mono text-sm text-ash truncate">
                  {showApiKey ? project.api_key : maskApiKey(project.api_key)}
                </code>
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="p-3 text-ash hover:text-white transition-colors"
                >
                  {showApiKey ? 'Hide' : 'Show'}
                </button>
                <button
                  onClick={copyApiKey}
                  className="p-3 text-ash hover:text-fire transition-colors"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card>
              <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/50 p-4 text-center">
                  <div className="text-3xl font-bold text-white">{states.length}</div>
                  <div className="text-xs text-ash uppercase">States</div>
                </div>
                <div className="bg-black/50 p-4 text-center">
                  <div className="text-3xl font-bold text-white">{stems.length}</div>
                  <div className="text-xs text-ash uppercase">Stems</div>
                </div>
              </div>
            </Card>

            {/* Integration Code */}
            <Card className="lg:col-span-2">
              <h3 className="text-lg font-bold text-white mb-4">Quick Integration</h3>
              <pre className="bg-black p-4 overflow-x-auto text-sm font-mono">
                <code className="text-ash">
{`import { BurnTheSquare } from '@burnthesquare/sdk';

const audio = new BurnTheSquare({
  apiKey: '${maskApiKey(project.api_key)}',
  project: '${project.id}'
});

await audio.load();
audio.play();

// React to gameplay
audio.setState('combat');`}
                </code>
              </pre>
            </Card>
          </div>
        )}

        {activeTab === 'states' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-ash">
                Define gameplay states that your music will respond to.
              </p>
              <Button size="sm" onClick={() => handleAddState('New State', 0.5)}>
                + ADD STATE
              </Button>
            </div>

            {states.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-ash mb-4">No states configured yet.</p>
                <Button onClick={() => handleAddState('combat', 0.8)}>
                  ADD YOUR FIRST STATE
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {states.map((state) => (
                  <Card key={state.id}>
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-bold text-white uppercase">{state.name}</h4>
                      <button
                        onClick={() => handleDeleteState(state.id)}
                        className="text-ash hover:text-error transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ash">Intensity</span>
                        <span className="text-white">{Math.round(state.intensity * 100)}%</span>
                      </div>
                      <div className="h-2 bg-smoke overflow-hidden">
                        <div
                          className="h-full bg-fire"
                          style={{ width: `${state.intensity * 100}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'rules' && (
          <StateMatrix
            states={states}
            stems={stems}
            rules={rules}
            onRuleChange={handleRuleChange}
            onAddState={handleAddState}
            onDeleteState={handleDeleteState}
            onUpdateState={handleUpdateState}
          />
        )}

        {activeTab === 'export' && (
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-bold text-white mb-4">SDK Configuration</h3>
              <p className="text-ash mb-4">
                Use this JSON configuration with your game engine SDK.
              </p>
              <pre className="bg-black p-4 overflow-x-auto text-sm font-mono max-h-96">
                <code className="text-ash">
                  {JSON.stringify(generateExportConfig(), null, 2)}
                </code>
              </pre>
              <Button
                className="mt-4"
                onClick={() => {
                  const config = JSON.stringify(generateExportConfig(), null, 2)
                  navigator.clipboard.writeText(config)
                  alert('Configuration copied to clipboard!')
                }}
              >
                COPY CONFIG
              </Button>
            </Card>

            <Card>
              <h3 className="text-lg font-bold text-white mb-4">Download SDK</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button className="bg-black p-4 border border-smoke hover:border-fire transition-colors text-left">
                  <div className="text-xl mb-2">🎮</div>
                  <div className="font-bold text-white">Unity</div>
                  <div className="text-xs text-ash mt-1">Coming soon</div>
                </button>
                <button className="bg-black p-4 border border-smoke hover:border-fire transition-colors text-left">
                  <div className="text-xl mb-2">⚙️</div>
                  <div className="font-bold text-white">Unreal</div>
                  <div className="text-xs text-ash mt-1">Coming soon</div>
                </button>
                <button className="bg-black p-4 border border-smoke hover:border-fire transition-colors text-left">
                  <div className="text-xl mb-2">🌐</div>
                  <div className="font-bold text-white">JavaScript</div>
                  <div className="text-xs text-ash mt-1">npm install @burnthesquare/sdk</div>
                </button>
              </div>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  )
}
