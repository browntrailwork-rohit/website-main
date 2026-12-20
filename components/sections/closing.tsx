import { ArrowRight } from "lucide-react"
import { photo } from "./photo"

export function Closing() {
  return (
    <section className="closing" aria-labelledby="closing-title" data-reveal>
      <img src={photo("photo-1476514525535-07fb3b4ae5f1")} alt="A still alpine lake reflecting a mountain range at golden hour" loading="lazy"/>
      <div className="closing-overlay"/>
      <div className="closing-content"><span>THE JOURNEY IS YOURS</span><h2 id="closing-title">Better decisions.<br/><em>Better journeys.</em></h2><p>Discover a more considered approach to travel.</p><a className="button button-yellow" href="#contact">Let&apos;s get in touch <ArrowRight aria-hidden="true"/></a></div>
      <span className="closing-caption">GO A LITTLE FURTHER</span>
    </section>
  )
}
