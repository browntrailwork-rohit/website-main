import { ArrowRight, Check } from "lucide-react"
import { photo } from "./photo"

type AgentsProps = {
  onChooseInquiry: (value: string) => void
}

export function Agents({ onChooseInquiry }: AgentsProps) {
  return (
    <section className="agents section-pad" id="agents" data-reveal>
      <div className="agent-image"><img src={photo("photo-1521737711867-e3b97375f902")} alt="A traveller tracing a route on a map beside a camera and passport" loading="lazy"/></div>
      <div className="agent-copy"><div className="section-kicker"><span>FOR TRAVEL PROFESSIONALS</span></div><h2>Your expertise.<br/><span>Supercharged.</span></h2><p className="agent-subhead">From the first conversation to a considered proposal.</p><p>Keep your knowledge and relationships at the heart of every plan.</p><div className="agent-capabilities"><span><Check aria-hidden="true"/> Client preferences, captured</span><span><Check aria-hidden="true"/> Agency-owned DMC rates</span><span><Check aria-hidden="true"/> Your net rates and markups</span><span><Check aria-hidden="true"/> Day-by-day proposals</span><span><Check aria-hidden="true"/> Client change requests</span><span><Check aria-hidden="true"/> Agent review before sharing</span></div><p className="agent-disclaimer">Your internal agency margins stay separate from client-facing prices. Agent workspace shown as a concept only.</p><div className="agent-actions"><a className="button button-dark" href="#contact" onClick={() => onChooseInquiry("Travel agent demo")}>Request a demo <ArrowRight aria-hidden="true"/></a><a className="agent-secondary" href="#contact" onClick={() => onChooseInquiry("Travel agent demo")}>Contact our team</a></div></div>
    </section>
  )
}
