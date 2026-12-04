"use client";
import { CalendarPlus, Check, Copy, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { event, fill } from "../config/event";
import { Cradle, Diya, Divider, FlowerStrand, Garland } from "./Art";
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

  const btn = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-bold";

  return (
    <section className="relative overflow-hidden bg-cream px-5 pb-28 pt-16" aria-labelledby="close-h">
      <FlowerStrand className="pointer-events-none absolute left-3 top-0 w-5 opacity-90" length={5} />
      <FlowerStrand className="pointer-events-none absolute right-3 top-0 w-5 opacity-90" length={7} />

      <Reveal className="mx-auto max-w-md text-center">
        <h2 id="close-h" className="font-serif text-2xl font-bold leading-snug text-maroon">{c.line1}</h2>
        <Divider className="mx-auto my-3 w-40" />
        <p className="leading-8 text-maroon/90">{fill(c.line2)}</p>
        <p className="mt-5 text-sm text-forest">{c.invited}</p>
        <p className="font-serif text-xl font-bold text-maroon">{c.family}</p>
      </Reveal>

      <Reveal className="relative mx-auto mt-8 max-w-sm md:max-w-md">
        <div className="relative">
          <Garland className="mx-auto w-full" />
          <Cradle className="relative z-10 mx-auto -mt-4 w-[78%]" />
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-2">
            <Diya className="w-14" />
            <Diya className="w-10" />
            <Diya className="w-10" />
            <Diya className="w-14" />
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-8 max-w-md text-center">
        <p className="gold-text font-serif text-2xl font-bold">{c.end}</p>
      </Reveal>

      <Reveal className="mx-auto mt-10 grid max-w-sm gap-3 md:max-w-2xl md:grid-cols-2">
        <a href={whatsappShareUrl()} onClick={(e) => { e.currentTarget.href = whatsappShareUrl(); }} target="_blank" rel="noopener noreferrer" className={`${btn} btn-maroon`}>
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp पर शेयर करें
        </a>
        <button type="button" onClick={copy} className={`${btn} btn-outline`} aria-live="polite">
          {copied ? <Check className="h-5 w-5 text-forest" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
          {copied ? "लिंक कॉपी हो गया" : "आमंत्रण लिंक कॉपी करें"}
        </button>
        <button type="button" onClick={downloadCalendar} className={`${btn} btn-outline`}>
          <CalendarPlus className="h-5 w-5" aria-hidden /> कैलेंडर में जोड़ें
        </button>
        <a href={whatsappRsvpUrl()} onClick={(e) => { e.currentTarget.href = whatsappRsvpUrl(); }} target="_blank" rel="noopener noreferrer" className={`${btn} btn-gold`}>
          <Send className="h-5 w-5" aria-hidden /> WhatsApp पर उपस्थिति बताएं (RSVP)
        </a>
      </Reveal>
    </section>
  );
}
