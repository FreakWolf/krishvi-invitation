import { event, fill } from "../config/event";

export const pageUrl = () =>
  typeof window === "undefined" ? event.siteUrl : event.siteUrl || window.location.origin + window.location.pathname;

const vars = () => ({ url: pageUrl(), date: event.date.display, address: event.venue.lines.join(" ") });

export const whatsappShareUrl = () =>
  `https://wa.me/?text=${encodeURIComponent(fill(event.share.message, vars()))}`;

export const whatsappRsvpUrl = () => {
  const text = encodeURIComponent(fill(event.share.rsvpMessage, vars()));
  return event.share.rsvpPhone ? `https://wa.me/${event.share.rsvpPhone}?text=${text}` : `https://wa.me/?text=${text}`;
};

const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
/** RFC 5545: lines must be folded at 75 octets (never inside a UTF-8 character). */
function fold(line: string) {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "", curBytes = 0, limit = 75;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (curBytes + b > limit) { out.push(cur); cur = ""; curBytes = 0; limit = 74; }
    cur += ch; curBytes += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}
const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function downloadCalendar() {
  const s = event.schedule;
  const at = (t: string) => new Date(`${event.date.iso}T${t}:00${event.date.utcOffset}`);
  const last = s[s.length - 1];
  const start = at(s[0].start);
  const end = at(last.end);
  const en = ["Naming ceremony and puja", "Bhajan and kirtan", "Lunch"];
  const desc = [`${event.babyName} - ${event.title}`, ...s.map((x, i) => `${x.label}: ${x.title} (${en[i] ?? ""})`), `Map: ${event.venue.mapsUrl}`].join("\n");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Krishvi Invitation//HI", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${event.date.iso}-${event.babyName.toLowerCase()}@invitation`,
    `DTSTAMP:${icsDate(new Date())}`, `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsEscape(`${event.babyName} \u2014 ${event.title}`)}`,
    `LOCATION:${icsEscape(event.venue.lines.join(" "))}`,
    `DESCRIPTION:${icsEscape(desc)}`, `URL:${event.venue.mapsUrl}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].map(fold).join("\r\n") + "\r\n";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "krishvi-namkaran.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
