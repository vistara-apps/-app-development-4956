import React from 'react'
import { Eye, Code, Sparkles, Download } from 'lucide-react'
import Badge from './ui/Badge'
import Button from './ui/Button'

function DesignItem({ design, onAIAnalysis, onARPreview, onCodeExport }) {
  const auditScore = design.auditResults?.score || 0
  const getScoreVariant = (score) => {
    if (score >= 80) return 'ok'
    if (score >= 60) return 'warning'
    return 'error'
  }

  return (
    <div className="bg-surface rounded-lg border border-border p-6 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-1">
            {design.name}
          </h4>
          <p className="text-sm text-text-secondary">
            Version {design.version}
          </p>
        </div>
        <Badge variant={getScoreVariant(auditScore)}>
          UX Score: {auditScore}%
        </Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAIAnalysis(design)}
          className="flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">AI Audit</span>
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onARPreview(design)}
          className="flex items-center gap-2"
        >
          <Eye className="w-4 h-4" />
          <span className="hidden sm:inline">AR View</span>
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onCodeExport(design)}
          className="flex items-center gap-2"
        >
          <Code className="w-4 h-4" />
          <span className="hidden sm:inline">Export</span>
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download</span>
        </Button>
      </div>

      {design.auditResults?.suggestions && (
        <div className="bg-background rounded-md p-3">
          <h5 className="text-sm font-medium text-text-primary mb-2">
            AI Suggestions:
          </h5>
          <ul className="text-sm text-text-secondary space-y-1">
            {design.auditResults.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-accent">•</span>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default DesignItem