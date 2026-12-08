import { NextResponse } from "next/server"

// Returns the streamable track list for one of Michael's Bandcamp albums,
// via Bandcamp's public mobile API. Stream URLs are signed and expire, so
// they are fetched fresh per request instead of being stored in the catalog.

export const dynamic = "force-dynamic"

// Album slug -> Bandcamp tralbum (album) id.
const ALBUMS: Record<string, string> = {
  "asphalt-veins": "3059885747",
}

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("album") ?? ""
  const albumId = ALBUMS[slug]
  if (!albumId) {
    return NextResponse.json({ error: "unknown album" }, { status: 404 })
  }

  try {
    const res = await fetch(
      `https://bandcamp.com/api/mobile/24/tralbum_details?band_id=1&tralbum_id=${albumId}&tralbum_type=a`,
      { cache: "no-store" },
    )
    if (!res.ok) throw new Error(`bandcamp returned ${res.status}`)

    const data = await res.json()
    const tracks = (data.tracks ?? [])
      .filter((t: any) => t.is_streamable && t.streaming_url?.["mp3-128"])
      .map((t: any) => ({
        title: t.title as string,
        duration: t.duration as number,
        streamUrl: t.streaming_url["mp3-128"] as string,
      }))

    if (tracks.length === 0) throw new Error("no streamable tracks")

    // Stream URLs stay valid for a while; let clients cache briefly.
    return NextResponse.json(
      { tracks },
      { headers: { "Cache-Control": "public, max-age=900" } },
    )
  } catch (err) {
    console.warn("bandcamp track fetch failed:", err)
    return NextResponse.json({ error: "bandcamp unavailable" }, { status: 502 })
  }
}
