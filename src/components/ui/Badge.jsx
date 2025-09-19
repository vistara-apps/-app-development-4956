import React from 'react'

const badgeVariants = {
  ok: 'bg-accent/20 text-accent border-accent/30',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  error: 'bg-destructive/20 text-destructive border-destructive/30',
  default: 'bg-background text-text-secondary border-border',
}

function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span className={`
      inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border
      ${badgeVariants[variant]} ${className}
    `}>
      {children}
    </span>
  )
}

export default Badge