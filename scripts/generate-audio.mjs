// Synthesises original, royalty-free audio (no third-party samples, so no licence issues).
// Output: public/audio/background-flute.mp3 and public/audio/temple-bell.mp3
// Replace these files with Pixabay tracks any time (keep the same names).
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
// lamejs' CommonJS entry is broken; load the prebuilt bundle instead.
const lamejs = new Function(fs.readFileSync(require.resolve("lamejs/lame.all.js"), "utf8") + "; return lamejs;")();
const SR = 32000;

function encode(samples, path) {
  const enc = new lamejs.Mp3Encoder(1, SR, 96);
  const pcm = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) pcm[i] = Math.max(-1, Math.min(1, samples[i])) * 32767;
  const out = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const b = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (b.length) out.push(Buffer.from(b));
  }
  out.push(Buffer.from(enc.flush()));
  fs.writeFileSync(path, Buffer.concat(out));
}

// Temple bell: inharmonic partials with exponential decay
function bell() {
  const dur = 5, n = SR * dur, s = new Float32Array(n);
  const f0 = 523.25;
  const parts = [[1, 1, 3.5], [2.0, 0.6, 3], [2.76, 0.5, 2.2], [5.4, 0.3, 1.6], [8.93, 0.15, 1.2]];
  for (let i = 0; i < n; i++) {
    const t = i / SR; let v = 0;
    for (const [r, a, d] of parts) v += a * Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-d * t);
    s[i] = v * 0.35 * Math.min(1, t * 400);
  }
  return s;
}

// Bansuri-like flute phrase in Raag Bhoopali with a tanpura drone. ~32s, fades at both ends so it loops softly.
function flute() {
  const dur = 32, n = SR * dur, s = new Float32Array(n);
  const Sa = 261.63;
  const sc = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3, S2: 2, D_: 5 / 6 };
  const mel = [["G",2],["P",1],["D",1],["P",2],["G",2],["R",1],["G",1],["S",4],
    ["G",2],["P",2],["D",2],["S2",2],["D",1],["P",1],["G",2],["R",2],["G",1],["S",1],["D_",4],
    ["S",2],["R",1],["G",1],["P",3],["G",1],["D",2],["P",2],["G",2],["R",1],["S",1],["S",4]];
  const totalBeats = mel.reduce((a, m) => a + m[1], 0);
  const beat = (dur - 3) / totalBeats;
  let t0 = 0.5;
  for (const [nt, b] of mel) {
    const len = b * beat, f = Sa * sc[nt];
    const i0 = Math.floor(t0 * SR), i1 = Math.min(n, Math.floor((t0 + len) * SR));
    let ph = 0;
    for (let i = i0; i < i1; i++) {
      const t = (i - i0) / SR;
      const vib = 1 + 0.004 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, t * 2);
      ph += 2 * Math.PI * f * vib / SR;
      const env = Math.min(1, t / 0.08) * Math.min(1, (len - t) / 0.25);
      const breath = (Math.random() - 0.5) * 0.04;
      s[i] += (Math.sin(ph) + 0.28 * Math.sin(2 * ph) + 0.08 * Math.sin(3 * ph) + breath) * env * 0.32;
    }
    t0 += len;
  }
  // tanpura: Pa, Sa, Sa, low Sa
  const ratios = [0.75, 1, 1, 0.5];
  for (let c = 0; c < dur / 4; c++) ratios.forEach((r, k) => {
    const i0 = Math.floor((c * 4 + k) * SR), f = Sa * 0.5 * r;
    for (let i = i0; i < Math.min(n, i0 + SR * 3); i++) {
      const t = (i - i0) / SR;
      let v = 0; for (let h = 1; h <= 6; h++) v += Math.sin(2 * Math.PI * f * h * t) / h;
      s[i] += v * 0.07 * Math.exp(-1.1 * t) * Math.min(1, t * 80);
    }
  });
  // reverb
  const d = Math.floor(SR * 0.19);
  for (let i = d; i < n; i++) s[i] += s[i - d] * 0.32;
  // fade in/out + normalise
  const fade = SR * 1.5;
  let max = 0; for (const v of s) max = Math.max(max, Math.abs(v));
  for (let i = 0; i < n; i++) {
    const w = Math.min(1, i / fade, (n - 1 - i) / fade);
    s[i] = (s[i] / max) * 0.85 * w;
  }
  return s;
}
fs.mkdirSync("public/audio", { recursive: true });
encode(bell(), "public/audio/temple-bell.mp3");
encode(flute(), "public/audio/background-flute.mp3");
console.log("audio generated");
