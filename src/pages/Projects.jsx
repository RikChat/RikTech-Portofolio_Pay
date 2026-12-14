import React, { useState, useRef, useEffect } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import { verifyVipCode, uploadProjectFile, createVipCode } from '@/firebase'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const inputClass =
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'

export default function Projects() {
  const [accessGranted, setAccessGranted] = useState(false)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')
  const scannerRef = useRef(null)
  const fileRef = useRef()

  useEffect(() => {
    // cleanup scanner on unmount
    return () => {
      if (scannerRef.current && scannerRef.current.clear) scannerRef.current.clear()
    }
  }, [])

  const startScanner = () => {
    setError('')
    const scanner = new Html5QrcodeScanner('reader', { fps: 10, qrbox: 250 }, false)
    scanner.render(
      async (decodedText, decodedResult) => {
        scanner.clear()
        setChecking(true)
        const ok = await verifyVipCode(decodedText)
        setChecking(false)
        if (ok) {
          setAccessGranted(true)
        } else {
          setError('Kode VIP tidak ditemukan. Silakan bayar atau hubungi admin.')
        }
      },
      (error) => {
        /* ignore scan errors */
      }
    )
    scannerRef.current = scanner
  }

  const manualCheck = async () => {
    const v = document.getElementById('code').value
    setChecking(true)
    const ok = await verifyVipCode(v)
    setChecking(false)
    if (ok) setAccessGranted(true)
    else setError('Kode tidak valid')
  }

  const upload = async () => {
    const f = fileRef.current.files[0]
    if (!f) return alert('Pilih file terlebih dahulu.')
    const url = await uploadProjectFile('projects', f)
    alert('File diupload. URL: ' + url)
  }

  // simulate payment: in production, call server to create transaction and then create vip code in DB after success
  const simulatePaymentAndCreateVip = async () => {
    const newCode = 'VIP-' + Date.now()
    await createVipCode(newCode, { amount: 25000, note: 'simulated' })
    alert('Pembayaran simulasi berhasil. Kode VIP: ' + newCode + '\nGunakan kode ini untuk scan.')
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
        <p className="text-sm text-muted-foreground">Area proyek khusus pemegang kode VIP.</p>
      </header>

      {!accessGranted && (
        <Card className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Untuk membuka Projects, scan barcode (barcode berfungsi sebagai password). Jika tidak
            punya, lakukan pembayaran VIP (20k-30k) untuk menerima kode.
          </p>
          <div id="reader" className="w-full overflow-hidden rounded-lg"></div>
          <Button onClick={startScanner} className="w-full sm:w-auto">
            Mulai Scan Barcode
          </Button>

          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              atau
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-2">
            <label htmlFor="code" className="text-sm font-medium">
              Masukkan kode manual
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input id="code" placeholder="Masukkan kode VIP" className={inputClass} />
              <Button onClick={manualCheck}>Cek Kode</Button>
            </div>
            {checking && <p className="text-sm text-muted-foreground">Memeriksa...</p>}
            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              atau
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Lakukan pembayaran</p>
            <Button onClick={simulatePaymentAndCreateVip}>Bayar (Simulasi) 25k</Button>
          </div>
        </Card>
      )}

      {accessGranted && (
        <Card className="space-y-5">
          <p className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">
            Akses Projects diberikan. Upload source code:
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input type="file" ref={fileRef} className={inputClass} />
            <Button onClick={upload}>Upload ke Firebase Storage</Button>
          </div>
          <section className="space-y-2">
            <h3 className="text-lg font-semibold tracking-tight">Daftar Projek (Realtime)</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Proyek yang diupload akan muncul di sini setelah Anda mengimplementasikan listener
              Realtime DB (sudah disiapkan di firebase helper saat upload).
            </p>
          </section>
        </Card>
      )}
    </div>
  )
}
