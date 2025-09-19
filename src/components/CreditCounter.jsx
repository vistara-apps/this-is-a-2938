import React from 'react'
import { Zap, Code } from 'lucide-react'
import { useUser } from '../context/UserContext'

const CreditCounter = ({ variant = 'inline' }) => {
  const { user } = useUser()

  if (variant === 'standalone') {
    return (
      <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
        <h3 className="heading1 mb-4">Available Credits</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="body">Prototypes</span>
            </div>
            <span className="text-2xl font-bold text-primary">{user.credits.prototypes}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Code className="w-5 h-5 text-accent" />
              <span className="body">Code Snippets</span>
            </div>
            <span className="text-2xl font-bold text-accent">{user.credits.codeSnippets}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-4 text-sm">
      <div className="flex items-center space-x-1">
        <Zap className="w-4 h-4 text-primary" />
        <span className="font-medium">{user.credits.prototypes}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Code className="w-4 h-4 text-accent" />
        <span className="font-medium">{user.credits.codeSnippets}</span>
      </div>
    </div>
  )
}

export default CreditCounter