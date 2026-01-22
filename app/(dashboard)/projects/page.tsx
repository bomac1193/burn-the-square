'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Modal } from '@/components/ui'
import { ProjectCard } from '@/components/dashboard/project-card'
import { supabase, getProjects, createProject, deleteProject } from '@/lib/db'
import type { Project } from '@/lib/db/types'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewModal, setShowNewModal] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const data = await getProjects(user.id)
        setProjects(data || [])
      }
    } catch (error) {
      console.error('Failed to load projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProjectName.trim()) return

    setCreating(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const newProject = await createProject(user.id, newProjectName.trim())
        setProjects([newProject, ...projects])
        setNewProjectName('')
        setShowNewModal(false)
      }
    } catch (error) {
      console.error('Failed to create project:', error)
    } finally {
      setCreating(false)
    }
  }

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return
    }

    try {
      await deleteProject(projectId)
      setProjects(projects.filter(p => p.id !== projectId))
    } catch (error) {
      console.error('Failed to delete project:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-fire animate-pulse" />
          <span className="text-ash">Loading projects...</span>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-white">
            Your Projects
          </h1>
          <p className="text-ash mt-1">
            Manage your adaptive audio configurations
          </p>
        </div>
        <Button onClick={() => setShowNewModal(true)}>
          + NEW PROJECT
        </Button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-charcoal border border-smoke p-12 text-center"
        >
          <div className="w-16 h-16 bg-smoke flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-ash" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No projects yet</h3>
          <p className="text-ash mb-6">Create your first project to start building adaptive audio.</p>
          <Button onClick={() => setShowNewModal(true)}>
            CREATE YOUR FIRST PROJECT
          </Button>
        </motion.div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard
                project={project}
                onDelete={handleDeleteProject}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* New Project Modal */}
      <Modal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
        title="Create New Project"
      >
        <form onSubmit={handleCreateProject} className="space-y-6">
          <Input
            label="Project Name"
            placeholder="My Awesome Game"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            autoFocus
          />

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowNewModal(false)}
            >
              CANCEL
            </Button>
            <Button type="submit" disabled={creating || !newProjectName.trim()}>
              {creating ? 'CREATING...' : 'CREATE PROJECT'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
