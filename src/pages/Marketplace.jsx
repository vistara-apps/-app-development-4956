import React from 'react'
import { useApp } from '../context/AppContext'
import { Search, TrendingUp, Star } from 'lucide-react'
import MarketplaceGrid from '../components/MarketplaceGrid'
import Badge from '../components/ui/Badge'

function Marketplace() {
  const { state } = useApp()

  const featuredItems = [
    {
      itemId: 'featured_1',
      name: 'Complete Banking UI Kit',
      description: 'Professional banking interface with 50+ screens',
      type: 'template',
      price: '$149',
      creatorId: 'featured_creator',
      category: 'fintech'
    },
    {
      itemId: 'featured_2',
      name: 'Payment Components Pro',
      description: 'Advanced payment flow components with animations',
      type: 'component',
      price: '$49',
      creatorId: 'featured_creator',
      category: 'fintech'
    }
  ]

  const trendingCategories = [
    { name: 'Fintech', count: 24, trend: '+12%' },
    { name: 'E-commerce', count: 18, trend: '+8%' },
    { name: 'Healthcare', count: 12, trend: '+15%' },
    { name: 'Education', count: 9, trend: '+5%' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">Design Marketplace</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Discover premium design components, templates, and 3D assets created by the community. 
          Accelerate your design process with production-ready resources.
        </p>
      </div>

      {/* Search and Featured */}
      <div className="relative mb-8">
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search components, templates..."
            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
          />
        </div>

        {/* Featured Banner */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center lg:text-left">
              <Badge variant="default" className="bg-white/20 text-white border-white/30 mb-4">
                Featured Collection
              </Badge>
              <h2 className="text-2xl font-bold mb-2">Fintech Design System 2024</h2>
              <p className="text-white/90 mb-4">
                Complete design system with 100+ components, built for modern financial applications. 
                Includes mobile and web variants.
              </p>
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-300 fill-current" />
                  <span className="text-white/90">4.9 (127 reviews)</span>
                </div>
                <span className="text-2xl font-bold">$299</span>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-4xl">💳</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Categories */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">Trending Categories</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingCategories.map((category, index) => (
            <div key={index} className="bg-surface rounded-lg border border-border p-4 hover:shadow-md transition-all cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-text-primary">{category.name}</h3>
                <Badge variant="ok">{category.trend}</Badge>
              </div>
              <p className="text-text-secondary text-sm">{category.count} items</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Items */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Featured Items</h2>
        <MarketplaceGrid items={featuredItems} />
      </div>

      {/* All Items */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Browse All</h2>
        <MarketplaceGrid items={state.marketplaceItems} />
      </div>
    </div>
  )
}

export default Marketplace