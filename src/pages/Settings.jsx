import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { User, Bell, Shield, CreditCard, Palette, Globe } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

function Settings() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'integrations', name: 'Integrations', icon: Globe },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue={state.user.email}
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Role
                  </label>
                  <select className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="designer">Designer</option>
                    <option value="developer">Developer</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    defaultValue={state.organization.name}
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { name: 'AI Analysis Complete', desc: 'Get notified when AI audits finish' },
                  { name: 'Project Updates', desc: 'Notifications about project changes' },
                  { name: 'Team Invitations', desc: 'When someone invites you to collaborate' },
                  { name: 'Marketplace Updates', desc: 'New items and features in marketplace' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-background rounded-md">
                    <div>
                      <div className="font-medium text-text-primary">{item.name}</div>
                      <div className="text-sm text-text-secondary">{item.desc}</div>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Current Plan</h3>
              <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-semibold">{state.organization.subscriptionTier.toUpperCase()} Plan</h4>
                    <p className="text-white/90">$49/month • Billed monthly</p>
                  </div>
                  <Badge variant="default" className="bg-white/20 text-white border-white/30">
                    Active
                  </Badge>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-text-primary mb-4">Usage This Month</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-background rounded-md">
                  <div className="text-2xl font-bold text-text-primary">24</div>
                  <div className="text-sm text-text-secondary">AI Audits</div>
                  <div className="text-xs text-accent">Unlimited</div>
                </div>
                <div className="p-4 bg-background rounded-md">
                  <div className="text-2xl font-bold text-text-primary">12</div>
                  <div className="text-sm text-text-secondary">Code Exports</div>
                  <div className="text-xs text-accent">Unlimited</div>
                </div>
                <div className="p-4 bg-background rounded-md">
                  <div className="text-2xl font-bold text-text-primary">8</div>
                  <div className="text-sm text-text-secondary">Team Members</div>
                  <div className="text-xs text-accent">Up to 10</div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {tabs.find(t => t.id === activeTab)?.name} Settings
            </h3>
            <p className="text-text-secondary">
              Settings for this section are coming soon.
            </p>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-background'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-surface rounded-lg border border-border p-6">
            {renderTabContent()}
            
            <div className="flex gap-3 pt-6 border-t border-border mt-6">
              <Button>Save Changes</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings