import React from 'react'
import Card from '@/components/ui/card'

const layanan = [
  ['Pembuatan Web', 'Website dan aplikasi web modern, cepat, dan responsif.'],
  ['Integrasi API', 'Menghubungkan aplikasi dengan layanan dan pembayaran pihak ketiga.'],
  ['Konsultasi', 'Diskusi kebutuhan, arsitektur, dan rencana pengembangan proyek.'],
]

export default function Jasa() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Jasa</h2>
        <p className="text-sm text-muted-foreground">Daftar layanan yang tersedia.</p>
      </header>
      <section className="grid gap-4 sm:grid-cols-2">
        {layanan.map(([judul, deskripsi]) => (
          <Card key={judul} className="space-y-2">
            <h3 className="text-base font-semibold tracking-tight">{judul}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{deskripsi}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}
