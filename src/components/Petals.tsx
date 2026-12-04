"use client";
import { useEffect, useState } from "react";

const COUNT = 10;
/** Subtle falling petals. Deterministic values, rendered after mount, hidden for reduced-motion users. */
export default function Petals() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] overflow-hidden motion-reduce:hidden">
      {Array.from({ length: COUNT }).map((_, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-[60%_40%_60%_40%]"
          style={{
            left: `${(i * 97) % 100}%`,
            width: 9 + (i % 4) * 2, height: 12 + (i % 3) * 3,
            background: i % 3 !== 0 ? "#f2a31b" : "#c3405c",
            opacity: 0,
            ["--dx" as string]: `${(i % 2 ? 1 : -1) * (30 + i * 6)}px`,
            animation: `fall ${14 + (i % 5) * 3}s linear ${i * 1.7}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
