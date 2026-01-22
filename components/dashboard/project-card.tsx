'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button } from '@/components/ui'
import { maskApiKey } from '@/lib/utils'
import type { Project } from '@/lib/db/types'

interface ProjectCardProps {
  project: Project
  stateCount?: number
  trackCount?: number
  onDelete?: (id: string) => void
}

export function ProjectCard({ project, stateCount = 0, trackCount = 0, onDelete }: ProjectCardProps) {
  const [showKey, setShowKey] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyApiKey = async () => {
    await navigator.clipboard.writeText(project.api_key)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
    >
      <Card glow className="h-full flex flex-col">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{project.name}</CardTitle>
              <CardDescription>
                Created {new Date(project.created_at).toLocaleDateString()}
              </CardDescription>
            </div>
            <div className="w-3 h-3 bg-pulse rounded-full animate-pulse" title="Active" />
          </div>
        </CardHeader>

        <CardContent className="flex-1">
          {/* API Key */}
          <div className="mb-4">
            <div className="text-xs text-ash uppercase tracking-wide mb-2">API Key</div>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-black px-3 py-2 text-sm font-mono text-ash truncate">
                {showKey ? project.api_key : maskApiKey(project.api_key)}
              </code>
              <button
                onClick={() => setShowKey(!showKey)}
                className="text-ash hover:text-white transition-colors p-2"
                title={showKey ? 'Hide' : 'Show'}
              >
                {showKey ? <EyeOffIcon /> : <EyeIcon />}
              </button>
              <button
                onClick={copyApiKey}
                className="text-ash hover:text-fire transition-colors p-2"
                title="Copy"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/50 p-3 text-center">
              <div className="text-2xl font-bold text-white">{stateCount}</div>
              <div className="text-xs text-ash uppercase">States</div>
            </div>
            <div className="bg-black/50 p-3 text-center">
              <div className="text-2xl font-bold text-white">{trackCount}</div>
              <div className="text-xs text-ash uppercase">Tracks</div>
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Link href={`/projects/${project.id}`} className="flex-1">
            <Button variant="secondary" className="w-full">
              CONFIGURE
            </Button>
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete(project.id)}
              className="p-3 text-ash hover:text-error transition-colors"
              title="Delete project"
            >
              <TrashIcon />
            </button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}

// Icons
function EyeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
}
