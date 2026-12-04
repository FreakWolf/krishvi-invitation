"use client";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "./AudioProvider";

function Bars({ active }: { active: boolean }) {
  return (
    <span aria-hidden className="ml-1.5 flex h-4 items-end gap-[3px]">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`eq-bar w-[3px] rounded-full bg-gold ${active ? "" : "eq-paused"}`} style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
    </span>
  );
}

export default function MusicPlayer() {
  const { started, playing, muted, error, togglePlay, toggleMute } = useAudio();
  const live = playing && !muted;
  return (
    <AnimatePresence>
      {started && (
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          role="group" aria-label="संगीत नियंत्रण"
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-0.5 rounded-full border border-gold bg-ivory/95 px-2 py-1 backdrop-blur ${live ? "shadow-[0_0_18px_2px_rgba(196,154,69,.45)]" : "shadow-lg"}`}
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          {error ? (
            <span className="flex items-center gap-1 px-2 py-2 text-xs text-maroon" role="status">
              <AlertCircle className="h-4 w-4" aria-hidden /> संगीत उपलब्ध नहीं
            </span>
          ) : (
            <>
              <Bars active={live} />
              <button onClick={togglePlay} aria-label={playing ? "संगीत रोकें" : "संगीत चलाएं"} className="grid h-10 w-10 place-items-center rounded-full text-maroon hover:bg-cream">
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
              <button onClick={toggleMute} aria-label={muted ? "आवाज़ चालू करें" : "म्यूट करें"} aria-pressed={muted} className="grid h-10 w-10 place-items-center rounded-full text-maroon hover:bg-cream">
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
