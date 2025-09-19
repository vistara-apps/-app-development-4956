import React from 'react'
import { useApp } from '../../context/AppContext'
import { Menu, Bell, Search, User } from 'lucide-react'
import Button from '../ui/Button'

function Navbar() {
  const { state, dispatch } = useApp()

  return (
    <nav className="h-16 bg-surface border-b border-border flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="lg:hidden"
        >
          <Menu className="w-4 h-4" />
        </Button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">DF</span>
          </div>
          <h1 className="text-xl font-semibold text-text-primary hidden sm:block">
            DesignFlow AI
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search projects..."
            className="w-64 pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <Button variant="outline" size="sm">
          <Bell className="w-4 h-4" />
        </Button>
        
        <div className="flex items-center gap-2 pl-2 border-l border-border">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-text-primary">{state.user.email}</p>
            <p className="text-xs text-text-secondary">{state.organization.subscriptionTier}</p>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar