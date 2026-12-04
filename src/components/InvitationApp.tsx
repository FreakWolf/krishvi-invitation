"use client";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { AudioProvider, useAudio } from "./AudioProvider";
import Closing from "./Closing";
import Hero from "./Hero";
import Invitation from "./Invitation";
import MusicPlayer from "./MusicPlayer";
import Petals from "./Petals";
import Timeline from "./Timeline";
import Venue from "./Venue";

function App() {
  const { start } = useAudio();
  const [opened, setOpened] = useState(false);

  const open = useCallback(() => {
    start(); // plays bell + flute inside the click handler
    setOpened(true);
    setTimeout(() => document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth", block: "start" }), 700);
  }, [start]);

  return (
    <main>
      <Hero opened={opened} onOpen={open} />
      {opened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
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

export default function InvitationApp() {
  return (
    <AudioProvider>
      <App />
    </AudioProvider>
  );
}
