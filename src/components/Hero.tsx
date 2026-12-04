"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { event } from "../config/event";
import { Bell, Cradle, Ganesha, Garland, Mandala, TempleArch, Diya } from "./Art";

export default function Hero({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  return (
    <section aria-label="स्वागत" className="relative flex min-h-[100svh] items-start justify-center overflow-hidden paper">
      {/* background mandala */}
      <Mandala className="spin-slow pointer-events-none absolute left-1/2 top-[34%] h-[130vw] max-h-[900px] w-[130vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[.13]" />

      {/* temple arch frame */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-full max-h-[1000px] w-[min(94vw,520px)] lg:w-[560px] -translate-x-1/2" aria-hidden>
        <TempleArch className="h-full w-full" />
        <Bell className="absolute left-[12%] top-[13rem] w-6 sm:w-8" />
        <Bell className="absolute right-[12%] top-[13rem] w-6 sm:w-8" delay={1.2} />
        <Bell className="absolute left-[24%] top-[12rem] w-5 sm:w-6" delay={0.6} />
        <Bell className="absolute right-[24%] top-[12rem] w-5 sm:w-6" delay={1.8} />
      </div>

      {/* soft golden glow behind the name */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[22rem] h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,213,138,.45),transparent_65%)] glow" />

      {/* decorative cradle with diyas */}
      <div aria-hidden className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-end gap-3 opacity-95">
        <Diya className="w-9" />
        <Cradle className="w-28 sm:w-32" />
        <Diya className="w-9" />
      </div>

      <Garland className="pointer-events-none absolute left-1/2 top-[6.5rem] w-[min(80vw,440px)] -translate-x-1/2" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-8 pb-36 pt-[12.5rem] text-center">
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="font-serif text-lg font-semibold text-maroon sm:text-xl">
          {event.blessing}
        </motion.p>

        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="mt-2 w-[min(11rem,19svh)] min-w-28">
          <Ganesha className="h-auto w-full drop-shadow-[0_6px_14px_rgba(143,106,34,.35)]" />
        </motion.div>

        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="mt-1 font-serif text-2xl font-bold text-maroon sm:text-3xl">
          {event.title}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 1 }} className="mt-2 text-sm text-maroon/80 sm:text-base">
          {event.tagline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }} className="my-1">
          <p className="gold-text font-display text-[clamp(2.4rem,12vw,4.6rem)] font-black leading-tight tracking-[0.08em]">{event.babyName}</p>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }} className="font-serif text-base font-semibold text-forest sm:text-lg">
          {event.date.display}
        </motion.p>

        {!opened ? (
          <motion.button
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}
            whileTap={{ scale: 0.96 }} onClick={onOpen}
            className="btn-gold mt-5 inline-flex min-h-12 items-center gap-2 rounded-full px-8 py-3 font-serif text-lg font-bold"
          >
            <Diya className="h-6 w-6" /> आमंत्रण खोलें
          </motion.button>
        ) : (
          <motion.a href="#invitation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 flex flex-col items-center text-sm text-maroon" aria-label="नीचे आमंत्रण देखें">
            <ChevronDown className="h-6 w-6 animate-bounce text-gold" />
          </motion.a>
        )}
      </div>
    </section>
  );
}
