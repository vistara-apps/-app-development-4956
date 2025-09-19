import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, FileText, Zap } from 'lucide-react'
import Badge from './ui/Badge'

function ProjectCard({ project }) {
  const designCount = project.designs?.length || 0
  const lastUpdated = new Date(project.updatedAt).toLocaleDateString()

  return (
    <Link
      to={`/projects/${project.projectId}`}
      className="block bg-surface rounded-lg border border-border p-6 hover:shadow-md transition-all duration-300 hover:border-primary/30"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {project.name}
          </h3>
          <p className="text-text-secondary text-sm line-clamp-2">
            {project.description}
          </p>
        </div>
        <Badge variant="default">
          <Zap className="w-3 h-3 mr-1" />
          AI Ready
        </Badge>
      </div>

      <div className="flex items-center justify-between text-sm text-text-secondary">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <FileText className="w-4 h-4" />
            <span>{designCount} designs</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{lastUpdated}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-xs text-text-secondary">
            Progress
          </div>
          <div className="text-xs font-medium text-primary">
            {designCount > 0 ? '75%' : '0%'}
          </div>
        </div>
        <div className="mt-2 w-full bg-background rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
            style={{ width: designCount > 0 ? '75%' : '0%' }}
          />
        </div>
      </div>
    </Link>
  )
}

export default ProjectCard