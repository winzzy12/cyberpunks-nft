'use client'

import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'legendary' | 'epic' | 'rare' | 'common' | 'success' | 'danger' | 'warning' | 'info'
  size?: 'sm' | 'md'
  className?: string
}

const variants = {
  default: 'bg-white/[0.06] text-gray-300 border-white/[0.08]',
  legendary: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  epic: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  rare: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  common: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  success: 'bg-success-500/20 text-success-400 border-success-500/20',
  danger: 'bg-danger-500/20 text-danger-400 border-danger-500/20',
  warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20',
  info: 'bg-info-500/20 text-info-400 border-info-500/20',
}

export default function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium border rounded-full',
        variants[variant],
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        className
      )}
    >
      {children}
    </span>
  )
}
