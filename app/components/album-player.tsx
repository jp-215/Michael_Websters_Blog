"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, ExternalLink, FastForward, Pause, Play, Rewind, ShoppingCart, Volume2 } from "lucide-react"
import type { CarouselApi } from "@/components/ui/carousel"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { CATALOG } from "@/lib/music-catalog"
import { cn } from "@/lib/utils"

export const APPLE_MUSIC_PLAYER_ID = "apple-music-player"

type BandcampTrack = {
  title: string
  duration: number
  streamUrl: string
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60).toString().padStart(2, "0")
  return `${m}:${s}`
}

export function AlbumPlayer() {
  const [api, setApi] = useState<CarouselApi>()
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)

  // Bandcamp album streams, keyed by album slug, fetched from /api/bandcamp.
  const [bcTracks, setBcTracks] = useState<Record<string, BandcampTrack[]>>({})
  const [bcError, setBcError] = useState<Record<string, boolean>>({})
  const [bcIndex, setBcIndex] = useState(0)

  const audioRef = useRef<HTMLAudioElement>(null)
  // Set when a track ends and we advance, so the next track keeps playing.
  const continueRef = useRef(false)
  // Set when the user tapped play before the album streams finished loading.
  const pendingPlayRef = useRef(false)

  const track = CATALOG[index] ?? CATALOG[0]
  const isBandcamp = track.kind === "bandcamp"
  const albumTracks = isBandcamp ? bcTracks[track.albumSlug] : undefined
  const currentBc = albumTracks?.[bcIndex]
  const audioSrc = track.kind === "preview" ? track.previewUrl : currentBc?.streamUrl
  const albumFailed = isBandcamp && bcError[track.albumSlug] && !albumTracks

  // Whether the forward button has anywhere to go.
  const hasNext =
    (isBandcamp && albumTracks && bcIndex < albumTracks.length - 1) || api?.canScrollNext()

  // Keep the selected index in sync with the carousel (swipe, drag, arrows, taps).
  useEffect(() => {
    if (!api) return
    const onSelect = () => setIndex(api.selectedScrollSnap())
    onSelect()
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api])

  // Fetch an album's streams as soon as its cover becomes the active card, so
  // tapping the cover can start playback immediately.
  useEffect(() => {
    const item = CATALOG[index]
    if (item?.kind !== "bandcamp" || bcTracks[item.albumSlug] || bcError[item.albumSlug]) return
    let cancelled = false
    fetch(`/api/bandcamp?album=${item.albumSlug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (!cancelled) setBcTracks((prev) => ({ ...prev, [item.albumSlug]: d.tracks }))
      })
      .catch(() => {
        if (!cancelled) setBcError((prev) => ({ ...prev, [item.albumSlug]: true }))
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  // Load the new item when the carousel index changes; keep playing if we should.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    setTime(0)
    setBcIndex(0)
    const shouldPlay = continueRef.current || (open && isPlaying)
    continueRef.current = false
    if (!shouldPlay) return
    if (CATALOG[index]?.kind === "bandcamp" && !audio.currentSrc && !audioSrc) {
      pendingPlayRef.current = true
      return
    }
    audio.play().catch(() => setIsPlaying(false))
    // Only re-run when the item changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  // Moving within a Bandcamp album's track list.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    setTime(0)
    const shouldPlay = continueRef.current || (open && isPlaying)
    continueRef.current = false
    if (shouldPlay) {
      audio.play().catch(() => setIsPlaying(false))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bcIndex])

  // If the user tapped play while streams were still loading, start as soon as
  // the source is ready.
  useEffect(() => {
    if (!pendingPlayRef.current || !audioSrc) return
    pendingPlayRef.current = false
    audioRef.current?.play().catch(() => setIsPlaying(false))
  }, [audioSrc])

  // Apply volume to the audio element.
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const openPanel = () => {
    setOpen(true)
    // Tapping the cover is a user gesture, so playback is allowed to start.
    if (audioSrc) {
      audioRef.current?.play().catch(() => setIsPlaying(false))
    } else if (isBandcamp && !albumFailed) {
      pendingPlayRef.current = true
    }
  }

  const closePanel = () => {
    setOpen(false)
    audioRef.current?.pause()
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => setIsPlaying(false))
    else audio.pause()
  }

  const rewind = () => {
    const audio = audioRef.current
    if (!audio) return
    // Like a music app: restart the track if past 3 seconds, otherwise go back one track.
    if (audio.currentTime > 3) {
      audio.currentTime = 0
      setTime(0)
      return
    }
    if (isBandcamp && bcIndex > 0) {
      continueRef.current = !audio.paused
      setBcIndex((i) => i - 1)
    } else if (api?.canScrollPrev()) {
      continueRef.current = !audio.paused
      api.scrollPrev()
    } else {
      audio.currentTime = 0
      setTime(0)
    }
  }

  const fastForward = () => {
    const audio = audioRef.current
    if (isBandcamp && albumTracks && bcIndex < albumTracks.length - 1) {
      continueRef.current = !audio?.paused
      setBcIndex((i) => i + 1)
    } else if (api?.canScrollNext()) {
      continueRef.current = !audio?.paused
      api.scrollNext()
    }
  }

  const onEnded = () => {
    if (isBandcamp && albumTracks && bcIndex < albumTracks.length - 1) {
      continueRef.current = true
      setBcIndex((i) => i + 1)
    } else if (api?.canScrollNext()) {
      continueRef.current = true
      api.scrollNext()
    } else {
      setIsPlaying(false)
    }
  }

  const seek = (value: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = value
    setTime(value)
  }

  const seekMax = duration || currentBc?.duration || 30

  return (
    <div id={APPLE_MUSIC_PLAYER_ID} className="scroll-mt-24 mx-auto w-full max-w-6xl">
      {/* Cover flow: swipe or drag to browse. Tap the centered cover to open Now Playing. */}
      {/* containScroll: false lets the first and last covers snap to the true center,
          so the active album always sits directly above its title. */}
      <Carousel setApi={setApi} opts={{ align: "center", loop: false, containScroll: false }} className="relative w-full">
        <CarouselContent className="-ml-4 items-center">
          {CATALOG.map((item, i) => {
            const active = i === index
            return (
              <CarouselItem key={item.id} className="basis-[78%] pl-4 sm:basis-[55%] lg:basis-[46%]">
                <button
                  type="button"
                  aria-label={active ? `Open ${item.title}` : `Select ${item.title}`}
                  onClick={() => (active ? openPanel() : api?.scrollTo(i))}
                  className={cn(
                    "block w-full transition-all duration-500 ease-out",
                    active ? "scale-100 opacity-100" : "scale-[0.82] opacity-45 hover:opacity-70",
                  )}
                >
                  <img
                    src={item.artwork}
                    alt={item.title}
                    draggable={false}
                    className="aspect-square w-full select-none rounded-sm object-cover shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)]"
                  />
                </button>
              </CarouselItem>
            )
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex -left-2" />
        <CarouselNext className="hidden sm:flex -right-2" />
      </Carousel>

      <div className="mt-6 text-center">
        <h4 className="newspaper-headline text-3xl font-black sm:text-5xl">{track.title}</h4>
        <p className="newspaper-byline mt-1 text-sm text-muted-foreground">
          {isBandcamp ? "Full album • Tap the cover to play" : "Tap the cover to play"}
        </p>
      </div>

      {/* Hidden audio element that does the playback */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={onEnded}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      {/* Now Playing panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={closePanel}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Now playing: ${track.title}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl"
          >
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close now playing"
              className="mx-auto mb-5 flex h-[30px] w-[60px] items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <ChevronDown className="h-[30px] w-[30px]" />
            </button>

            <img
              src={track.artwork}
              alt={track.title}
              className="aspect-square w-full rounded-md object-cover shadow-lg"
            />

            {/* Progress */}
            <div className="mt-6">
              <input
                type="range"
                aria-label="Seek"
                min={0}
                max={seekMax}
                step={0.1}
                value={Math.min(time, seekMax)}
                onChange={(e) => seek(Number(e.target.value))}
                disabled={isBandcamp && !currentBc}
                className="w-full accent-[hsl(var(--accent))]"
              />
              <div className="mt-1 flex justify-between text-sm tabular-nums text-muted-foreground">
                <span>{formatTime(time)}</span>
                <span>-{formatTime(Math.max(0, seekMax - time))}</span>
              </div>
            </div>

            {/* Track info */}
            <div className="mt-4 text-center">
              {track.kind === "preview" ? (
                <>
                  <p className="text-xl font-bold">{track.title}</p>
                  <p className="text-base text-accent">
                    Michael Webster • Introducing: Michael Webster
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">Preview • full track {track.fullLength}</p>
                  {track.buyUrl && (
                    <a
                      href={track.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    >
                      Buy the album on Bandcamp
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </>
              ) : (
                <>
                  <p className="text-xl font-bold">
                    {currentBc?.title ?? (albumFailed ? track.title : "Loading album…")}
                  </p>
                  <p className="text-base text-accent">Michael Webster • {track.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {albumTracks
                      ? `Track ${bcIndex + 1} of ${albumTracks.length} • Full track`
                      : albumFailed
                        ? "Streaming unavailable right now — listen on Bandcamp"
                        : track.detail}
                  </p>
                </>
              )}
            </div>

            {/* Transport controls */}
            <div className="mt-8 flex items-center justify-center gap-10">
              <button
                type="button"
                onClick={rewind}
                aria-label="Rewind or previous track"
                className="text-foreground hover:text-accent"
              >
                <Rewind className="h-10 w-10" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 disabled:opacity-40"
                disabled={isBandcamp && !currentBc}
              >
                {isPlaying ? <Pause className="h-[30px] w-[30px]" /> : <Play className="ml-1 h-[30px] w-[30px]" />}
              </button>
              <button
                type="button"
                onClick={fastForward}
                aria-label="Fast forward or next track"
                className="text-foreground hover:text-accent disabled:opacity-30"
                disabled={!hasNext}
              >
                <FastForward className="h-10 w-10" />
              </button>
            </div>

            {/* Volume */}
            <div className="mt-6 flex items-center gap-3 text-muted-foreground">
              <Volume2 className="h-5 w-5 flex-shrink-0" />
              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full accent-[hsl(var(--accent))]"
              />
            </div>

            {/* Buy link for the full Bandcamp album */}
            {isBandcamp && (
              <a
                href={track.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-accent py-3 text-lg font-bold text-accent-foreground shadow-lg transition-colors hover:bg-accent/90"
              >
                <ShoppingCart className="h-5 w-5" />
                Buy on Bandcamp
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
