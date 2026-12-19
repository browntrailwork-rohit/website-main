import { ArrowDownRight } from "lucide-react"
import { photo } from "./photo"

const destinations = [
  { name: "Bangkok", country: "Thailand", image: "photo-1508009603885-50cf7c579365", className: "destination-bangkok" },
  { name: "Phuket", country: "Thailand", image: "photo-1530789253388-582c481c54b0", className: "destination-phuket" },
  { name: "Chiang Mai", country: "Thailand", image: "photo-1519451241324-20b4ea2c4220", className: "destination-chiang" },
  { name: "Goa", country: "India", image: "photo-1512343879784-a960bf40e7f2", className: "destination-goa" },
  { name: "Jaipur", country: "India", image: "photo-1599661046827-dacff0c0f09a", className: "destination-jaipur" },
  { name: "Manali", country: "India", image: "photo-1626621341517-bbf3d9990a23", className: "destination-manali" },
  { name: "Coorg", country: "India", image: "photo-1511497584788-876760111969", className: "destination-coorg" },
  { name: "Gangtok", country: "India", image: "photo-1544735716-392fe2489ffa", className: "destination-gangtok" },
]

export function Destinations() {
  return (
    <section className="destinations section-pad" aria-labelledby="destinations-title">
      <div className="section-kicker"><span>A LITTLE INSPIRATION</span><span className="kicker-line" /></div>
      <div className="section-heading-row"><h2 id="destinations-title">The world is<br />waiting<span className="yellow-period">.</span></h2><p>From tropical escapes to vibrant cities and quieter mountain air, every journey starts somewhere.</p></div>
      <div className="destination-grid">{destinations.map((place) => <article className={`destination-tile ${place.className}`} key={place.name}><img src={photo(place.image, 900)} alt={`${place.name}, ${place.country}`} loading="lazy"/><div className="destination-shade"/><div className="destination-caption"><span>{place.country}</span><h3>{place.name}</h3></div><span className="destination-arrow"><ArrowDownRight aria-hidden="true"/></span></article>)}</div>
    </section>
  )
}
