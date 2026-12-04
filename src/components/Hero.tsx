"use client";
import { motion } from "framer-motion";
import { event } from "../config/event";
import { ArchFrame, GarlandBand, Medallion } from "./Frames";
import Photo from "./Photo";

const rise = (delay: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: "easeOut" as const } });

/** Full-screen welcome overlay. It zooms and fades away when the invitation opens. */
export default function Hero({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      aria-label="स्वागत"
      exit={{ opacity: 0, scale: 1.12, filter: "blur(10px)", transition: { duration: 1.2, ease: "easeInOut" } }}
      className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-[#3b1414]"
    >
      <div className="relative min-h-full overflow-hidden">
        {/* slow-moving marigold backdrop */}
        <motion.div aria-hidden className="absolute inset-0" animate={{ scale: [1, 1.12] }} transition={{ duration: 30, ease: "linear", repeat: Infinity, repeatType: "reverse" }}>
          <Photo name="marigold" sizes="100vw" priority className="opacity-40" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(90,30,30,.35),rgba(28,7,7,.94)_78%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[26px] border border-gold/60 sm:inset-5" />
        <div aria-hidden className="pointer-events-none absolute inset-[18px] rounded-[20px] border border-gold/25 sm:inset-8" />

        <GarlandBand className="absolute inset-x-0 top-0 z-10 h-[5.5rem] sm:h-28" />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-xl flex-col items-center justify-center px-6 pb-8 pt-28 text-center">
          <motion.p {...rise(0.2)} className="font-serif text-lg font-semibold text-[#f0d58a] sm:text-xl">{event.blessing}</motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }} className="relative mt-4">
            <ArchFrame name="ganesha" priority sizes="(max-width: 640px) 52vw, 260px" className="aspect-[3/4] w-[min(52vw,15rem,27svh)]" />
            <Medallion name="diya" position="42% 50%" className="absolute -bottom-3 -left-8 h-[4.25rem] w-[4.25rem] sm:-left-12 sm:h-20 sm:w-20" />
            <Medallion name="diya" position="42% 50%" className="absolute -bottom-3 -right-8 h-[4.25rem] w-[4.25rem] sm:-right-12 sm:h-20 sm:w-20" />
          </motion.div>

          <motion.h1 {...rise(0.7)} className="mt-5 font-serif text-xl font-bold text-ivory sm:text-2xl">{event.title}</motion.h1>
          <motion.p {...rise(0.85)} className="mt-1.5 text-sm text-[#ead9b8]/85 sm:text-base">{event.tagline}</motion.p>

          <h2 className="foil mt-2 font-display text-[clamp(2.4rem,min(13vw,9.5svh),4.8rem)] font-black !py-0 !leading-tight tracking-[0.1em]" aria-label={event.babyName}>
            {event.babyName.split("").map((ch, i) => (
              <motion.span key={i} aria-hidden className="inline-block" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1 + i * 0.09, ease: "easeOut" }}>
                {ch}
              </motion.span>
            ))}
          </h2>

          <motion.div {...rise(1.8)} className="mt-1 flex items-center gap-3 font-serif text-base font-semibold text-[#ead9b8] sm:text-lg">
            <span aria-hidden className="h-px w-8 bg-gold/70" />
            {event.date.display}
            <span aria-hidden className="h-px w-8 bg-gold/70" />
          </motion.div>

          <motion.button {...rise(2.1)} whileTap={{ scale: 0.96 }} onClick={onOpen} className="btn-gold shine mt-5 inline-flex min-h-12 items-center rounded-full px-9 py-3 font-serif text-lg font-bold">
            आमंत्रण खोलें
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
