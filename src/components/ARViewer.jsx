import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Dialog from './ui/Dialog'
import Button from './ui/Button'
import { Eye, Upload, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

function ARViewer({ design, isOpen, onClose }) {
  const { dispatch } = useApp()
  const [arState, setArState] = useState('preview') // preview, uploading, viewing
  const [selectedAsset, setSelectedAsset] = useState(null)

  const mockAssets = [
    { id: 1, name: 'iPhone 14 Pro', type: 'device', preview: '📱' },
    { id: 2, name: 'Credit Card', type: 'object', preview: '💳' },
    { id: 3, name: 'Office Desk', type: 'environment', preview: '🏢' },
  ]

  const handleAssetUpload = () => {
    setArState('uploading')
    // Simulate upload
    setTimeout(() => {
      setArState('viewing')
      dispatch({ type: 'TOGGLE_AR_PREVIEW' })
    }, 2000)
  }

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="AR Preview"
      className="max-w-4xl"
    >
      <div className="space-y-6">
        {arState === 'preview' && (
          <>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-8 text-center">
              <Eye className="w-16 h-16 mx-auto text-primary mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                AR Preview for {design?.name}
              </h3>
              <p className="text-text-secondary mb-6">
                Upload a 3D asset or choose from our library to preview your design in AR
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {mockAssets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedAsset?.id === asset.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{asset.preview}</div>
                    <div className="text-sm font-medium text-text-primary">{asset.name}</div>
                    <div className="text-xs text-text-secondary">{asset.type}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3 justify-center">
                <Button
                  variant="primary"
                  onClick={handleAssetUpload}
                  disabled={!selectedAsset}
                >
                  Start AR Preview
                </Button>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload 3D Asset
                </Button>
              </div>
            </div>
          </>
        )}

        {arState === 'uploading' && (
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Eye className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Preparing AR Environment
            </h3>
            <p className="text-text-secondary">
              Setting up {selectedAsset?.name} for AR preview...
            </p>
          </div>
        )}

        {arState === 'viewing' && (
          <div className="space-y-4">
            {/* AR Viewport Simulation */}
            <div className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 rounded-lg overflow-hidden h-96">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-surface/90 backdrop-blur rounded-lg p-8 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform">
                  <div className="w-64 h-96 bg-gradient-to-b from-gray-100 to-gray-200 rounded-[2rem] p-4 relative">
                    {/* Simulated phone screen */}
                    <div className="w-full h-full bg-white rounded-[1.5rem] p-4 shadow-inner">
                      <div className="text-center space-y-4">
                        <div className="w-full h-8 bg-primary rounded-md"></div>
                        <div className="space-y-2">
                          <div className="w-3/4 h-4 bg-background rounded mx-auto"></div>
                          <div className="w-1/2 h-4 bg-background rounded mx-auto"></div>
                        </div>
                        <div className="w-full h-32 bg-accent/20 rounded-md flex items-center justify-center">
                          <span className="text-accent text-xs">{design?.name}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-12 bg-background rounded"></div>
                          <div className="h-12 bg-background rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* AR Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <Button variant="outline" size="sm">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <ZoomIn className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold text-text-primary">AR Preview Active</h4>
                <p className="text-sm text-text-secondary">
                  Viewing {design?.name} on {selectedAsset?.name}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Take Screenshot
                </Button>
                <Button variant="outline" size="sm">
                  Share Preview
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Dialog>
  )
}

export default ARViewer