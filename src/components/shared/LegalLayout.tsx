import { useEffect, type ReactNode } from 'react'
import Hamburger from '../layout/Hamburger'
import TopNav from '../layout/TopNav'
import Footer from '../layout/Footer'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useLenis } from '../../hooks/useLenis'

interface LegalLayoutProps {
  eyebrow: string
  title: string
  docTitle: string
  updated: string
  children: ReactNode
}

/** Shared shell for the Privacy Policy and Terms & Conditions pages. */
export default function LegalLayout({ eyebrow, title, docTitle, updated, children }: LegalLayoutProps) {
  useLenis()
  useScrollReveal()

  useEffect(() => {
    document.title = docTitle
  }, [docTitle])

  return (
    <div className="inner-page">
      <Hamburger forceDark />
      <TopNav />

      <main>
        <section className="page-hero">
          <div className="page-hero__inner container">
            <span className="eyebrow reveal">{eyebrow}</span>
            <h1 className="page-hero__title reveal" data-delay="0.08">{title}</h1>
            <p className="page-hero__sub reveal" data-delay="0.16">Last updated: {updated}</p>
          </div>
        </section>

        <section className="legal">
          <div className="legal__inner container">{children}</div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
