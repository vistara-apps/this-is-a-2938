import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'free',
    credits: {
      prototypes: 3,
      codeSnippets: 5
    }
  })

  const [projects, setProjects] = useState([])
  const [currentProject, setCurrentProject] = useState(null)

  const useCredits = (type, amount = 1) => {
    setUser(prev => ({
      ...prev,
      credits: {
        ...prev.credits,
        [type]: Math.max(0, prev.credits[type] - amount)
      }
    }))
  }

  const createProject = (name) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: user.userId,
      projectName: name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      designs: [],
      prototypes: [],
      codeSnippets: []
    }
    setProjects(prev => [...prev, newProject])
    setCurrentProject(newProject)
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    ))
    if (currentProject?.projectId === projectId) {
      setCurrentProject(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }))
    }
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      projects,
      currentProject,
      setCurrentProject,
      useCredits,
      createProject,
      updateProject
    }}>
      {children}
    </UserContext.Provider>
  )
}