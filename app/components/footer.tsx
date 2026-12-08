"use client"

import { Mail, Phone, MapPin, Clock, Music, Youtube, Instagram, Disc3 } from "lucide-react"

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 sm:py-12">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="lg:col-span-1 text-center sm:text-left">
            <div className="mb-4">
              <h3 className="newspaper-headline text-xl sm:text-2xl font-black tracking-tighter mb-2">
                MICHAEL WEBSTER
              </h3>
              <p className="text-sm text-primary-foreground/80">Composer • Performer • Educator</p>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              San José based saxophonist performing original jazz on soprano and tenor saxophone — private lessons,
              compositions and custom live performances across the Bay Area.
            </p>
          </div>

          {/* Services */}
          <div className="text-center sm:text-left">
            <h4 className="newspaper-headline text-base sm:text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Private Saxophone Lessons",
                "Live Jazz Performances",
                "Wedding & Event Music",
                "Original Compositions",
                "Recording Sessions",
              ].map((service) => (
                <li key={service} className="text-primary-foreground/80">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Listen & Follow */}
          <div className="text-center sm:text-left">
            <h4 className="newspaper-headline text-base sm:text-lg font-bold mb-4">Listen &amp; Follow</h4>
            <ul className="space-y-2 text-sm">
              {[
                { icon: Disc3, label: "Bandcamp", href: "https://webster-winds.bandcamp.com" },
                {
                  icon: Music,
                  label: "Apple Music",
                  href: "https://music.apple.com/us/artist/michael-webster/1718881818",
                },
                { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@michaelwebster3232" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/webster_winds" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors justify-center sm:justify-start"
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
            <h4 className="newspaper-headline text-base sm:text-lg font-bold mb-4">Get In Touch</h4>
            <div className="space-y-3 text-sm">
              {[
                { icon: Mail, text: "mpwebst@gmail.com" },
                { icon: Phone, text: "(408) 891-8947 — texting works best" },
                { icon: MapPin, text: "San José / Bay Area, California" },
                { icon: Clock, text: "Mon–Sun, 9:00 am – 5:00 pm" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-primary-foreground/80 justify-center sm:justify-start"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lesson policies banner */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8 mb-6 sm:mb-8">
          <h4 className="newspaper-byline text-center text-sm tracking-[0.25em] mb-4 text-primary-foreground/90">
            LESSON POLICIES
          </h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs leading-relaxed text-primary-foreground/70">
            <div>
              <p className="font-bold text-primary-foreground/90 mb-1">Rates</p>
              <p>$95 per hour. Contact for half-hour rates. Lessons cover tone, style, etudes and technique.</p>
            </div>
            <div>
              <p className="font-bold text-primary-foreground/90 mb-1">Scheduling</p>
              <p>
                In-person lessons are currently available Saturdays at Music Village, 2971 Union Ave, San José.
                Zoom, FaceTime and Messenger video lessons also offered.
              </p>
            </div>
            <div>
              <p className="font-bold text-primary-foreground/90 mb-1">Cancellations</p>
              <p>
                Please give at least 24 hours&rsquo; notice. If no notification is received 24 hours before the
                scheduled time, you will be billed the standard rate for your lesson.
              </p>
            </div>
            <div>
              <p className="font-bold text-primary-foreground/90 mb-1">Your Time Slot</p>
              <p>
                Once a time is confirmed it stays reserved for you unless other arrangements are made. Makeup
                lessons are handled individually.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <div className="newspaper-byline text-xs text-primary-foreground/60">
              © 2026 Michael Webster Jazz. All rights reserved. • Bay Area Jazz Chronicle
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-primary-foreground/60">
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
