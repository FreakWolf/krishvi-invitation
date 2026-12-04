"use client";
import { CalendarPlus, Check, Copy, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { event, fill } from "../config/event";
import { Cradle, Divider } from "./Art";
import Credits from "./Credits";
import { GarlandBand, Medallion, ParallaxBg } from "./Frames";
import Reveal from "./Reveal";
import { downloadCalendar, pageUrl, whatsappRsvpUrl, whatsappShareUrl } from "../lib/utils";

export default function Closing() {
  const [copied, setCopied] = useState(false);
  const c = event.closing;

  const copy = async () => {
    const url = pageUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const t = document.createElement("textarea");
      t.value = url; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const btn = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-bold transition-colors";
  const ghost = `${btn} border border-gold/70 text-ivory hover:bg-gold/15`;

  return (
    <section className="relative overflow-hidden bg-[#3b1414] px-5 pb-28 pt-32 text-ivory" aria-labelledby="close-h">
      <ParallaxBg name="diya" overlay="bg-gradient-to-b from-[#3b1414] via-[#3b1414]/80 to-[#2a0d0d]" className="opacity-60" />
      <GarlandBand className="absolute inset-x-0 top-0 h-24 sm:h-28" />

      <Reveal className="relative mx-auto flex max-w-md flex-col items-center text-center">
        <div className="relative">
          <div aria-hidden className="glow absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(240,213,138,.45),transparent_68%)]" />
          <div className="relative grid h-60 w-60 place-items-center rounded-full bg-gradient-to-b from-[#f6dd96] via-[#c49a45] to-[#8f6a22] p-[5px] shadow-2xl sm:h-64 sm:w-64">
            <div className="grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle,#fffaf0,#efdcb4)] ring-2 ring-[#3b1414]/40">
              <Cradle className="w-[78%]" />
            </div>
          </div>
          <Medallion name="diya" position="42% 50%" className="absolute -bottom-2 -left-10 h-[4.5rem] w-[4.5rem]" />
          <Medallion name="diya" position="42% 50%" className="absolute -bottom-2 -right-10 h-[4.5rem] w-[4.5rem]" />
        </div>

        <h2 id="close-h" className="mt-12 font-serif text-2xl font-bold leading-snug sm:text-3xl">{c.line1}</h2>
        <Divider className="mx-auto my-4 w-40" />
        <p className="text-lg leading-8 text-[#ead9b8]">{fill(c.line2)}</p>
        <p className="foil mt-8 font-serif text-3xl font-bold">{c.end}</p>
      </Reveal>

      <Reveal className="relative mx-auto mt-12 grid max-w-sm gap-3 md:max-w-2xl md:grid-cols-2">
        <a href={whatsappShareUrl()} onClick={(e) => { e.currentTarget.href = whatsappShareUrl(); }} target="_blank" rel="noopener noreferrer" className={`${btn} btn-gold shine`}>
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp पर शेयर करें
        </a>
        <a href={whatsappRsvpUrl()} onClick={(e) => { e.currentTarget.href = whatsappRsvpUrl(); }} target="_blank" rel="noopener noreferrer" className={`${btn} bg-ivory text-maroon hover:bg-cream`}>
          <Send className="h-5 w-5" aria-hidden /> WhatsApp पर उपस्थिति बताएं (RSVP)
        </a>
        <button type="button" onClick={copy} className={ghost} aria-live="polite">
          {copied ? <Check className="h-5 w-5 text-[#f0d58a]" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
          {copied ? "लिंक कॉपी हो गया" : "आमंत्रण लिंक कॉपी करें"}
        </button>
        <button type="button" onClick={downloadCalendar} className={ghost}>
          <CalendarPlus className="h-5 w-5" aria-hidden /> कैलेंडर में जोड़ें
        </button>
      </Reveal>

      <div className="relative"><Credits /></div>
    </section>
  );
}
