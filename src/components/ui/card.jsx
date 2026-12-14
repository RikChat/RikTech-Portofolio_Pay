import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={'rounded-lg border bg-card p-5 text-card-foreground shadow-sm ' + className}>
      {children}
    </div>
  )
}
