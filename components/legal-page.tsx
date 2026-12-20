import type { ReactNode } from "react"
import { ArrowLeft } from "lucide-react"
import { Footer } from "./sections/footer"
import { LegalNav } from "./sections/legal-nav"

export type LegalSection = {
  id: string
  title: string
  content: ReactNode
}

type LegalPageProps = {
  title: string
  summary: string
  sections: LegalSection[]
}

export function LegalPage({ title, summary, sections }: LegalPageProps) {
  return (
    <>
      <LegalNav />
      <main className="legal-main">
        <header className="legal-hero section-pad">
          <a className="legal-back" href="/"><ArrowLeft aria-hidden="true" /> Back to Home</a>
          <p className="section-kicker"><span>BROWNTRAIL · LEGAL</span><span className="kicker-line" /></p>
          <h1>{title}</h1>
          <p className="legal-summary">{summary}</p>
          <p className="legal-updated">Last updated <time dateTime="2026-12-20">December 20, 2026</time></p>
        </header>
        <div className="legal-layout section-pad">
          <nav className="legal-toc" aria-label="On this page">
            <p>ON THIS PAGE</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="legal-content">
            {sections.map((section, index) => (
              <section className="legal-section" id={section.id} key={section.id}>
                <h2><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</h2>
                <div className="legal-section-copy">{section.content}</div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer homePath="/" />
    </>
  )
}
