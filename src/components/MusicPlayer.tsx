"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "./AudioProvider";

export default function MusicPlayer() {
  const { started, playing, muted, togglePlay, toggleMute } = useAudio();
  return (
    <AnimatePresence>
      {started && (
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          role="group" aria-label="संगीत नियंत्रण"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-gold bg-ivory/95 px-2 py-1.5 shadow-lg backdrop-blur"
        >
          <Music2 aria-hidden className={`ml-1 h-4 w-4 text-gold ${playing && !muted ? "glow" : ""}`} />
          <button onClick={togglePlay} aria-label={playing ? "संगीत रोकें (Pause)" : "संगीत चलाएं (Play)"} className="grid h-10 w-10 place-items-center rounded-full text-maroon hover:bg-cream">
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <button onClick={toggleMute} aria-label={muted ? "आवाज़ चालू करें (Unmute)" : "म्यूट करें (Mute)"} aria-pressed={muted} className="grid h-10 w-10 place-items-center rounded-full text-maroon hover:bg-cream">
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
