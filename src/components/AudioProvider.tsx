"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { event } from "../config/event";

type Ctx = {
  started: boolean; playing: boolean; muted: boolean;
  start: () => void; togglePlay: () => void; toggleMute: () => void;
};
const AudioCtx = createContext<Ctx | null>(null);
export const useAudio = () => {
  const c = useContext(AudioCtx);
  if (!c) throw new Error("useAudio must be used inside AudioProvider");
  return c;
};

export function AudioProvider({ children }: { children: ReactNode }) {
  const music = useRef<HTMLAudioElement | null>(null);
  const bell = useRef<HTMLAudioElement | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const m = new Audio(event.audio.music);
    m.loop = true; m.preload = "none"; m.volume = event.audio.volume;
    const b = new Audio(event.audio.bell);
    b.preload = "none"; b.volume = Math.min(1, event.audio.volume * 2.4);
    music.current = m; bell.current = b;
    const onPlay = () => setPlaying(true), onPause = () => setPlaying(false);
    m.addEventListener("play", onPlay); m.addEventListener("pause", onPause);
    return () => { m.pause(); b.pause(); m.removeEventListener("play", onPlay); m.removeEventListener("pause", onPause); };
  }, []);

  // Must be called directly from a user gesture (required by iOS / Android browsers).
  const start = useCallback(() => {
    setStarted(true);
    bell.current?.play().catch(() => {});
    music.current?.play().catch(() => {});
  }, []);

  const togglePlay = useCallback(() => {
    const m = music.current; if (!m) return;
    if (m.paused) m.play().catch(() => {}); else m.pause();
  }, []);

  const toggleMute = useCallback(() => {
    const m = music.current; if (!m) return;
    m.muted = !m.muted; setMuted(m.muted);
  }, []);

  const value = useMemo(() => ({ started, playing, muted, start, togglePlay, toggleMute }), [started, playing, muted, start, togglePlay, toggleMute]);
  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}
