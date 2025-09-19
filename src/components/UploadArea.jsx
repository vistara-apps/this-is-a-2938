import React, { useState, useRef } from 'react'
import { Upload, Image, FileText, X } from 'lucide-react'

const UploadArea = ({ 
  onFileUpload, 
  onTextInput, 
  variant = 'default',
  acceptedTypes = ['image/*', '.png', '.jpg', '.jpeg', '.svg'],
  maxSize = 10 * 1024 * 1024, // 10MB
  title = 'Upload Your Design',
  description = 'Drag and drop your wireframe or mockup, or describe your UI idea'
}) => {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [textInput, setTextInput] = useState('')
  const [mode, setMode] = useState('upload') // 'upload' or 'text'
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    handleFiles(files)
  }

  const handleFiles = (files) => {
    const file = files[0]
    if (!file) return

    // Validate file type
    const isValidType = acceptedTypes.some(type => {
      if (type.includes('*')) {
        return file.type.startsWith(type.replace('*', ''))
      }
      return file.name.toLowerCase().endsWith(type) || file.type === type
    })

    if (!isValidType) {
      alert('Please upload a valid image file (PNG, JPG, JPEG, SVG)')
      return
    }

    // Validate file size
    if (file.size > maxSize) {
      alert('File size must be less than 10MB')
      return
    }

    setUploadedFile(file)
    onFileUpload(file)
  }

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onTextInput(textInput.trim())
    }
  }

  const clearFile = () => {
    setUploadedFile(null)
    setTextInput('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-4">
      {/* Mode Toggle */}
      <div className="flex space-x-2 p-1 bg-gray-100 rounded-lg">
        <button
          onClick={() => setMode('upload')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === 'upload' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
          }`}
        >
          <Image className="w-4 h-4" />
          <span>Upload File</span>
        </button>
        <button
          onClick={() => setMode('text')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === 'text' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Describe UI</span>
        </button>
      </div>

      {mode === 'upload' ? (
        <div className="space-y-4">
          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragging 
                ? 'border-primary bg-primary/5' 
                : uploadedFile
                  ? 'border-accent bg-accent/5'
                  : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {uploadedFile ? (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-lg flex items-center justify-center">
                  <Image className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-text-primary">{uploadedFile.name}</p>
                  <p className="text-sm text-text-secondary">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  onClick={clearFile}
                  className="inline-flex items-center space-x-1 text-sm text-red-600 hover:text-red-800"
                >
                  <X className="w-4 h-4" />
                  <span>Remove</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-lg font-medium text-text-primary">{title}</p>
                  <p className="text-text-secondary">{description}</p>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose File</span>
                  </button>
                  <p className="text-xs text-text-secondary">
                    or drag and drop your file here
                  </p>
                </div>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              accept={acceptedTypes.join(',')}
              className="hidden"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Describe your UI idea in detail. For example: 'A login form with email and password fields, a submit button, and a link to forgot password. The form should be centered on the page with a clean, modern design.'"
            className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            onClick={handleTextSubmit}
            disabled={!textInput.trim()}
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-primary text-white rounded-md hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Generate from Description</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default UploadArea