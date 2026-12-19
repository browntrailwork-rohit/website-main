import { ArrowRight } from "lucide-react"
import { photo } from "./photo"

type TravellersProps = {
  onChooseInquiry: (value: string) => void
}

export function Travellers({ onChooseInquiry }: TravellersProps) {
  return (
    <section className="travellers section-pad" id="travellers">
      <div className="traveller-lead"><div className="section-kicker"><span>MADE FOR YOUR KIND OF TRIP</span></div><h2>Travel<br />your way<span className="yellow-period">.</span></h2><p>Every traveller is different. Your travel recommendations should be too.</p><a className="text-link" href="#contact" onClick={() => onChooseInquiry("Traveller inquiry")}>Start a conversation <ArrowRight aria-hidden="true"/></a></div>
      <div className="traveller-mosaic"><article className="traveller-image traveller-family"><img src={photo("photo-1478131143081-80f7f84ca84d", 1000)} alt="A family enjoying time together outdoors while travelling" loading="lazy"/><span>Room for everyone</span></article><article className="traveller-image traveller-solo"><img src={photo("photo-1534528741775-53994a69daeb", 800)} alt="A solo traveller enjoying a quiet moment on the road" loading="lazy"/><span>Go your own way</span></article><div className="traveller-quote"><span>THE BROWNTRAIL DIFFERENCE</span><strong>Less comparing.<br/>More being there.</strong><div className="benefit-chips"><span>Personal discovery</span><span>Smarter locations</span><span>Clearer prices</span><span>Flexible plans</span></div></div><article className="traveller-image traveller-couple"><img src={photo("photo-1522673607200-164d1b6ce486", 900)} alt="A couple sharing a moment on a scenic trip" loading="lazy"/><span>Find your together</span></article></div>
    </section>
  )
}
