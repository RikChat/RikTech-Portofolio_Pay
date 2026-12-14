import React from 'react'

export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ' +
        className
      }
      {...props}
    >
      {children}
    </button>
  )
}
