import { ArrowRight, Compass } from "lucide-react"

type PartnersProps = {
  onChooseInquiry: (value: string) => void
}

export function Partners({ onChooseInquiry }: PartnersProps) {
  return (
    <section className="partners section-pad" id="partners" data-reveal>
      <div className="section-kicker"><span>BETTER TOGETHER</span><span className="kicker-line" /></div>
      <div className="partners-layout"><div className="partners-copy"><h2>Better decisions<br/>create better<br/><span>bookings.</span></h2><p>We see a more informed travel journey as a shared opportunity — for travellers, travel professionals, and the partners who help make it happen.</p><a className="button button-yellow" href="#contact" onClick={() => onChooseInquiry("Business partnership")}>Partner with us <ArrowRight aria-hidden="true"/></a></div><div className="ecosystem"><div className="ecosystem-orbit orbit-one"/><div className="ecosystem-orbit orbit-two"/><div className="ecosystem-center"><span className="brand-mark"><Compass aria-hidden="true"/></span><strong>browntrail</strong></div><span className="ecosystem-label ecosystem-a">Hotels &amp; stays</span><span className="ecosystem-label ecosystem-b">Travel agencies</span><span className="ecosystem-label ecosystem-c">Local experiences</span><span className="ecosystem-label ecosystem-d">Destinations</span><small className="ecosystem-caption">A proposed partner ecosystem</small></div></div>
      <div className="roadmap"><div className="roadmap-intro"><span>THE ROAD AHEAD</span><p>Partner integrations are proposed and subject to agreement.</p></div><article><span>PHASE 01</span><h3>Tracked referrals</h3><p>Explore tracked affiliate links with approved booking partners.</p></article><article><span>PHASE 02</span><h3>Live partner data</h3><p>Consider pricing and availability through approved APIs.</p></article><article><span>PHASE 03</span><h3>Connected bookings</h3><p>Evaluate integrated booking through approved partners.</p></article></div>
    </section>
  )
}
