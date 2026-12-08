"use client"

import { useState, useEffect, useRef } from "react"
import { Music, Youtube, Instagram, Disc3 } from "lucide-react"

// Same destinations as the footer's Listen & Follow links.
const socialLinks = [
  { icon: Disc3, label: "Bandcamp", href: "https://webster-winds.bandcamp.com" },
  { icon: Music, label: "Apple Music", href: "https://music.apple.com/us/artist/michael-webster/1718881818" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@michaelwebster3232" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/webster_winds" },
]

// Hero rotation: replace these three files in public/story/ with photos of Michael Webster.
// `position` is the CSS object-position focal point — where Michael is in the frame —
// so the full-screen crop keeps him in view at every screen size.
const carouselImages = [
  { src: "/story/hero-1.jpg", position: "15% 35%" }, // live shot, Michael on the left
  { src: "/story/hero-2.jpg", position: "30% 45%" }, // under the overpass, face mid-left
  { src: "/story/hero-3.jpg", position: "32% 28%" }, // crosswalk pole, head near top of frame
  { src: "/story/studio.jpg", position: "55% 32%" }, // studio portrait, face upper right of center
  { src: "/story/streetlight.jpg", position: "40% 62%" }, // Streetlight Records, Michael lower left
  { src: "/story/services-header.jpg", position: "45% 38%" }, // seated at the train fence
]

export function Intro() {
  const [currentImage, setCurrentImage] = useState(0)
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return
      const scrolled = window.pageYOffset
      const rate = scrolled * -0.3
      parallaxRef.current.style.transform = `translate3d(0, ${rate}px, 0)`
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden">
      {/* Background Parallax */}
      <div ref={parallaxRef} className="absolute inset-0 z-0 h-[120%] w-full">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImage ? "opacity-90" : "opacity-0"
            }`}
          >
            <img
              src={image.src || "/placeholder.svg"}
              alt={`Background ${index + 1}`}
              className="h-full w-full object-cover"
              style={{ objectPosition: image.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="site-container relative z-10 flex flex-col items-center gap-4 text-center text-white animate-fade-in-up">
        <h1 className="newspaper-headline break-words text-4xl font-black leading-tight tracking-tighter text-shadow-lg sm:text-6xl md:text-7xl">
          MICHAEL WEBSTER
        </h1>
        <div className="newspaper-divider h-1 w-24 bg-accent" />
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
          <p className="newspaper-subhead text-lg font-medium text-accent sm:text-xl md:text-2xl">Jazz Saxophone</p>
          <span aria-hidden="true" className="hidden text-accent sm:inline">
            •
          </span>
          <p className="newspaper-subhead text-lg font-medium text-accent sm:text-xl md:text-2xl">
            Composer, Performer, Educator
          </p>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Bay Area Jazz musician offering private lessons, compositions and custom live performances for your next
          event.
        </p>

        {/* Social links, mirroring the footer's Listen & Follow */}
        <div className="mt-2 flex items-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white/90 transition-all duration-300 hover:scale-110 hover:border-white hover:bg-white hover:text-black"
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
