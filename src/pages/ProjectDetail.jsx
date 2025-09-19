import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowLeft, Upload, Plus, Settings } from 'lucide-react'
import Button from '../components/ui/Button'
import DesignItem from '../components/DesignItem'
import AIReviewModal from '../components/AIReviewModal'
import ARViewer from '../components/ARViewer'
import CodeExportModal from '../components/CodeExportModal'

function ProjectDetail() {
  const { id } = useParams()
  const { state, dispatch } = useApp()
  const [activeModal, setActiveModal] = useState(null)
  const [selectedDesign, setSelectedDesign] = useState(null)

  const project = state.projects.find(p => p.projectId === id)

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Project Not Found</h2>
        <p className="text-text-secondary mb-6">The project you're looking for doesn't exist.</p>
        <Link to="/projects">
          <Button>Back to Projects</Button>
        </Link>
      </div>
    )
  }

  const handleDesignUpload = () => {
    // Simulate design upload
    const newDesign = {
      designId: `design_${Date.now()}`,
      projectId: project.projectId,
      name: 'New Design Screen',
      version: '1.0',
      designFileUrl: '/designs/new-design.fig',
      auditResults: null,
      codeExport: null
    }

    dispatch({ 
      type: 'ADD_DESIGN', 
      payload: { 
        projectId: project.projectId, 
        design: newDesign 
      }
    })
  }

  const handleAIAnalysis = (design) => {
    setSelectedDesign(design)
    setActiveModal('ai-review')
  }

  const handleARPreview = (design) => {
    setSelectedDesign(design)
    setActiveModal('ar-viewer')
  }

  const handleCodeExport = (design) => {
    setSelectedDesign(design)
    setActiveModal('code-export')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link to="/projects">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-text-primary">{project.name}</h1>
          <p className="text-text-secondary mt-2">{project.description}</p>
        </div>
        <Button variant="outline">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="text-2xl font-bold text-text-primary">{project.designs.length}</div>
          <div className="text-text-secondary text-sm">Design Files</div>
        </div>
        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="text-2xl font-bold text-accent">8</div>
          <div className="text-text-secondary text-sm">AI Audits</div>
        </div>
        <div className="bg-surface rounded-lg border border-border p-6">
          <div className="text-2xl font-bold text-primary">4</div>
          <div className="text-text-secondary text-sm">Code Exports</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={handleDesignUpload} className="flex items-center gap-2">
          <Upload className="w-4 h-4" />
          Upload Design
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create New Screen
        </Button>
      </div>

      {/* Designs List */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Design Files</h2>
        {project.designs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.designs.map((design) => (
              <DesignItem
                key={design.designId}
                design={design}
                onAIAnalysis={handleAIAnalysis}
                onARPreview={handleARPreview}
                onCodeExport={handleCodeExport}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface rounded-lg border border-border">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No designs yet</h3>
            <p className="text-text-secondary mb-6">
              Upload your first design file to get started with AI analysis and code generation
            </p>
            <Button onClick={handleDesignUpload}>
              Upload First Design
            </Button>
          </div>
        )}
      </div>

      {/* Modals */}
      <AIReviewModal
        design={selectedDesign}
        isOpen={activeModal === 'ai-review'}
        onClose={() => setActiveModal(null)}
      />

      <ARViewer
        design={selectedDesign}
        isOpen={activeModal === 'ar-viewer'}
        onClose={() => setActiveModal(null)}
      />

      <CodeExportModal
        design={selectedDesign}
        isOpen={activeModal === 'code-export'}
        onClose={() => setActiveModal(null)}
      />
    </div>
  )
}

export default ProjectDetail