# Michael Webster (Webster Winds) — Scraped Web Content

Collected 2026-12-07 from Linktree, Bandcamp, the WebsterWinds WordPress site, Apple Music/iTunes, and YouTube. Reference material for the frontend application.

## Identity & Bio

- **Name:** Michael Webster — performing artist based in San José, California
- **Linktree bio:** "Michael Webster is a performing artist based in San José, California. He specializes in Jazz, performing original music on soprano and tenor saxophone."
- **Longer bio (WordPress):** Began music studies in elementary school on alto saxophone. Jazz Studies at San José State University; studied clarinet with Fred Rast and jazz composition with Grammy-nominated Aaron Lington. Performs as saxophonist and composer across multiple genres. Has performed with the 7th Street Big Band and Frunkyman at South Bay venues.

## Contact (from websterwinds.wordpress.com/contact)

- **Email:** mpwebst@gmail.com
- **Phone:** (408) 891-8947 — "Texting the phone number works best"
- **Hours:** Monday–Sunday, 9:00 am – 5:00 pm
- **Services:** Private Lessons – Performance – Recording

## Lesson Policies & Rates (from websterwinds.wordpress.com/logistics)

> NOTE: The client has since updated pricing to **$95/hour, contact for half-hour rates** (already applied to the app). The WordPress site still shows the older rates below.

- 30 minutes: $45 (recommended for young students or busy adults)
- 1 hour: $90 (recommended for advanced players or adults)
- In-person lessons currently available **Saturdays at Music Village, 2971 Union Ave, San José, CA**
- Formats: in-person, Zoom, FaceTime, Facebook Messenger video chat
- Focus: tone, style, etudes and technique (1-hour allows deeper exploration)
- **Cancellation policy:** at least 24 hours' notice required. "If no notification is received 24 hours before the scheduled time, you will be billed the standard rate for your lesson." Makeup lessons handled individually.
- Once a time slot is confirmed, it is reserved unless other arrangements are made.

## Links

| Platform | URL |
|---|---|
| Linktree | https://linktr.ee/webster_winds |
| Bandcamp | https://webster-winds.bandcamp.com |
| Apple Music | https://music.apple.com/us/artist/michael-webster/1718881818 |
| Website (WordPress) | https://websterwinds.wordpress.com/ (via http://bit.ly/websterwinds) |
| Instagram | https://www.instagram.com/webster_winds |
| YouTube | https://www.youtube.com/@michaelwebster3232 |

## Discography

### Asphalt Veins (Bandcamp only — NOT on Apple Music)
- Released **February 13, 2026** — https://webster-winds.bandcamp.com/album/asphalt-veins
- Digital album $9+ USD; cover art: https://f4.bcbits.com/img/a2015901283_2.jpg
- Recorded live in one take at the SJZ Break Room, San José (the night of his graduate recital); minimal overdubbing on "Blue Line Strut"
- Personnel: Michael Webster (tenor/soprano sax), Robert Jackson (piano), Terry Lee (bass), Sal Alamillo (drums). Mastered by Xavier Maximus Clark.
- Tracks:
  1. Melodia Oscura — 8:30
  2. Asphalt Veins — 7:34
  3. Apricity — 9:41
  4. Blue Line Strut — 10:44
  5. Machinations — 9:28
  6. 280 Blues — 7:00
  7. Dystopian Daydream — 8:16
  8. Raven's Waltz — 9:43
  9. St. Cecilia — 10:14

### Introducing: Michael Webster
- Released **January 22, 2024** — https://webster-winds.bandcamp.com/album/introducing-michael-webster
- CD + digital $20+ (5 CDs remaining), digital $8+; cover art: https://f4.bcbits.com/img/a2912481569_2.jpg
- Apple Music: https://music.apple.com/us/album/introducing-michael-webster/1891132188
- Recorded/mixed by Xavier Maximus Clark (SJSU Recording Studio); mastered by Doug Pohorski (Acoustic Sound Shop Studios)
- Personnel: Michael Webster (tenor/soprano sax); tracks 1–2: Jonathan Franaszek (piano), Jed Holtman (bass), Daniel Williams (drums); tracks 3–6: Jon Dryden (piano), Rocco Stilphen (bass), Sal Alamillo (drums)
- Tracks:
  1. St. Cecilia — 8:18
  2. Body And Soul — 7:00
  3. Confirmation — 5:12
  4. For Andrew — 4:55
  5. Melodia Oscura — 6:13
  6. This Nearly Was Mine — 6:12
- Original compositions: "St. Cecilia" (Coltrane-inspired spiritual avant-garde), "For Andrew" (tribute to late saxophonist Andrew Speight), "Melodia Oscura" (ECM-influenced, open harmonies)

### Tags / genres
Jazz, Modern, Spiritual Jazz, Straight Ahead Jazz, San Jose

## YouTube Videos (@michaelwebster3232)

| Title | URL |
|---|---|
| Melodia Oscura - Michael Webster | https://www.youtube.com/watch?v=DMbZtDnxPyU |
| Apricity - Michael Webster | https://www.youtube.com/watch?v=T9BXz532St8 |
| All The Things You Are - Michael Webster | https://www.youtube.com/watch?v=UynaNEQdyBo |
| Undergraduate Recital - Michael Webster | https://www.youtube.com/watch?v=stk32Ufs69A |
| Asphalt Veins - Michael Webster | https://www.youtube.com/watch?v=vTciq5Lwf40 |

## Notes for the app

- `lib/music-catalog.ts` currently has only the 6 tracks from *Introducing: Michael Webster* (sourced from iTunes previews). **Asphalt Veins is missing** — it is Bandcamp-only, so there are no iTunes preview URLs for it; embedding would need the Bandcamp player embed or uploaded audio.
- Footer phone number "(415) 555-JAZZ" is a placeholder — real number is (408) 891-8947 (confirm with client before publishing).
- Footer/public email mpwebst@gmail.com matches the scraped contact email.
- Bottom-banner lesson policies requested earlier can be taken from the Logistics section above (cancellation policy, formats, location), with the updated $95/hour rate.
