import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import Dialog from './ui/Dialog'
import Button from './ui/Button'
import Badge from './ui/Badge'
import { Sparkles, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'

function AIReviewModal({ design, isOpen, onClose }) {
  const { dispatch } = useApp()
  const [analysisState, setAnalysisState] = useState('idle') // idle, analyzing, complete
  const [analysisResults, setAnalysisResults] = useState(null)

  useEffect(() => {
    if (isOpen && design) {
      startAnalysis()
    }
  }, [isOpen, design])

  const startAnalysis = async () => {
    setAnalysisState('analyzing')
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockResults = {
      overallScore: Math.floor(Math.random() * 30) + 70,
      categories: [
        { name: 'Accessibility', score: 85, issues: 2 },
        { name: 'Visual Hierarchy', score: 92, issues: 1 },
        { name: 'Color Contrast', score: 78, issues: 3 },
        { name: 'Typography', score: 88, issues: 1 },
        { name: 'User Flow', score: 94, issues: 0 },
      ],
      suggestions: [
        'Increase color contrast ratio for button text to meet WCAG AA standards',
        'Add focus indicators for keyboard navigation',
        'Consider larger touch targets for mobile users (minimum 44px)',
        'Implement consistent spacing using an 8px grid system',
        'Add loading states for interactive elements'
      ],
      compliance: {
        wcag: 'AA',
        fintech: 'Compliant',
        gdpr: 'Compliant'
      }
    }
    
    setAnalysisResults(mockResults)
    setAnalysisState('complete')
    
    dispatch({ 
      type: 'SET_AI_ANALYSIS', 
      payload: { design: design.designId, results: mockResults }
    })
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-accent'
    if (score >= 80) return 'text-yellow-600'
    return 'text-destructive'
  }

  const getScoreBadge = (score) => {
    if (score >= 90) return 'ok'
    if (score >= 80) return 'warning'
    return 'error'
  }

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="AI UX Analysis"
      className="max-w-2xl"
    >
      {analysisState === 'analyzing' && (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Analyzing Design
          </h3>
          <p className="text-text-secondary">
            AI is reviewing {design?.name} for UX improvements...
          </p>
          <div className="mt-4 w-full bg-background rounded-full h-2">
            <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full w-2/3 animate-pulse" />
          </div>
        </div>
      )}

      {analysisState === 'complete' && analysisResults && (
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="text-center p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
            <div className={`text-4xl font-bold ${getScoreColor(analysisResults.overallScore)} mb-2`}>
              {analysisResults.overallScore}%
            </div>
            <p className="text-text-secondary">Overall UX Score</p>
            <Badge variant={getScoreBadge(analysisResults.overallScore)} className="mt-2">
              {analysisResults.overallScore >= 90 ? 'Excellent' : 
               analysisResults.overallScore >= 80 ? 'Good' : 'Needs Improvement'}
            </Badge>
          </div>

          {/* Category Breakdown */}
          <div>
            <h4 className="text-lg font-semibold text-text-primary mb-4">Category Breakdown</h4>
            <div className="space-y-3">
              {analysisResults.categories.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-background rounded-md">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-text-primary">
                      {category.name}
                    </span>
                    {category.issues > 0 && (
                      <Badge variant="warning">
                        {category.issues} issues
                      </Badge>
                    )}
                  </div>
                  <div className={`text-sm font-semibold ${getScoreColor(category.score)}`}>
                    {category.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div>
            <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Improvement Suggestions
            </h4>
            <div className="space-y-2">
              {analysisResults.suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-md">
                  <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{suggestion}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Status */}
          <div>
            <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Compliance Status
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-background rounded-md">
                <Badge variant="ok" className="mb-2">WCAG {analysisResults.compliance.wcag}</Badge>
                <p className="text-xs text-text-secondary">Accessibility</p>
              </div>
              <div className="text-center p-3 bg-background rounded-md">
                <Badge variant="ok" className="mb-2">{analysisResults.compliance.fintech}</Badge>
                <p className="text-xs text-text-secondary">Fintech</p>
              </div>
              <div className="text-center p-3 bg-background rounded-md">
                <Badge variant="ok" className="mb-2">{analysisResults.compliance.gdpr}</Badge>
                <p className="text-xs text-text-secondary">GDPR</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                // Apply suggestions automatically
                onClose()
              }}
            >
              Apply Suggestions
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  )
}

export default AIReviewModal