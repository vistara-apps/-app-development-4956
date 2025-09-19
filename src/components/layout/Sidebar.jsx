import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { 
  Home, 
  FolderOpen, 
  ShoppingBag, 
  Settings, 
  ChevronLeft,
  Sparkles,
  Eye,
  Code,
  Shield
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Projects', href: '/projects', icon: FolderOpen },
  { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  { name: 'Settings', href: '/settings', icon: Settings },
]

const features = [
  { name: 'AI Audit', icon: Sparkles },
  { name: 'AR Preview', icon: Eye },
  { name: 'Code Export', icon: Code },
  { name: 'Compliance', icon: Shield },
]

function Sidebar() {
  const { state, dispatch } = useApp()
  const location = useLocation()

  return (
    <div className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-surface border-r border-border transition-all duration-300 z-40 ${
      state.sidebarCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!state.sidebarCollapsed && (
            <h2 className="text-sm font-semibold text-text-secondary">Navigation</h2>
          )}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            className="p-1 rounded-md hover:bg-background transition-colors"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${
              state.sidebarCollapsed ? 'rotate-180' : ''
            }`} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-background'
                } ${state.sidebarCollapsed ? 'justify-center' : ''}`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!state.sidebarCollapsed && <span>{item.name}</span>}
              </Link>
            )
          })}

          {!state.sidebarCollapsed && (
            <>
              <div className="pt-6 pb-2">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Features
                </h3>
              </div>
              {features.map((feature) => (
                <button
                  key={feature.name}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-background transition-colors"
                >
                  <feature.icon className="w-5 h-5 flex-shrink-0" />
                  <span>{feature.name}</span>
                </button>
              ))}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-border">
          {!state.sidebarCollapsed && (
            <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white">
              <h4 className="font-semibold text-sm">Upgrade to Agency</h4>
              <p className="text-xs mt-1 opacity-90">
                Unlock advanced features and unlimited projects
              </p>
              <button className="mt-2 bg-white text-primary px-3 py-1 rounded text-xs font-medium">
                Upgrade Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sidebar