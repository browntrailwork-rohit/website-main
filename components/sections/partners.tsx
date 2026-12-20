import { useEffect, useRef, useState } from "react"
import { ArrowRight, BedDouble, Building2, Compass, MapPin, Sparkles } from "lucide-react"

type PartnersProps = {
  onChooseInquiry: (value: string) => void
}

export function Partners({ onChooseInquiry }: PartnersProps) {
  const ecosystemRef = useRef<HTMLDivElement>(null)
  const [ecosystemActive, setEcosystemActive] = useState(false)

  useEffect(() => {
    const ecosystem = ecosystemRef.current
    if (!ecosystem) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEcosystemActive(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setEcosystemActive(entry.isIntersecting)
    }, { threshold: 0.2 })

    observer.observe(ecosystem)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="partners section-pad" id="partners" data-reveal>
      <div className="section-kicker"><span>BETTER TOGETHER</span><span className="kicker-line" /></div>
      <div className="partners-layout"><div className="partners-copy"><h2>Travel, made<br/>better <span>together.</span></h2><p>We see a more informed journey as a shared opportunity for travel agencies, stays, experiences, and destinations.</p><a className="button button-yellow" href="#contact" onClick={() => onChooseInquiry("Business partnership")}>Partner with us <ArrowRight aria-hidden="true"/></a></div><div ref={ecosystemRef} className={`ecosystem${ecosystemActive ? " is-active" : ""}`} aria-label="A proposed Browntrail partner ecosystem">
        <svg className="ecosystem-svg" viewBox="0 0 600 440" aria-hidden="true">
          <ellipse className="ecosystem-orbit ecosystem-orbit-outer" cx="300" cy="220" rx="194" ry="176" />
          <ellipse className="ecosystem-orbit ecosystem-orbit-inner" cx="300" cy="220" rx="132" ry="120" />
          <path className="ecosystem-connection connection--north" d="M300 153 C300 123 300 92 300 61" />
          <path className="ecosystem-connection connection--east" d="M368 220 C405 220 445 220 482 220" />
          <path className="ecosystem-connection connection--south" d="M300 287 C300 317 300 348 300 379" />
          <path className="ecosystem-connection connection--west" d="M232 220 C195 220 155 220 118 220" />
          <circle className="ecosystem-particle particle--north" cx="300" cy="153" r="3" />
          <circle className="ecosystem-particle particle--east" cx="368" cy="220" r="3" />
          <circle className="ecosystem-particle particle--south" cx="300" cy="287" r="3" />
          <circle className="ecosystem-particle particle--west" cx="232" cy="220" r="3" />
          <circle className="ecosystem-orbit-dot orbit-dot-outer" cx="300" cy="44" r="3.5" />
          <circle className="ecosystem-orbit-dot orbit-dot-inner" cx="300" cy="100" r="2.5" />
        </svg>
        <div className="ecosystem-glow" aria-hidden="true" />
        <div className="ecosystem-center"><span className="ecosystem-pulse pulse-one" /><span className="ecosystem-pulse pulse-two" /><span className="brand-mark"><Compass aria-hidden="true"/></span><strong>browntrail</strong></div>
        <div className="ecosystem-node ecosystem-node-north"><span className="ecosystem-node-content"><BedDouble aria-hidden="true" /><span>Hotels &amp; stays</span></span></div>
        <div className="ecosystem-node ecosystem-node-east"><span className="ecosystem-node-content"><Building2 aria-hidden="true" /><span>Travel agencies</span></span></div>
        <div className="ecosystem-node ecosystem-node-south"><span className="ecosystem-node-content"><Sparkles aria-hidden="true" /><span>Local experiences</span></span></div>
        <div className="ecosystem-node ecosystem-node-west"><span className="ecosystem-node-content"><MapPin aria-hidden="true" /><span>Destinations</span></span></div>
        <small className="ecosystem-caption">A proposed partner ecosystem</small>
      </div></div>
      <div className="roadmap"><div className="roadmap-intro"><span>THE ROAD AHEAD</span><p>Ideas only; integrations depend on agreement.</p></div><article><span>PHASE 01</span><h3>Tracked referrals</h3><p>Explore referrals with approved booking partners.</p></article><article><span>PHASE 02</span><h3>Live partner data</h3><p>Consider pricing and availability through APIs.</p></article><article><span>PHASE 03</span><h3>Connected bookings</h3><p>Evaluate booking with approved partners.</p></article></div>
    </section>
  )
}
