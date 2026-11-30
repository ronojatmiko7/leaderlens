// "Tambah ke kalender" for a check-in. iPhone/iPad/Mac get an .ics file (opens Apple Calendar);
// everyone else gets a Google Calendar link. The phone's own calendar then sends the reminder.

const DURATION_MIN = 15;

const utcStamp = (ts) => new Date(ts).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export const isApple = () =>
  typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || /Macintosh/.test(navigator.userAgent));

export function buildEvent({ who, at, agreement, link }) {
  const title = `1-on-1: cek dengan ${who}`;
  const lines = [];
  if (agreement) lines.push(`Yang disepakati: ${agreement}`);
  if (link) lines.push(`Buka naskahnya: ${link}`);
  return { title, start: at, end: at + DURATION_MIN * 60 * 1000, details: lines.join("\n") };
}

export function googleCalendarUrl(ev) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${utcStamp(ev.start)}/${utcStamp(ev.end)}`,
    details: ev.details,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

const icsEscape = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export function icsText(ev, uid) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LeaderLens//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}@leaderlens`,
    `DTSTAMP:${utcStamp(Date.now())}`,
    `DTSTART:${utcStamp(ev.start)}`,
    `DTEND:${utcStamp(ev.end)}`,
    `SUMMARY:${icsEscape(ev.title)}`,
    `DESCRIPTION:${icsEscape(ev.details)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(ev.title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function addToCalendar(ev, uid) {
  if (isApple()) {
    const blob = new Blob([icsText(ev, uid)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cek-1on1.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } else {
    const a = document.createElement("a");
    a.href = googleCalendarUrl(ev);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}
