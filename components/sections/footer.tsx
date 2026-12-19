import { Compass, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main"><div className="footer-brand-block"><a className="brand" href="#home"><span className="brand-mark"><Compass aria-hidden="true"/></span><span>browntrail<span className="brand-period">.</span></span></a><p>Better decisions.<br/>Better journeys.</p></div><div className="footer-nav"><div><span>EXPLORE</span><a href="#about">About</a><a href="#features">How it works</a><a href="#travellers">For travellers</a></div><div><span>WORK WITH US</span><a href="#agents">For travel agents</a><a href="#partners">Partnerships</a><a href="#faq">FAQ</a></div><div className="footer-contact"><span>CONTACT US</span><a className="footer-contact-link" href="mailto:contact@browntrail.com"><Mail aria-hidden="true"/>contact@browntrail.com</a><a className="footer-contact-link" href="tel:+911234567889"><Phone aria-hidden="true"/>+91 1234567889</a></div></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Browntrail. All rights reserved.</span><span>Thoughtfully, for the way you travel.</span><a href="#home">Back to top ↑</a></div>
    </footer>
  )
}
