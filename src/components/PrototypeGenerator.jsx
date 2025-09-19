import React, { useState } from 'react'
import { ArrowLeft, Zap, Download, Share, ExternalLink } from 'lucide-react'
import UploadArea from './UploadArea'
import InteractiveCanvas from './InteractiveCanvas'
import { useUser } from '../context/UserContext'
import { generatePrototype } from '../services/aiService'

const PrototypeGenerator = () => {
  const { user, useCredits, currentProject, createProject, updateProject } = useUser()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPrototype, setGeneratedPrototype] = useState(null)
  const [error, setError] = useState('')

  const handleFileUpload = async (file) => {
    await processInput(file, 'file')
  }

  const handleTextInput = async (text) => {
    await processInput(text, 'text')
  }

  const processInput = async (input, type) => {
    if (user.credits.prototypes < 1) {
      setError('Insufficient credits. Please upgrade your plan.')
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      // Create project if none exists
      let project = currentProject
      if (!project) {
        const projectName = type === 'file' ? input.name.replace(/\.[^/.]+$/, '') : 'New Project'
        project = createProject(projectName)
      }

      // Generate prototype using AI
      const prototype = await generatePrototype(input, type)
      
      // Use credits
      useCredits('prototypes', 1)
      
      // Update project with new prototype
      const newPrototype = {
        prototypeId: Date.now().toString(),
        projectId: project.projectId,
        aiGeneratedUrl: prototype.url,
        createdAt: new Date().toISOString(),
        creditsUsed: 1,
        inputType: type,
        inputData: type === 'file' ? input.name : input
      }

      updateProject(project.projectId, {
        prototypes: [...project.prototypes, newPrototype]
      })

      setGeneratedPrototype({
        ...prototype,
        ...newPrototype
      })

    } catch (err) {
      setError('Failed to generate prototype. Please try again.')
      console.error('Prototype generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleShare = () => {
    if (generatedPrototype?.aiGeneratedUrl) {
      navigator.clipboard.writeText(generatedPrototype.aiGeneratedUrl)
      alert('Prototype URL copied to clipboard!')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="heading1">AI Wireframe to Prototype</h1>
          <p className="text-text-secondary">Upload a wireframe or describe your UI to generate an interactive prototype</p>
        </div>
      </div>

      {/* Credits Warning */}
      {user.credits.prototypes < 1 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">
            You don't have enough credits to generate prototypes. 
            <button className="text-red-600 underline ml-1">Upgrade your plan</button>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Input */}
        <div className="space-y-6">
          <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Input Your Design</h2>
            <UploadArea 
              onFileUpload={handleFileUpload}
              onTextInput={handleTextInput}
              title="Upload Wireframe"
              description="Upload your wireframe or sketch to generate an interactive prototype"
            />
          </div>

          {/* Generation Status */}
          {isGenerating && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="animate-spin">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-blue-900">Generating Prototype</p>
                  <p className="text-sm text-blue-700">AI is analyzing your input and creating an interactive prototype...</p>
                </div>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Prototype Info */}
          {generatedPrototype && (
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
              <h3 className="font-semibold text-accent mb-2">Prototype Generated!</h3>
              <p className="text-sm text-text-secondary mb-3">
                Created {new Date(generatedPrototype.createdAt).toLocaleString()}
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-accent text-white rounded-md text-sm hover:bg-accent/90 transition-colors"
                >
                  <Share className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-1 px-3 py-1.5 border border-accent text-accent rounded-md text-sm hover:bg-accent/5 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <a
                  href={generatedPrototype.aiGeneratedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 text-text-secondary rounded-md text-sm hover:bg-gray-50 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Preview */}
        <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
          <h2 className="text-lg font-semibold mb-4">Interactive Preview</h2>
          <InteractiveCanvas 
            variant="prototype"
            prototypeData={generatedPrototype}
            isLoading={isGenerating}
          />
        </div>
      </div>
    </div>
  )
}

export default PrototypeGenerator