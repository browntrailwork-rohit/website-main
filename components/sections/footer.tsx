import { ArrowUp, Compass, Mail, Phone } from "lucide-react"

type FooterProps = {
  homePath?: string
}

export function Footer({ homePath = "" }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-block"><a className="brand" href={`${homePath}#home`}><span className="brand-mark"><Compass aria-hidden="true"/></span><span>browntrail<span className="brand-period">.</span></span></a><p>Better decisions.<br/>Better journeys.</p></div>
        <div className="footer-nav">
          <div><span>EXPLORE</span><a href={`${homePath}#about`}>About</a><a href={`${homePath}#features`}>How it works</a><a href={`${homePath}#travellers`}>For travellers</a></div>
          <div><span>WORK WITH US</span><a href={`${homePath}#agents`}>For travel agents</a><a href={`${homePath}#partners`}>Partnerships</a><a href={`${homePath}#faq`}>FAQ</a></div>
          <div className="footer-contact">
            <span>CONTACT US</span>
            <a className="footer-contact-link" href="mailto:contact@browntrail.com"><Mail aria-hidden="true"/>contact@browntrail.com</a>
            <a className="footer-contact-link" href="tel:+911234567889"><Phone aria-hidden="true"/>+91 1234567889</a>
            <a href={`${homePath}#contact`}>Send an inquiry</a>
          </div>
        </div>
      </div>
      <a className="footer-wordmark" href={`${homePath}#home`} aria-label="Browntrail home">browntrail<span>.</span></a>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Browntrail. All rights reserved.</span>
        <nav className="footer-legal-links" aria-label="Legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms &amp; Conditions</a>
        </nav>
        <a className="footer-top-link" href={`${homePath}#home`}><ArrowUp aria-hidden="true" /><span>Back to top</span></a>
      </div>
    </footer>
  )
}
