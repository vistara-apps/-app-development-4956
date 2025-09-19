import React from 'react'
import { useApp } from '../../context/AppContext'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

function AppShell({ children }) {
  const { state } = useApp()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main 
          className={`flex-1 transition-all duration-300 ${
            state.sidebarCollapsed ? 'ml-16' : 'ml-64'
          }`}
        >
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell