import React, { useEffect, useState } from 'react'
import Card from '@/components/ui/card'

export default function Home() {
  const [blogs, setBlogs] = useState([])
  useEffect(() => {
    fetch('/blogs.json')
      .then((r) => r.json())
      .then(setBlogs)
      .catch(() => {})
  }, [])
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">RikPOS — Home</h1>
        <p className="text-sm text-muted-foreground">Blog &amp; update proyek</p>
      </header>
      <section className="space-y-4">
        {blogs.length === 0 && (
          <Card>
            <p className="text-sm text-muted-foreground">
              Tidak ada blog (atau file blogs.json tidak ditemukan).
            </p>
          </Card>
        )}
        {blogs.map((b) => (
          <Card key={b.id} className="space-y-2">
            <h3 className="text-lg font-semibold leading-tight tracking-tight">{b.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{b.summary}</p>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">{b.date}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}
