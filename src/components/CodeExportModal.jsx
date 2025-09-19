import React, { useState } from 'react'
import Dialog from './ui/Dialog'
import Button from './ui/Button'
import { Code, Copy, Download, Check } from 'lucide-react'

function CodeExportModal({ design, isOpen, onClose }) {
  const [selectedFramework, setSelectedFramework] = useState('react-native')
  const [copied, setCopied] = useState(false)

  const frameworks = [
    { id: 'react-native', name: 'React Native', icon: '⚛️' },
    { id: 'flutter', name: 'Flutter', icon: '🎯' },
    { id: 'react', name: 'React Web', icon: '🌐' },
    { id: 'swift', name: 'Swift UI', icon: '🍎' },
  ]

  const generatedCode = `import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ${design?.name?.replace(/\s+/g, '')}Screen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>
      </View>
      
      <View style={styles.form}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 24,
  },
  header: {
    marginBottom: 32,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
  },
  form: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ${design?.name?.replace(/\s+/g, '')}Screen;`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([generatedCode], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `${design?.name?.replace(/\s+/g, '') || 'Component'}.${selectedFramework === 'flutter' ? 'dart' : 'jsx'}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Export Code"
      className="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Framework Selection */}
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">Choose Framework</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {frameworks.map((framework) => (
              <button
                key={framework.id}
                onClick={() => setSelectedFramework(framework.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedFramework === framework.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="text-2xl mb-2">{framework.icon}</div>
                <div className="text-sm font-medium text-text-primary">{framework.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Code Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <Code className="w-5 h-5" />
              Generated Code
            </h4>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="text-sm text-gray-100 font-mono">
              <code>{generatedCode}</code>
            </pre>
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-background rounded-lg p-4">
          <h5 className="font-semibold text-text-primary mb-3">Export Options</h5>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-text-secondary">Include styling</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-text-secondary">Generate TypeScript types</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-text-secondary">Include accessibility props</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-text-secondary">Add comments</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleDownload}
          >
            Export & Download
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Dialog>
  )
}

export default CodeExportModal