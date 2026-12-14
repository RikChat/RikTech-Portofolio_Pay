import React from 'react'
import Card from '@/components/ui/card'

const rows = [
  ['Nama', '[Nama Anda]'],
  ['Versi Aplikasi', '1.0.0'],
  ['Portfolio', 'Tambahkan link dan deskripsi proyek Anda di sini.'],
  ['Pengaturan', 'Pengaturan aplikasi ada di menu Setelan.'],
]

export default function Info() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Info &amp; Portfolio</h2>
        <p className="text-sm text-muted-foreground">Tentang aplikasi dan pemiliknya.</p>
      </header>
      <Card className="p-0">
        <dl className="divide-y">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[130px_1fr] gap-3 px-5 py-4">
              <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
              <dd className="text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  )
}
