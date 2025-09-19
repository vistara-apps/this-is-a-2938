import React, { useState } from 'react'
import { ArrowLeft, Code, Copy, Download, Sparkles } from 'lucide-react'
import UploadArea from './UploadArea'
import CodeViewer from './CodeViewer'
import { useUser } from '../context/UserContext'
import { generateCode } from '../services/aiService'

const CodeGenerator = () => {
  const { user, useCredits, currentProject, createProject, updateProject } = useUser()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCode, setGeneratedCode] = useState(null)
  const [selectedFramework, setSelectedFramework] = useState('react')
  const [selectedElement, setSelectedElement] = useState('')
  const [error, setError] = useState('')

  const frameworks = [
    { id: 'react', name: 'React', extension: 'jsx' },
    { id: 'vue', name: 'Vue', extension: 'vue' },
    { id: 'html', name: 'HTML/CSS', extension: 'html' },
    { id: 'tailwind', name: 'Tailwind CSS', extension: 'jsx' }
  ]

  const commonElements = [
    'Button', 'Input Field', 'Card', 'Navigation', 'Form', 'Modal', 'Header', 'Footer'
  ]

  const handleFileUpload = async (file) => {
    await processInput(file, 'file')
  }

  const handleTextInput = async (text) => {
    await processInput(text, 'text')
  }

  const processInput = async (input, type) => {
    if (user.credits.codeSnippets < 1) {
      setError('Insufficient credits. Please upgrade your plan.')
      return
    }

    if (!selectedElement) {
      setError('Please specify which UI element you want to generate code for.')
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

      // Generate code using AI
      const codeData = await generateCode(input, type, selectedElement, selectedFramework)
      
      // Use credits
      useCredits('codeSnippets', 1)
      
      // Update project with new code snippet
      const newCodeSnippet = {
        codeSnippetId: Date.now().toString(),
        projectId: project.projectId,
        elementName: selectedElement,
        language: selectedFramework,
        code: codeData.code,
        createdAt: new Date().toISOString(),
        creditsUsed: 1,
        inputType: type,
        inputData: type === 'file' ? input.name : input
      }

      updateProject(project.projectId, {
        codeSnippets: [...project.codeSnippets, newCodeSnippet]
      })

      setGeneratedCode({
        ...codeData,
        ...newCodeSnippet
      })

    } catch (err) {
      setError('Failed to generate code. Please try again.')
      console.error('Code generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = () => {
    if (generatedCode?.code) {
      navigator.clipboard.writeText(generatedCode.code)
      alert('Code copied to clipboard!')
    }
  }

  const handleDownload = () => {
    if (generatedCode?.code) {
      const framework = frameworks.find(f => f.id === selectedFramework)
      const filename = `${selectedElement.toLowerCase().replace(/\s+/g, '-')}.${framework.extension}`
      
      const blob = new Blob([generatedCode.code], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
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
          <h1 className="heading1">Design Element to Code</h1>
          <p className="text-text-secondary">Generate clean, usable code snippets from your design elements</p>
        </div>
      </div>

      {/* Credits Warning */}
      {user.credits.codeSnippets < 1 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">
            You don't have enough credits to generate code snippets. 
            <button className="text-red-600 underline ml-1">Upgrade your plan</button>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Input & Configuration */}
        <div className="space-y-6">
          <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Input Your Design</h2>
            <UploadArea 
              onFileUpload={handleFileUpload}
              onTextInput={handleTextInput}
              title="Upload Design"
              description="Upload your design mockup or describe the UI element"
            />
          </div>

          {/* Element Selection */}
          <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold mb-4">Select UI Element</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Which element do you want to generate code for?
                </label>
                <select
                  value={selectedElement}
                  onChange={(e) => setSelectedElement(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select an element...</option>
                  {commonElements.map(element => (
                    <option key={element} value={element}>{element}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Or specify custom element:
                </label>
                <input
                  type="text"
                  value={selectedElement}
                  onChange={(e) => setSelectedElement(e.target.value)}
                  placeholder="e.g., Progress Bar, Testimonial Card..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Framework Selection */}
          <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold mb-4">Output Framework</h3>
            <div className="grid grid-cols-2 gap-3">
              {frameworks.map(framework => (
                <button
                  key={framework.id}
                  onClick={() => setSelectedFramework(framework.id)}
                  className={`p-3 rounded-md text-sm font-medium transition-colors ${
                    selectedFramework === framework.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  {framework.name}
                </button>
              ))}
            </div>
          </div>

          {/* Generation Status */}
          {isGenerating && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="animate-spin">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-blue-900">Generating Code</p>
                  <p className="text-sm text-blue-700">AI is analyzing your design and creating clean code...</p>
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
        </div>

        {/* Right Panel - Code Output */}
        <div className="bg-bg-secondary rounded-lg shadow-card">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Generated Code</h2>
            {generatedCode && (
              <div className="flex space-x-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 text-text-secondary rounded-md text-sm hover:bg-gray-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            )}
          </div>
          
          <div className="p-6">
            <CodeViewer 
              code={generatedCode?.code}
              language={selectedFramework}
              isLoading={isGenerating}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CodeGenerator