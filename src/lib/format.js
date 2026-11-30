const DAY = 24 * 60 * 60 * 1000;

export const startOfDay = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export function formatCheck(ts, now = Date.now()) {
  if (!ts) return null;
  const d = new Date(ts);
  const jam = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(".", ":");
  const diffDays = Math.round((startOfDay(ts) - startOfDay(now)) / DAY);
  if (diffDays === 0) return `Hari ini ${jam}`;
  if (diffDays === 1) return `Besok ${jam}`;
  if (diffDays === -1) return `Kemarin ${jam}`;
  const tgl = d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" });
  return `${tgl}, ${jam}`;
}

export function formatDate(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function timeAgo(ts, now = Date.now()) {
  if (!ts) return "";
  const days = Math.floor((startOfDay(now) - startOfDay(ts)) / DAY);
  if (days <= 0) return "hari ini";
  if (days === 1) return "kemarin";
  if (days < 7) return `${days} hari lalu`;
  if (days < 30) return `${Math.floor(days / 7)} minggu lalu`;
  return `${Math.floor(days / 30)} bulan lalu`;
}

export const isOverdue = (ts, now = Date.now()) => ts && ts < now;

// Value for <input type="datetime-local"> in local time.
export function toLocalInput(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function defaultNextCheck(now = Date.now()) {
  const d = new Date(now + 7 * DAY);
  d.setHours(10, 0, 0, 0);
  return d.getTime();
}

export const normaliseNotes = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter((n) => n && String(n).trim());

export function normaliseMember(m) {
  return {
    ...m,
    sapaan: m.sapaan || "nama",
    disc: m.disc || "?",
    kasus: m.kasus || "",
    history: Array.isArray(m.history) ? m.history : [],
    nextCheckAt: m.nextCheckAt ? Number(m.nextCheckAt) : null,
    competency: Number(m.competency) || 1,
    commitment: Number(m.commitment) || 1,
    competencyNotes: normaliseNotes(m.competencyNotes),
    commitmentNotes: normaliseNotes(m.commitmentNotes),
  };
}
