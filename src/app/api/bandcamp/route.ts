import { NextResponse } from "next/server"
import { BANDCAMP_ALBUMS, fetchBandcampAlbum } from "@/services/bandcamp"

// Returns the streamable track list for one of Michael's Bandcamp albums.
// Stream URLs are signed and expire, so they are fetched fresh per request.

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("album") ?? ""
  const albumId = BANDCAMP_ALBUMS[slug]
  if (!albumId) {
    return NextResponse.json({ error: "unknown album" }, { status: 404 })
  }

  try {
    const tracks = await fetchBandcampAlbum(albumId)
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
