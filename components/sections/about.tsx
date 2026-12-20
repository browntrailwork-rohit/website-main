import { ArrowRight, Compass } from "lucide-react"
import { photo } from "./photo"

export function About() {
  return (
    <section className="intro section-pad" id="about" data-reveal>
      <div className="section-kicker"><span>THE BROWNTRAIL POINT OF VIEW</span><span className="kicker-line" /></div>
      <div className="intro-grid">
        <h2>Travel should be about the experience<span className="yellow-period">.</span><br /><span className="muted-heading">Not endless searching.</span></h2>
        <div className="intro-copy"><p>Maps, reviews, and booking sites can turn planning into a search of its own. Browntrail brings the important choices together — what to see, where to stay, and what it may cost.</p><a className="text-link" href="#features">A better way to decide <ArrowRight aria-hidden="true" /></a></div>
      </div>
      <div className="intro-photo-wrap"><img src={photo("photo-1524492412937-b28074a5d7da")} alt="The Taj Mahal in warm evening light" loading="lazy" /><div className="intro-photo-caption"><span>A quieter moment in Agra</span></div><div className="mission-card"><span className="mission-mark"><Compass aria-hidden="true" /></span><span>Our mission</span><strong>Better decisions,<br />by design.</strong></div></div>
    </section>
  )
}
