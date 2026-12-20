"use client"

import { useState } from "react"
import { SiteNav } from "./site-nav"

export function LegalNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <SiteNav
      menuOpen={menuOpen}
      activeSection=""
      scrolled
      homePath="/"
      onToggleMenu={() => setMenuOpen((open) => !open)}
      onCloseMenu={() => setMenuOpen(false)}
    />
  )
}
