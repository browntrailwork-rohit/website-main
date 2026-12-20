export function ChiangMaiMap() {
  return (
    <div className="stay-map" role="region" aria-label="Map demonstration of Chiang Mai Old City, Thailand">
      <img
        className="stay-map-image"
        src="/images/old-town-map.webp"
        alt="OpenStreetMap view of Chiang Mai Old City with streets, buildings, parks, and landmarks."
        width="1800"
        height="1550"
        loading="lazy"
        decoding="async"
      />
      <div className="map-label">
        <small>YOUR RECOMMENDED AREA</small>
        <strong>Old Town</strong>
        <span>Close to what you love</span>
        <em>Demonstration</em>
      </div>
      <a
        className="map-attribution"
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
        aria-label="Map data from OpenStreetMap contributors, available under ODbL 1.0"
      >
        © OpenStreetMap contributors · ODbL 1.0
      </a>
    </div>
  )
}
