import { event } from "../config/event";
import { Divider, Garland, Mandala } from "./Art";
import Reveal from "./Reveal";

export default function Invitation() {
  const { invitation, family } = event;
  return (
    <section id="invitation" className="relative scroll-mt-4 overflow-hidden px-5 py-16 paper">
      <Mandala className="pointer-events-none absolute -right-32 top-10 h-80 w-80 opacity-[.12]" />
      <Mandala className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 opacity-[.12]" />
      <Reveal className="card-royal relative mx-auto max-w-md rounded-2xl px-6 py-10 md:max-w-2xl md:px-14 md:py-14 text-center">
        <Garland className="mx-auto -mt-16 mb-2 w-[92%]" />
        <p className="font-serif text-lg font-semibold text-maroon">{event.blessing}</p>
        <h2 className="gold-text mt-3 font-serif text-3xl font-bold">{invitation.heading}</h2>
        <Divider className="mx-auto my-3 w-40" />
        <div className="space-y-4 text-[1.02rem] leading-8 md:text-xl md:leading-10 text-maroon/90">
          {invitation.paragraphs.map((p, i) => (
            <p key={i}>{p.split("{name}").flatMap((part, j, arr) => (j < arr.length - 1 ? [part, <strong key={j} className="font-serif tracking-widest text-maroon">{event.babyName}</strong>] : [part]))}</p>
          ))}
        </div>
        <Divider className="mx-auto my-5 w-40" />
        <p className="text-sm text-forest">{invitation.invitedBy}</p>
        <p className="mt-1 font-serif text-xl font-bold text-maroon">{family.parents || family.parentsPlaceholder}</p>
        <p className="font-serif text-lg font-semibold text-maroon">{family.familyName || family.familyPlaceholder}</p>
      </Reveal>
    </section>
  );
}
