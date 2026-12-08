"use client"

import { useEffect, useRef, useState } from "react"

// Site-wide fixed background: one photo at a time. When the reader scrolls to a
// new part of the page, it crossfades to a new random photo — but each photo is
// held for at least MIN_HOLD_MS so the change never feels aggressive.
// Starts on the studio portrait.
const MIN_HOLD_MS = 30_000
const IMAGES = [
  "/story/studio.jpg",
  "/story/band-2.jpg",
  "/story/streetlight.jpg",
  "/story/services-header.jpg",
  "/story/hero-1.jpg",
  "/story/hero-2.jpg",
  "/story/hero-3.jpg",
]

export function BackgroundRotator() {
  const [current, setCurrent] = useState(0)
  const lastPage = useRef(0)
  const lastSwitch = useRef(0)

  useEffect(() => {
    lastSwitch.current = Date.now()
    const onScroll = () => {
      const page = Math.floor(window.scrollY / Math.max(1, window.innerHeight))
      if (page === lastPage.current) return
      lastPage.current = page
      // Hold each photo for at least MIN_HOLD_MS before fading to the next.
      if (Date.now() - lastSwitch.current < MIN_HOLD_MS) return
      lastSwitch.current = Date.now()
      setCurrent((prev) => {
        // Pick a random photo that isn't the one already showing.
        let next = Math.floor(Math.random() * IMAGES.length)
        if (next === prev) next = (next + 1) % IMAGES.length
        return next
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {IMAGES.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="absolute inset-0 bg-background/75" />
    </div>
  )
}
