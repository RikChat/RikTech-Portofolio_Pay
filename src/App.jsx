import React, { useState } from 'react'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Jasa from './pages/Jasa'
import Skills from './pages/Skills'
import Info from './pages/Info'
import Settings from './pages/Settings'
import { BottomNav, Container } from './components/ui'

export default function App() {
  const [route, setRoute] = useState('home')
  return (
    <div className="min-h-screen bg-background pb-24 text-foreground">
      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center gap-3 px-4 sm:px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            R
          </span>
          <span className="text-base font-semibold tracking-tight">RikPOS</span>
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            Portfolio &amp; Pay
          </span>
        </div>
      </header>
      <Container>
        {route === 'home' && <Home />}
        {route === 'projects' && <Projects />}
        {route === 'jasa' && <Jasa />}
        {route === 'skills' && <Skills />}
        {route === 'info' && <Info />}
        {route === 'settings' && <Settings />}
      </Container>
      <BottomNav route={route} setRoute={setRoute} />
    </div>
  )
}
