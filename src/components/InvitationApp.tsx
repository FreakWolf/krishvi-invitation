"use client";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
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

  const open = useCallback(() => {
    if (opened) return;
    start(); // bell (once) + flute fade-in, started inside the click so mobile browsers allow it
    setOpened(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => document.getElementById("invitation")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 450);
  }, [opened, start]);

  return (
    <main>
      <Hero opened={opened} onOpen={open} />
      {opened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Invitation />
          <Timeline />
          <Venue />
          <Closing />
        </motion.div>
      )}
      <Petals />
      <MusicPlayer />
    </main>
  );
}
