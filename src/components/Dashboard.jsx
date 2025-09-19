import React from 'react'
import { Zap, Upload, Code, ArrowRight, Sparkles } from 'lucide-react'
import FeatureCard from './FeatureCard'
import CreditCounter from './CreditCounter'
import { useUser } from '../context/UserContext'

const Dashboard = ({ onNavigate }) => {
  const { user, projects } = useUser()

  const features = [
    {
      icon: Upload,
      title: 'AI Wireframe to Prototype',
      description: 'Upload wireframes or describe your UI to generate interactive prototypes instantly.',
      action: 'Create Prototype',
      onClick: () => onNavigate('prototype'),
      variant: 'default',
      creditsRequired: 1,
      creditsType: 'prototypes'
    },
    {
      icon: Code,
      title: 'Design Element to Code',
      description: 'Select UI elements from your designs and generate clean, usable code snippets.',
      action: 'Generate Code',
      onClick: () => onNavigate('code'),
      variant: 'default',
      creditsRequired: 1,
      creditsType: 'codeSnippets'
    },
    {
      icon: Sparkles,
      title: 'Premium Features',
      description: 'Unlock unlimited generations, advanced AI models, and priority support.',
      action: 'Upgrade Now',
      onClick: () => console.log('Upgrade clicked'),
      variant: 'premium',
      creditsRequired: 0,
      creditsType: null
    }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="display">From Idea to Interactive Code, Instantly</h1>
        <p className="text-xl text-text-secondary max-w-3xl mx-auto">
          Transform your visual ideas into interactive web prototypes and clean code snippets using AI. 
          Perfect for solo founders and indie makers.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CreditCounter variant="standalone" />
        
        <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
          <h3 className="heading1 mb-4">Your Projects</h3>
          <div className="text-center">
            <span className="text-3xl font-bold text-primary">{projects.length}</span>
            <p className="text-text-secondary">Active projects</p>
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-6 shadow-card">
          <h3 className="heading1 mb-4">Account Type</h3>
          <div className="text-center">
            <span className="text-lg font-semibold text-accent capitalize">{user.subscriptionTier}</span>
            <p className="text-text-secondary">Current plan</p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-6">
        <h2 className="heading1 text-center">What would you like to build today?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      {projects.length > 0 && (
        <div className="space-y-4">
          <h2 className="heading1">Recent Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.slice(0, 6).map((project) => (
              <div key={project.projectId} className="bg-bg-secondary rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow cursor-pointer">
                <h3 className="font-semibold text-text-primary mb-2">{project.projectName}</h3>
                <p className="text-sm text-text-secondary mb-3">
                  Updated {new Date(project.updatedAt).toLocaleDateString()}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md">
                      {project.prototypes.length} prototypes
                    </span>
                    <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md">
                      {project.codeSnippets.length} snippets
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-text-secondary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard