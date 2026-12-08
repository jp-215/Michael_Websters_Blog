// Bandcamp data access. The server half talks to Bandcamp's public mobile
// API (stream URLs are signed and expire, so they are fetched per request);
// the client half talks to our own /api/bandcamp route.

export type BandcampTrack = {
  title: string
  duration: number
  streamUrl: string
}

// Album slug -> Bandcamp tralbum (album) id.
export const BANDCAMP_ALBUMS: Record<string, string> = {
  "asphalt-veins": "3059885747",
}

/** Server-side: fetch the streamable track list for an album from Bandcamp. */
export async function fetchBandcampAlbum(albumId: string): Promise<BandcampTrack[]> {
  const res = await fetch(
    `https://bandcamp.com/api/mobile/24/tralbum_details?band_id=1&tralbum_id=${albumId}&tralbum_type=a`,
    { cache: "no-store" },
  )
  if (!res.ok) throw new Error(`bandcamp returned ${res.status}`)

  const data = await res.json()
  const tracks: BandcampTrack[] = (data.tracks ?? [])
    .filter((t: any) => t.is_streamable && t.streaming_url?.["mp3-128"])
    .map((t: any) => ({
      title: t.title as string,
      duration: t.duration as number,
      streamUrl: t.streaming_url["mp3-128"] as string,
    }))

  if (tracks.length === 0) throw new Error("no streamable tracks")
  return tracks
}

/** Client-side: fetch an album's streams through our own API route. */
export async function getAlbumStreams(albumSlug: string): Promise<BandcampTrack[]> {
  const res = await fetch(`/api/bandcamp?album=${albumSlug}`)
  if (!res.ok) throw new Error(`bandcamp api returned ${res.status}`)
  const data = await res.json()
  return data.tracks as BandcampTrack[]
}
