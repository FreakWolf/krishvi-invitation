import { event } from "../config/event";
import { Divider, HarmoniumIcon, KalashIcon, ThaliIcon } from "./Art";
import Reveal from "./Reveal";

const icons = { puja: KalashIcon, kirtan: HarmoniumIcon, bhoj: ThaliIcon } as const;

export default function Timeline() {
  return (
    <section className="bg-cream px-5 py-16" aria-labelledby="tl-h">
      <Reveal className="text-center">
        <h2 id="tl-h" className="gold-text font-serif text-3xl font-bold">कार्यक्रम की रूपरेखा</h2>
        <Divider className="mx-auto mt-2 w-40" />
        <p className="mt-2 text-sm text-maroon/80">{event.date.display}</p>
      </Reveal>

      <ol className="relative mx-auto mt-10 max-w-md md:grid md:max-w-5xl md:grid-cols-3 md:gap-6">
        <span aria-hidden className="absolute bottom-6 left-[2.35rem] top-6 w-0.5 md:hidden bg-gradient-to-b from-gold via-gold to-gold/30" />
        {event.schedule.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.title} className="relative mb-8 last:mb-0 md:mb-0">
              <Reveal delay={i * 0.1} className="flex items-start gap-4 md:h-full md:flex-col md:items-center md:gap-0 md:text-center">
                <div className="relative z-10 grid h-[4.75rem] w-[4.75rem] shrink-0 place-items-center rounded-full border-2 border-gold bg-ivory shadow-md">
                  <Icon className="h-12 w-12" />
                </div>
                <div className="card-royal mt-1 flex-1 rounded-xl px-4 py-3 md:mt-4 md:w-full md:py-5">
                  <p className="text-sm font-semibold tracking-wide text-forest">{s.label}</p>
                  <p className="mt-0.5 font-serif text-xl font-bold text-maroon">{s.title}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
