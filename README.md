# KRISHVI – शुभ नामकरण संस्कार (Invitation website)

Mobile-first Hindi invitation built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit the details

Everything lives in **`src/config/event.ts`**: baby name, date, parents' and family names, invitation text, schedule, address, Maps link, closing text, WhatsApp messages, RSVP number and audio volume.

- Parents / family names: fill `family.parents` and `family.familyName`. While empty, the placeholders `[माता-पिता के नाम]` and `[समस्त परिवार]` are shown.
- RSVP: set `share.rsvpPhone` (country code + number, digits only, e.g. `919876543210`). If empty, WhatsApp opens its contact picker.
- Site URL: set `NEXT_PUBLIC_SITE_URL` (for example `https://krishvi.vercel.app`) in Vercel for correct share links and the WhatsApp preview. Without it, the current page URL is used.

## Audio

Files in `public/audio/`: `krishvi-flute.mp3` (looping background flute) and `temple-bell.mp3` (plays once).

The files currently in the repo are **placeholders I synthesised** (so the site works out of the box). To use your own recordings, overwrite those two files, keeping the exact names.

How it behaves (`src/lib/audioController.ts`):
- Nothing plays until the visitor taps "आमंत्रण खोलें". The bell rings once; the flute starts about 1 second later and fades in over ~3 seconds to 18% volume (`audio.volume` in `src/config/event.ts`).
- One flute element and one bell element exist for the whole page life, outside React, so re-renders and scrolling never restart or duplicate the music.
- Volume fades use a Web Audio gain node, so they also work on iPhone (where `audio.volume` is read-only).
- The floating player shows play/pause and mute. Its state follows the real media events, so it never says "playing" when audio is paused or failed. If the flute file is missing, it shows "संगीत उपलब्ध नहीं".
- With "reduce motion" enabled in the OS, fades are skipped.

## Social preview

`public/og.png` (1200x630) is used for WhatsApp / social previews. Regenerate with `node scripts/generate-og.mjs` after changing names or date (edit the text in that script).

## Deploy to Vercel

Import the repository in Vercel (framework: Next.js, no extra settings), and add `NEXT_PUBLIC_SITE_URL`. If the site shows a Vercel login page to visitors, turn off Deployment Protection (Project Settings > Deployment Protection).

## Structure

- `src/config/event.ts`: all content
- `src/components/`: Hero, Invitation, Timeline, Venue, Closing, MusicPlayer, AudioProvider, Petals, and `Art.tsx` (all SVG illustrations: Ganesha, temple arch, bells, garlands, mandala, diyas, cradle, kalash, harmonium, thali)
- `src/lib/utils.ts`: WhatsApp links and the calendar (.ics) download

Fonts: Noto Serif Devanagari and Noto Sans Devanagari via `next/font` (self-hosted at build time). All artwork is inline SVG, so there are no image downloads besides the preview.
