import { ArrowRight, Compass } from "lucide-react"
import { photo } from "./photo"

export function About() {
  return (
    <section className="intro section-pad" id="about">
      <div className="section-kicker"><span>THE BROWNTRAIL POINT OF VIEW</span><span className="kicker-line" /></div>
      <div className="intro-grid">
        <h2>Travel should be about the experience<span className="yellow-period">.</span><br /><span className="muted-heading">Not endless searching.</span></h2>
        <div className="intro-copy"><p>Planning a trip can mean switching between maps, booking sites, reviews, and a hundred recommendations. Browntrail brings the important decisions together — so you can discover more, stay smarter, and understand what you&apos;re paying for.</p><a className="text-link" href="#features">A better way to decide <ArrowRight aria-hidden="true" /></a></div>
      </div>
      <div className="intro-photo-wrap"><img src={photo("photo-1524492412937-b28074a5d7da", 1800)} alt="Travellers taking in the warm evening light at an Indian heritage landmark" loading="lazy" /><div className="intro-photo-caption"><span>MORE OF THE MOMENTS THAT MATTER</span><span>01 / 04</span></div><div className="mission-card"><span className="mission-mark"><Compass aria-hidden="true" /></span><span>Our mission</span><strong>Better decisions,<br />by design.</strong></div></div>
    </section>
  )
}
