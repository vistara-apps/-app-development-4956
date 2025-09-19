import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Search, Filter, Grid, List } from 'lucide-react'
import Button from '../components/ui/Button'
import ProjectCard from '../components/ProjectCard'
import Dialog from '../components/ui/Dialog'

function Projects() {
  const { state, dispatch } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)
  const [newProjectData, setNewProjectData] = useState({
    name: '',
    description: '',
    type: 'mobile'
  })

  const handleCreateProject = () => {
    const newProject = {
      projectId: `proj_${Date.now()}`,
      name: newProjectData.name,
      description: newProjectData.description,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      designs: []
    }

    dispatch({ type: 'ADD_PROJECT', payload: newProject })
    setShowNewProjectModal(false)
    setNewProjectData({ name: '', description: '', type: 'mobile' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary mt-2">
            Manage your design projects and track progress
          </p>
        </div>
        <Button 
          onClick={() => setShowNewProjectModal(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className={`grid gap-6 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
          : 'grid-cols-1'
      }`}>
        {state.projects.map((project) => (
          <ProjectCard key={project.projectId} project={project} />
        ))}
      </div>

      {/* Empty State */}
      {state.projects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-12 h-12 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">No projects yet</h3>
          <p className="text-text-secondary mb-6">
            Create your first project to get started with DesignFlow AI
          </p>
          <Button onClick={() => setShowNewProjectModal(true)}>
            Create Your First Project
          </Button>
        </div>
      )}

      {/* New Project Modal */}
      <Dialog
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        title="Create New Project"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={newProjectData.name}
              onChange={(e) => setNewProjectData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter project name..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={newProjectData.description}
              onChange={(e) => setNewProjectData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Describe your project..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Project Type
            </label>
            <select
              value={newProjectData.type}
              onChange={(e) => setNewProjectData(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="mobile">Mobile App</option>
              <option value="web">Web Application</option>
              <option value="desktop">Desktop Application</option>
              <option value="design-system">Design System</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              onClick={handleCreateProject}
              disabled={!newProjectData.name.trim()}
              className="flex-1"
            >
              Create Project
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowNewProjectModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default Projects