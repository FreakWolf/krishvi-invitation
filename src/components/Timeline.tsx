"use client";
import { Flame, Music, UtensilsCrossed } from "lucide-react";
import { event } from "../config/event";
import { Divider } from "./Art";
import Photo, { type PhotoKey } from "./Photo";
import Reveal from "./Reveal";

const meta: Record<string, { photo: PhotoKey; Icon: typeof Flame; num: string }> = {
  puja: { photo: "arcana", Icon: Flame, num: "१" },
  kirtan: { photo: "taal", Icon: Music, num: "२" },
  bhoj: { photo: "bhoj", Icon: UtensilsCrossed, num: "३" },
};

export default function Timeline() {
  return (
    <section className="relative overflow-hidden bg-[#3b1414] px-5 py-20" aria-labelledby="tl-h">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,154,69,.18),transparent_60%)]" />
      <Reveal className="relative text-center">
        <p className="font-serif text-sm tracking-[0.3em] text-gold">{event.date.display}</p>
        <h2 id="tl-h" className="foil mt-2 font-serif text-3xl font-bold md:text-4xl">कार्यक्रम की रूपरेखा</h2>
        <Divider className="mx-auto mt-3 w-40" />
      </Reveal>

      <ol className="relative mx-auto mt-12 grid max-w-md gap-10 md:max-w-5xl md:grid-cols-3 md:gap-7">
        {event.schedule.map((s, i) => {
          const { photo, Icon, num } = meta[s.icon];
          return (
            <li key={s.title} className="relative">
              {i < event.schedule.length - 1 && <span aria-hidden className="absolute -bottom-10 left-1/2 h-10 w-px bg-gradient-to-b from-gold to-transparent md:hidden" />}
              <Reveal delay={i * 0.12}>
                <article className="group overflow-hidden rounded-2xl border border-gold/70 bg-ivory shadow-[0_18px_40px_-16px_rgba(0,0,0,.7)] transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo name={photo} sizes="(max-width: 768px) 90vw, 330px" className="transition-transform duration-700 group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#3b1414]/55 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-gold bg-[#3b1414]/80 text-[#f0d58a] backdrop-blur-sm"><Icon className="h-5 w-5" aria-hidden /></span>
                    <span aria-hidden className="absolute right-4 top-2 font-serif text-4xl font-bold text-white/70">{num}</span>
                  </div>
                  <div className="relative px-5 pb-7 pt-9 text-center">
                    <p className="btn-gold absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold tracking-wide">{s.label}</p>
                    <h3 className="font-serif text-xl font-bold text-maroon">{s.title}</h3>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
