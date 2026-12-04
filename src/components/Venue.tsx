"use client";
import { MapPin, Navigation } from "lucide-react";
import { event } from "../config/event";
import { Divider } from "./Art";
import { ParallaxBg } from "./Frames";
import Reveal from "./Reveal";

export default function Venue() {
  const { venue } = event;
  return (
    <section className="relative overflow-hidden px-5 py-24" aria-labelledby="venue-h">
      <ParallaxBg name="temple" overlay="bg-gradient-to-b from-[#3b1414]/90 via-[#3b1414]/30 to-[#3b1414]/80" position="50% 40%" />
      <Reveal className="relative mx-auto max-w-md rounded-2xl border border-gold/80 bg-ivory/95 px-6 py-10 text-center shadow-[0_24px_50px_-18px_rgba(0,0,0,.8)] backdrop-blur-sm md:max-w-2xl md:px-12">
        <span className="glow-ring mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-gold bg-maroon text-[#f0d58a]"><MapPin className="h-8 w-8" aria-hidden /></span>
        <h2 id="venue-h" className="gold-text mt-4 font-serif text-3xl font-bold md:text-4xl">{venue.heading}</h2>
        <Divider className="mx-auto my-3 w-40" />
        {venue.name && <p className="mb-1 font-serif text-xl font-bold text-maroon">{venue.name}</p>}
        <address className="font-serif text-lg not-italic leading-8 text-maroon md:text-xl md:leading-9">
          {venue.lines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </address>
        <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold shine mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-bold">
          <Navigation className="h-5 w-5" aria-hidden /> {venue.mapsButton}
          <span className="sr-only"> (नए टैब में खुलेगा)</span>
        </a>
      </Reveal>
    </section>
  );
}
