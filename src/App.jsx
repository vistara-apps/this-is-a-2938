import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import PrototypeGenerator from './components/PrototypeGenerator'
import CodeGenerator from './components/CodeGenerator'
import { UserProvider } from './context/UserContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />
      case 'prototype':
        return <PrototypeGenerator />
      case 'code':
        return <CodeGenerator />
      default:
        return <Dashboard onNavigate={setActiveTab} />
    }
  }

  return (
    <UserProvider>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>
    </UserProvider>
  )
}

export default App