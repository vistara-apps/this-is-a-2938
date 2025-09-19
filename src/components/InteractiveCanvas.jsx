import React from 'react'
import { Monitor, Smartphone, Tablet, ExternalLink } from 'lucide-react'

const InteractiveCanvas = ({ variant = 'prototype', prototypeData, isLoading }) => {
  const [viewMode, setViewMode] = React.useState('desktop')

  const viewModes = [
    { id: 'desktop', icon: Monitor, label: 'Desktop' },
    { id: 'tablet', icon: Tablet, label: 'Tablet' },
    { id: 'mobile', icon: Smartphone, label: 'Mobile' }
  ]

  const getFrameSize = () => {
    switch (viewMode) {
      case 'mobile':
        return 'w-80 h-[600px]'
      case 'tablet':
        return 'w-[600px] h-[800px]'
      default:
        return 'w-full h-[600px]'
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center space-x-2">
          {viewModes.map(mode => (
            <button
              key={mode.id}
              disabled
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm bg-gray-100 text-gray-400"
            >
              <mode.icon className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
        
        <div className="border-2 border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center h-[600px]">
          <div className="text-center space-y-4">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="text-text-secondary">Generating interactive prototype...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!prototypeData) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center space-x-2">
          {viewModes.map(mode => (
            <button
              key={mode.id}
              disabled
              className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm bg-gray-100 text-gray-400"
            >
              <mode.icon className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center h-[600px]">
          <div className="text-center space-y-2">
            <Monitor className="w-12 h-12 text-gray-400 mx-auto" />
            <p className="text-text-secondary">Upload a design to see the interactive preview</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* View Mode Toggle */}
      <div className="flex justify-center space-x-2">
        {viewModes.map(mode => {
          const Icon = mode.icon
          return (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm transition-colors ${
                viewMode === mode.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          )
        })}
      </div>

      {/* Preview Frame */}
      <div className="flex justify-center">
        <div className={`${getFrameSize()} border-2 border-gray-200 rounded-lg bg-white shadow-lg overflow-hidden`}>
          {prototypeData.aiGeneratedUrl ? (
            <iframe
              src={prototypeData.aiGeneratedUrl}
              className="w-full h-full"
              title="Interactive Prototype"
              frameBorder="0"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-8 text-center">
              <div className="space-y-4 max-w-sm">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Monitor className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">Interactive Prototype</h3>
                <p className="text-text-secondary text-sm">
                  Your AI-generated prototype would appear here with clickable elements and navigation.
                </p>
                
                {/* Mock Interactive Elements */}
                <div className="space-y-3 mt-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="h-2 bg-gray-200 rounded mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <button className="w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    Interactive Button
                  </button>
                  <div className="flex space-x-2">
                    <div className="flex-1 h-8 bg-gray-100 rounded border"></div>
                    <button className="px-4 py-2 bg-accent text-white rounded text-xs">
                      Submit
                    </button>
                  </div>
                </div>

                {prototypeData.aiGeneratedUrl && (
                  <a
                    href={prototypeData.aiGeneratedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-primary text-sm hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in new tab</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Prototype Info */}
      {prototypeData && (
        <div className="text-center text-sm text-text-secondary">
          <p>
            Generated {new Date(prototypeData.createdAt).toLocaleString()} • 
            Input: {prototypeData.inputType === 'file' ? 'File Upload' : 'Text Description'}
          </p>
        </div>
      )}
    </div>
  )
}

export default InteractiveCanvas