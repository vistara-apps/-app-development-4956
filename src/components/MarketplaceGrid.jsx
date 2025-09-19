import React from 'react'
import { ShoppingCart, Star, Download } from 'lucide-react'
import Button from './ui/Button'
import Badge from './ui/Badge'

function MarketplaceGrid({ items }) {
  const categories = ['All', 'Fintech', 'E-commerce', 'Templates', 'Components']

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={category === 'All' ? 'primary' : 'outline'}
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.itemId}
            className="bg-surface rounded-lg border border-border p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary mb-1">
                  {item.name}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2">
                  {item.description}
                </p>
              </div>
              <Badge variant="default">
                {item.category}
              </Badge>
            </div>

            {/* Preview Area */}
            <div className="w-full h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-md mb-4 flex items-center justify-center">
              <div className="text-4xl">
                {item.type === 'component' ? '🧩' : '📱'}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span>4.8</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                <span>1.2k downloads</span>
              </div>
            </div>

            {/* Price & Action */}
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold text-text-primary">
                {item.price}
              </div>
              <Button size="sm" className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarketplaceGrid