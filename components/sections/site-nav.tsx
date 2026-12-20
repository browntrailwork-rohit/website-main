import { ArrowRight, Compass, Menu, X } from "lucide-react"

type SiteNavProps = {
  menuOpen: boolean
  activeSection: string
  scrolled: boolean
  homePath?: string
  onToggleMenu: () => void
  onCloseMenu: () => void
}

const navItems = [
  ["About", "about"],
  ["How it works", "how-it-works"],
  ["For travellers", "travellers"],
  ["For agents", "agents"],
  ["Partners", "partners"],
]

export function SiteNav({ menuOpen, activeSection, scrolled, homePath = "", onToggleMenu, onCloseMenu }: SiteNavProps) {
  return (
    <nav className={`site-nav${scrolled ? " site-nav-scrolled" : ""}`} aria-label="Main navigation">
      <a className="brand" href={`${homePath}#home`} aria-label="Browntrail home" onClick={onCloseMenu}>
        <span className="brand-mark"><Compass aria-hidden="true" /></span><span>browntrail<span className="brand-period">.</span></span>
      </a>
      <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        {navItems.map(([label, id]) => <a key={id} className={activeSection === id ? "nav-active" : ""} href={`${homePath}#${id}`} onClick={onCloseMenu}>{label}</a>)}
        <a className="nav-mobile-contact" href={`${homePath}#contact`} onClick={onCloseMenu}>Get in touch <ArrowRight aria-hidden="true" /></a>
      </div>
      <a className="nav-cta" href={`${homePath}#contact`}>Get in touch <ArrowRight aria-hidden="true" /></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={onToggleMenu}>{menuOpen ? <X /> : <Menu />}</button>
    </nav>
  )
}
