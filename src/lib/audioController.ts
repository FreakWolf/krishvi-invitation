import { event } from "../config/event";

/**
 * Single, module-level audio controller.
 * - Exactly one flute element and one bell element exist for the whole page life, so React re-renders,
 *   Strict Mode double-mounting and scrolling can never create duplicates or restart the music.
 * - Volume is changed through a Web Audio GainNode (works on iOS, where HTMLMediaElement.volume is read-only).
 *   If Web Audio is unavailable it falls back to element.volume.
 * - State comes from the real media events, so the UI never claims "playing" while audio is paused or failed.
 */
export type AudioStatus = { started: boolean; playing: boolean; muted: boolean; error: boolean };

const FADE_IN_MS = 2800;
const FADE_OUT_MS = 400;
const FLUTE_DELAY_MS = 1000; // let the bell ring first so the two don't clash
const BELL_GAIN = 0.55;

const initial: AudioStatus = { started: false, playing: false, muted: false, error: false };
let status: AudioStatus = initial;
const listeners = new Set<() => void>();

let music: HTMLAudioElement | null = null;
let bell: HTMLAudioElement | null = null;
let ctx: AudioContext | null = null;
let musicGain: GainNode | null = null;
let bellPlayed = false;
let userPaused = false;
let fadeTimer: ReturnType<typeof setInterval> | null = null;
let pauseTimer: ReturnType<typeof setTimeout> | null = null;
let delayTimer: ReturnType<typeof setTimeout> | null = null;

const set = (patch: Partial<AudioStatus>) => {
  const next = { ...status, ...patch };
  if (next.started === status.started && next.playing === status.playing && next.muted === status.muted && next.error === status.error) return;
  status = next;
  listeners.forEach((l) => l());
};

export const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getSnapshot = () => status;
export const getServerSnapshot = () => initial;

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function ensureElements() {
  if (music && bell) return;
  music = new Audio(event.audio.music);
  music.loop = true;
  music.preload = "auto";
  music.setAttribute("playsinline", "");
  bell = new Audio(event.audio.bell);
  bell.loop = false;
  bell.preload = "auto";

  music.addEventListener("playing", () => set({ playing: true, error: false }));
  music.addEventListener("pause", () => set({ playing: false }));
  music.addEventListener("error", () => set({ playing: false, error: true }));
  bell.addEventListener("error", () => { /* a missing bell must never block the music */ });
}

/** Must run inside the click handler: iOS only unlocks Web Audio from a user gesture. */
function ensureGraph() {
  if (ctx || !music || !bell) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    ctx.createMediaElementSource(music).connect(musicGain).connect(ctx.destination);
    const bellGain = ctx.createGain();
    bellGain.gain.value = BELL_GAIN;
    ctx.createMediaElementSource(bell).connect(bellGain).connect(ctx.destination);
  } catch {
    ctx = null; musicGain = null; // fall back to element.volume
  }
}

function clearFade() {
  if (fadeTimer) clearInterval(fadeTimer);
  fadeTimer = null;
}

/** Smoothly move the flute volume to `target` over `ms` (after an optional delay). */
function fadeTo(target: number, ms: number, delayMs = 0) {
  if (!music) return;
  clearFade();
  if (delayTimer) clearTimeout(delayTimer);
  if (reduceMotion()) { ms = 0; delayMs = 0; }

  const run = () => {
    if (!music) return;
    if (musicGain && ctx) {
      const g = musicGain.gain, t = ctx.currentTime;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      if (ms === 0) g.setValueAtTime(target, t);
      else g.linearRampToValueAtTime(target, t + ms / 1000);
      return;
    }
    const from = music.volume, t0 = performance.now();
    if (ms === 0) { music.volume = target; return; }
    fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      music!.volume = Math.max(0, Math.min(1, from + (target - from) * p));
      if (p >= 1) clearFade();
    }, 50);
  };
  if (delayMs > 0) delayTimer = setTimeout(run, delayMs); else run();
}

const play = async (delayMs = 0) => {
  if (!music) return;
  if (pauseTimer) { clearTimeout(pauseTimer); pauseTimer = null; }
  try {
    if (ctx?.state === "suspended") await ctx.resume();
    await music.play();
    fadeTo(event.audio.volume, FADE_IN_MS, delayMs);
  } catch {
    // Autoplay blocked or file missing: stay honest, the player will show it as paused / unavailable.
    set({ playing: false });
  }
};

/** Call directly from the "आमंत्रण खोलें" click. Safe to call more than once: bell plays only once. */
export function start() {
  if (typeof window === "undefined") return;
  ensureElements();
  if (status.started) return;
  ensureGraph();
  set({ started: true });
  userPaused = false;

  if (!bellPlayed && bell) {
    bellPlayed = true;
    if (!musicGain) bell.volume = BELL_GAIN;
    bell.currentTime = 0;
    bell.play().catch(() => {});
  }
  if (music) {
    if (musicGain) musicGain.gain.value = 0; else music.volume = 0;
    void play(FLUTE_DELAY_MS);
  }
}

export function togglePlay() {
  if (!music || !status.started) return;
  if (music.paused) {
    userPaused = false;
    if (!musicGain) music.volume = 0;
    void play();
  } else {
    userPaused = true;
    fadeTo(0, FADE_OUT_MS);
    if (pauseTimer) clearTimeout(pauseTimer);
    pauseTimer = setTimeout(() => { music?.pause(); pauseTimer = null; }, reduceMotion() ? 0 : FADE_OUT_MS + 50);
  }
}

export function toggleMute() {
  if (!music || !status.started) return;
  music.muted = !music.muted;
  set({ muted: music.muted });
  // Unmuting is an explicit action: bring the music back if it had stopped without the visitor pausing it.
  if (!music.muted && music.paused && !userPaused) void play();
}
