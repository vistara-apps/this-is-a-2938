import React from 'react'
import { Code } from 'lucide-react'

const CodeViewer = ({ code, language = 'javascript', isLoading, variant = 'default' }) => {
  if (isLoading) {
    return (
      <div className="bg-gray-900 text-gray-300 p-6 rounded-lg font-mono text-sm min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-6 h-6 border-2 border-accent border-t-transparent rounded-full mx-auto"></div>
          <p>Generating code snippet...</p>
        </div>
      </div>
    )
  }

  if (!code) {
    return (
      <div className="bg-gray-900 text-gray-300 p-6 rounded-lg font-mono text-sm min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-2">
          <Code className="w-12 h-12 text-gray-600 mx-auto" />
          <p>Your generated code will appear here</p>
        </div>
      </div>
    )
  }

  const getLanguageLabel = () => {
    switch (language) {
      case 'react':
        return 'React (JSX)'
      case 'vue':
        return 'Vue.js'
      case 'html':
        return 'HTML/CSS'
      case 'tailwind':
        return 'React + Tailwind CSS'
      default:
        return language
    }
  }

  // Simple syntax highlighting for demo purposes
  const highlightCode = (code) => {
    return code
      .replace(/('.*?'|".*?")/g, '<span style="color: #98d982;">$1</span>') // strings
      .replace(/\b(const|let|var|function|return|import|export|from|class|extends)\b/g, '<span style="color: #ff79c6;">$1</span>') // keywords
      .replace(/\b(true|false|null|undefined)\b/g, '<span style="color: #bd93f9;">$1</span>') // booleans
      .replace(/(\/\/.*$)/gm, '<span style="color: #6272a4;">$1</span>') // comments
      .replace(/(&lt;\/?\w+.*?&gt;)/g, '<span style="color: #8be9fd;">$1</span>') // JSX tags
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">
          {getLanguageLabel()}
        </span>
        <span className="text-xs text-gray-400">
          {code.split('\n').length} lines
        </span>
      </div>
      
      <div className={`bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-sm overflow-auto ${
        variant === 'scrollable' ? 'max-h-96' : 'min-h-[400px]'
      }`}>
        <pre>
          <code 
            dangerouslySetInnerHTML={{ 
              __html: highlightCode(code.replace(/</g, '&lt;').replace(/>/g, '&gt;')) 
            }}
          />
        </pre>
      </div>
    </div>
  )
}

export default CodeViewer