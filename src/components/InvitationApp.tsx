"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useAudio } from "./AudioProvider";
import Closing from "./Closing";
import Hero from "./Hero";
import Invitation from "./Invitation";
import MusicPlayer from "./MusicPlayer";
import Petals from "./Petals";
import Timeline from "./Timeline";
import Venue from "./Venue";

export default function InvitationApp() {
  const { start } = useAudio();
  const [opened, setOpened] = useState(false);
  const [heroGone, setHeroGone] = useState(false);

  // The welcome overlay covers the page; keep the page still behind it.
  useEffect(() => {
    document.documentElement.style.overflow = heroGone ? "" : "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [heroGone]);

  const open = useCallback(() => {
    if (opened) return;
    start(); // bell (once) + flute fade-in, started inside the click so mobile browsers allow it
    window.scrollTo(0, 0);
    setOpened(true);
  }, [opened, start]);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        {opened && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Invitation />
            <Timeline />
            <Venue />
            <Closing />
          </motion.div>
        )}
        <AnimatePresence onExitComplete={() => setHeroGone(true)}>{!opened && <Hero key="hero" onOpen={open} />}</AnimatePresence>
        <Petals />
        <MusicPlayer />
      </main>
    </MotionConfig>
  );
}
