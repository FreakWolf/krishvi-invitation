"use client";
import { motion } from "framer-motion";
import { event } from "../config/event";
import { Divider, Mandala } from "./Art";
import { ArchFrame, GarlandBand } from "./Frames";
import Reveal from "./Reveal";

export default function Invitation() {
  const { invitation, family } = event;
  return (
    <section id="invitation" className="relative overflow-hidden px-5 pb-20 pt-32 paper sm:pt-36">
      <GarlandBand className="absolute inset-x-0 top-0 h-24 sm:h-28" />
      <Mandala className="pointer-events-none absolute -right-40 top-40 h-96 w-96 opacity-[.13]" />
      <Mandala className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 opacity-[.13]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[5fr_6fr] md:gap-14">
        <Reveal className="mx-auto w-full max-w-[17rem] md:max-w-none">
          <ArchFrame name="puja" sizes="(max-width: 768px) 70vw, 400px" className="mx-auto aspect-[4/5] w-full md:max-w-sm" position="48% 60%" />
          <p className="mt-5 text-center font-serif text-sm tracking-[0.25em] text-gold">मंगल कामना</p>
        </Reveal>

        <div style={{ perspective: 1100 }}>
          <motion.div
            initial={{ opacity: 0, rotateX: -70, scaleY: 0.7 }} animate={{ opacity: 1, rotateX: 0, scaleY: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 0.8, 0.3, 1], delay: 0.3 }} style={{ transformOrigin: "50% 0%" }}
            className="card-royal rounded-2xl px-6 py-10 text-center md:px-10 md:py-12"
          >
            <p className="font-serif text-lg font-semibold text-maroon">{event.blessing}</p>
            <h2 className="gold-text mt-2 font-serif text-3xl font-bold md:text-4xl">{invitation.heading}</h2>
            <Divider className="mx-auto my-4 w-40" />
            <div className="space-y-4 text-[1.02rem] leading-8 text-maroon/90 md:text-lg md:leading-9">
              {invitation.paragraphs.map((p, i) => (
                <p key={i}>{p.split("{name}").flatMap((part, j, arr) => (j < arr.length - 1 ? [part, <strong key={j} className="font-display tracking-widest text-maroon">{event.babyName}</strong>] : [part]))}</p>
              ))}
            </div>
            <Divider className="mx-auto my-5 w-40" />
            <p className="text-sm text-forest">{invitation.invitedBy}</p>
            <p className="mt-1 font-serif text-xl font-bold text-maroon">{family.parents || family.parentsPlaceholder}</p>
            <p className="font-serif text-lg font-semibold text-maroon">{family.familyName || family.familyPlaceholder}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
