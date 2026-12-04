import { Navigation } from "lucide-react";
import { event } from "../config/event";
import { Divider, LocationArt } from "./Art";
import Reveal from "./Reveal";

export default function Venue() {
  const { venue } = event;
  return (
    <section className="px-5 py-16 paper" aria-labelledby="venue-h">
      <Reveal className="card-royal mx-auto max-w-md rounded-2xl px-6 py-10 md:max-w-3xl md:px-14 text-center">
        <LocationArt className="mx-auto h-36 w-36" />
        <h2 id="venue-h" className="gold-text mt-2 font-serif text-3xl font-bold">{venue.heading}</h2>
        <Divider className="mx-auto my-3 w-40" />
        {venue.name && <p className="mb-1 font-serif text-xl font-bold text-maroon">{venue.name}</p>}
        <address className="font-serif text-lg not-italic leading-8 text-maroon">
          {venue.lines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </address>
        <a
          href={venue.mapsUrl} target="_blank" rel="noopener noreferrer"
          className="btn-gold mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold"
        >
          <Navigation className="h-5 w-5" aria-hidden /> {venue.mapsButton}
          <span className="sr-only"> (नए टैब में खुलेगा)</span>
        </a>
      </Reveal>
    </section>
  );
}
