import React from 'react'
import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-teal-600 text-white hover:bg-teal-700',
  outline: 'border border-gray-200 text-gray-900 hover:bg-gray-50',
}

export function Button({ className, variant = 'default', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant] || variants.default,
        className
      )}
      {...props}
    />
  )
}
