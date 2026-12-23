import type { ReactNode } from 'react'
import { Navbar } from './navbar'
import { Footer } from './footer'
import { FloatingButtons } from './floating-buttons'
import { Contact } from './contact'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-20 lg:pt-24">
        {children}
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
