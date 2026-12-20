const photos: Record<string, string> = {
  "photo-1524492412937-b28074a5d7da": "/images/india-heritage.webp",
  "photo-1518509562904-e7ef99cdcc86": "/images/island-experience.webp",
  "photo-1571896349842-33c89424de2d": "/images/boutique-stay.webp",
  "photo-1530789253388-582c481c54b0": "/images/island-journey.webp",
  "photo-1478131143081-80f7f84ca84d": "/images/travelling-together.webp",
  "photo-1500530855697-b586d89ba3ee": "/images/solo-journey.webp",
  "photo-1522673607200-164d1b6ce486": "/images/shared-moments.webp",
  "photo-1521737711867-e3b97375f902": "/images/travel-professionals.webp",
  "photo-1476514525535-07fb3b4ae5f1": "/images/alpine-lake.webp",
  "photo-1464822759023-fed622ff2c3b": "/images/mountain-path.webp",
}

export const photo = (id: string) => {
  const image = photos[id]
  if (!image) throw new Error(`No local image is configured for ${id}`)
  return image
}
