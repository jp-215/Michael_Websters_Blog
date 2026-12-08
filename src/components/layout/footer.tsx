"use client"

import { Mail, Phone, MapPin, Clock, Music, Youtube, Instagram, Disc3 } from "lucide-react"

const followLinks = [
  { icon: Disc3, label: "Bandcamp", href: "https://webster-winds.bandcamp.com" },
  { icon: Music, label: "Apple Music", href: "https://music.apple.com/us/artist/michael-webster/1718881818" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@michaelwebster3232" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/webster_winds" },
]

const contactItems = [
  { icon: Mail, text: "mpwebst@gmail.com" },
  { icon: Phone, text: "(408) 891-8947 — texting works best" },
  { icon: MapPin, text: "San José / Bay Area, California" },
  { icon: Clock, text: "Mon–Sun, 9:00 am – 5:00 pm" },
]

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 sm:py-12">
      <div className="site-container">
        {/* Two balanced columns, centered as a block */}
        <div className="mx-auto mb-6 grid max-w-2xl grid-cols-1 gap-8 sm:mb-8 sm:grid-cols-2 sm:gap-12">
          {/* Listen & Follow */}
          <div className="text-center sm:text-left">
            <h4 className="newspaper-headline mb-4 text-base font-bold sm:text-lg">Listen &amp; Follow</h4>
            <ul className="space-y-2 text-sm">
              {followLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    <link.icon className="h-4 w-4 flex-shrink-0" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h4 className="newspaper-headline mb-4 text-base font-bold sm:text-lg">Get In Touch</h4>
            <div className="space-y-3 text-sm">
              {contactItems.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center justify-center gap-2 text-primary-foreground/80 sm:justify-start"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div className="newspaper-byline text-xs text-primary-foreground/60">
              © 2026 Michael Webster Jazz. All rights reserved. • Bay Area Jazz Chronicle
            </div>
            <div className="flex flex-col items-center gap-2 text-xs text-primary-foreground/60 sm:flex-row sm:gap-4">
              <span>Professional Jazz Services</span>
              <span className="hidden sm:inline">•</span>
              <span>Streaming on Bandcamp, Apple Music &amp; YouTube</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
export default Footer
