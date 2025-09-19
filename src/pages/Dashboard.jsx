import React from 'react'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Users, Zap, Eye, Code } from 'lucide-react'
import Button from '../components/ui/Button'
import ProjectCard from '../components/ProjectCard'
import Badge from '../components/ui/Badge'

function Dashboard() {
  const { state } = useApp()

  const stats = [
    { label: 'Active Projects', value: state.projects.length, icon: TrendingUp, color: 'text-primary' },
    { label: 'Team Members', value: '8', icon: Users, color: 'text-accent' },
    { label: 'AI Audits', value: '24', icon: Zap, color: 'text-yellow-600' },
    { label: 'Code Exports', value: '12', icon: Code, color: 'text-purple-600' },
  ]

  const recentActivity = [
    { action: 'AI Audit completed', project: 'Banking App Redesign', time: '2 hours ago' },
    { action: 'Code exported', project: 'E-commerce Dashboard', time: '4 hours ago' },
    { action: 'AR preview created', project: 'Banking App Redesign', time: '1 day ago' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Welcome back! Here's what's happening with your design projects.
          </p>
        </div>
        <Link to="/projects">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full bg-background ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Recent Projects</h2>
          <Link to="/projects" className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {state.projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.projectId} project={project} />
          ))}
        </div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-surface rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-text-primary font-medium">{activity.action}</p>
                  <p className="text-sm text-text-secondary">{activity.project}</p>
                  <p className="text-xs text-text-secondary mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-surface rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Zap className="w-4 h-4 mr-3" />
              Run AI Audit on Recent Design
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Eye className="w-4 h-4 mr-3" />
              Open AR Preview
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Code className="w-4 h-4 mr-3" />
              Export Latest Code
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Plus className="w-4 h-4 mr-3" />
              Browse Marketplace
            </Button>
          </div>
        </div>
      </div>

      {/* Feature Highlight */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <Badge variant="default" className="bg-white/20 text-white border-white/30 mb-4">
              New Feature
            </Badge>
            <h3 className="text-2xl font-bold mb-2">AI-Powered Component Library</h3>
            <p className="text-white/90 mb-4">
              Automatically generate reusable components from your designs with our new AI engine. 
              Save time and maintain consistency across your projects.
            </p>
            <Button variant="secondary">
              Learn More
            </Button>
          </div>
          <div className="flex-shrink-0">
            <div className="w-32 h-32 bg-white/20 rounded-lg flex items-center justify-center">
              <Zap className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard