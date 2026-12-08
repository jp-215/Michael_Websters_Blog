// Items shown in the cover-flow player and Now Playing panel.
// Two kinds of items:
//  - "preview": a single track with a 30-second Apple preview (iTunes catalog, artist id 1718881818).
//    Preview URLs come from Apple and may change; re-fetch them if playback stops working.
//  - "bandcamp": a full album streamed via /api/bandcamp (fresh signed stream URLs
//    scraped from the album page per request), with a buy link.

export type PreviewTrack = {
  kind: "preview"
  id: string // Apple Music track id
  title: string
  fullLength: string // full track length shown as info, e.g. "8:18"
  artwork: string // square cover image (600x600 or larger)
  previewUrl: string // 30-second audio preview (m4a/aac)
  buyUrl?: string // where to purchase the release this track is on
}

export type BandcampAlbum = {
  kind: "bandcamp"
  id: string
  title: string
  detail: string // subtitle line in the Now Playing panel
  artwork: string
  albumSlug: string // key understood by /api/bandcamp?album=<slug>
  buyUrl: string
}

export type CatalogItem = PreviewTrack | BandcampAlbum

// Current iTunes artwork for "Introducing: Michael Webster". Every track on it
// shares this cover; swap in per-track art when you have it.
const ALBUM_ART = "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/80/75/db/8075db1d-c724-26c8-88bc-e36fef26b2ef/821451000148_cover.jpg/600x600bb.jpg"

const INTRODUCING_BUY_URL = "https://webster-winds.bandcamp.com/album/introducing-michael-webster"

export const CATALOG: CatalogItem[] = [
  {
    kind: "bandcamp",
    id: "asphalt-veins",
    title: "Asphalt Veins",
    detail: "9 tracks • Released February 13, 2026",
    artwork: "https://f4.bcbits.com/img/a2015901283_10.jpg",
    albumSlug: "asphalt-veins",
    buyUrl: "https://webster-winds.bandcamp.com/album/asphalt-veins",
  },
  {
    kind: "preview",
    id: "1891132189",
    title: "St. Cecilia",
    fullLength: "8:18",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/12/b1/a4/12b1a412-bbc0-d89a-f494-814d20ae904a/mzaf_165942938287839896.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
  {
    kind: "preview",
    id: "1891132190",
    title: "Body and Soul",
    fullLength: "7:01",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c8/35/30/c83530e4-4332-f39d-c110-9bbd3ec26e0e/mzaf_6631877356043283985.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
  {
    kind: "preview",
    id: "1891132191",
    title: "Confirmation",
    fullLength: "5:12",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/95/99/409599a7-b5ce-e773-62e4-5c52c285d82f/mzaf_7679625498505078767.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
  {
    kind: "preview",
    id: "1891132192",
    title: "For Andrew",
    fullLength: "4:55",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/e0/aa/0fe0aa1a-70ae-2680-871b-2764a870e32b/mzaf_9990487594425716119.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
  {
    kind: "preview",
    id: "1891132193",
    title: "Melodia Oscura",
    fullLength: "6:14",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3e/58/90/3e5890cc-d0e1-a39b-1114-988d1e3bd7a2/mzaf_13726419412027825571.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
  {
    kind: "preview",
    id: "1891132194",
    title: "This Nearly Was Mine",
    fullLength: "6:12",
    artwork: ALBUM_ART,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8d/d5/c7/8dd5c78e-0695-2121-e7b7-e3e6205f2672/mzaf_7386139089897542524.plus.aac.p.m4a",
    buyUrl: INTRODUCING_BUY_URL,
  },
]
