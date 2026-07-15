import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline'

interface ButtonProps {
  variant?: ButtonVariant
  children: ReactNode
  href?: string
  onClick?: () => void
  download?: boolean | string
  className?: string
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent-blue hover:bg-blue-600 text-white shadow-glow',
  secondary: 'bg-bg-tertiary hover:bg-bg-secondary text-text-primary border border-text-muted',
  outline: 'bg-transparent hover:bg-bg-tertiary text-accent-blue border border-accent-blue/50',
}

export default function Button({ variant = 'primary', children, href, onClick, download, className = '' }: ButtonProps) {
  const classes = `inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-colors ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={classes}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
    >
      {children}
    </motion.button>
  )
}
