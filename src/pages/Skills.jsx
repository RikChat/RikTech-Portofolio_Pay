import React from 'react'
import Card from '@/components/ui/card'

export default function Skills() {
  const skills = [
    'React (front-end)',
    'TypeScript (opsional)',
    'Firebase (Realtime DB, Storage)',
    'Node.js',
    'Express',
    'SQL/NoSQL',
    'HTML/CSS',
    'Tailwind',
  ]
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
        <p className="text-sm text-muted-foreground">Teknologi yang dikuasai.</p>
      </header>
      <Card>
        <ul className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <li
              key={s}
              className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
