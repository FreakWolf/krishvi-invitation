"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Photo, { type PhotoKey } from "./Photo";

/** Photo inside a gold temple-arch frame with a soft glow. Give it a width and an aspect ratio. */
export function ArchFrame({ name, className = "", sizes, priority, position }: { name: PhotoKey; className?: string; sizes: string; priority?: boolean; position?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className="glow absolute -inset-4 rounded-t-full bg-[radial-gradient(circle,rgba(240,213,138,.55),transparent_70%)] blur-xl" />
      <div className="relative h-full w-full rounded-t-[999px] rounded-b-xl bg-gradient-to-b from-[#f6dd96] via-[#c49a45] to-[#8f6a22] p-[5px] shadow-[0_20px_40px_-12px_rgba(0,0,0,.55)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-md ring-2 ring-[#3b1414]/50">
          <Photo name={name} sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_55%,rgba(59,20,20,.35))]" />
        </div>
      </div>
    </div>
  );
}

/** Round photo medallion with a gold ring (used for the diya photos). */
export function Medallion({ name, className = "", sizes = "96px", position }: { name: PhotoKey; className?: string; sizes?: string; position?: string }) {
  return (
    <div className={`glow-ring rounded-full bg-gradient-to-b from-[#f6dd96] via-[#c49a45] to-[#8f6a22] p-[3px] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-[#3b1414]/60">
        <Photo name={name} sizes={sizes} style={position ? { objectPosition: position } : undefined} />
      </div>
    </div>
  );
}

/** Real marigold photograph cut into a hanging, scalloped garland band. */
export function GarlandBand({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="scallop absolute inset-0 drop-shadow-[0_6px_6px_rgba(0,0,0,.35)]">
        <div className="relative h-full w-full">
          <Photo name="marigold" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />
        </div>
      </div>
    </div>
  );
}

/** Full-bleed background photo that drifts slowly as the page scrolls. */
export function ParallaxBg({ name, className = "", overlay = "bg-[#3b1414]/70", position }: { name: PhotoKey; className?: string; overlay?: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
        <Photo name={name} sizes="100vw" className={className} style={position ? { objectPosition: position } : undefined} />
      </motion.div>
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}
