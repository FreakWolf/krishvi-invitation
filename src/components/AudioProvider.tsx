"use client";
import { useSyncExternalStore } from "react";
import * as controller from "../lib/audioController";

/** Reads the single audio controller; the controller lives outside React so re-renders never touch playback. */
export function useAudio() {
  const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getServerSnapshot);
  return { ...s, start: controller.start, togglePlay: controller.togglePlay, toggleMute: controller.toggleMute };
}
