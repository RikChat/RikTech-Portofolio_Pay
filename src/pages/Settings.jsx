import React from 'react'
import Card from '@/components/ui/card'

const rows = [
  ['Tema', 'Tampilan aplikasi'],
  ['Sinkronisasi', 'Data dan proyek'],
  ['Backup', 'Cadangan data aplikasi'],
]

export default function Settings() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Setelan</h2>
        <p className="text-sm text-muted-foreground">Pengaturan: tema, sinkronisasi, backup.</p>
      </header>
      <Card className="p-0">
        <ul className="divide-y">
          {rows.map(([judul, deskripsi]) => (
            <li key={judul} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium">{judul}</p>
                <p className="text-sm text-muted-foreground">{deskripsi}</p>
              </div>
              <span className="text-muted-foreground" aria-hidden="true">
                ›
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
