import React from 'react'
import { Zap, Upload, Code, User, CreditCard } from 'lucide-react'
import CreditCounter from './CreditCounter'
import { useUser } from '../context/UserContext'

const AppShell = ({ children, activeTab, onTabChange }) => {
  const { user } = useUser()

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Zap },
    { id: 'prototype', label: 'Prototype', icon: Upload },
    { id: 'code', label: 'Code Gen', icon: Code },
  ]

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <header className="bg-bg-secondary border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-text-primary">ProtoSpark</h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <CreditCounter variant="inline" />
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{user.email}</span>
              </div>
              <button className="flex items-center space-x-1 px-3 py-1.5 bg-accent text-white rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors">
                <CreditCard className="w-4 h-4" />
                <span>Upgrade</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-bg-secondary border-b border-gray-200">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-1 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>
    </div>
  )
}

export default AppShell