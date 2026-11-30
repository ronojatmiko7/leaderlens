import React from "react";
import { Plus, LayoutGrid, CalendarClock, ChevronRight } from "lucide-react";
import { Button } from "../components/ui";
import { getQuadrant, DEMO_PEOPLE } from "../content/meta";
import { panggilan } from "../content/scripts";
import { formatCheck, isOverdue, timeAgo } from "../lib/format";

const statusLine = (m) => {
  if (m.nextCheckAt) return { text: `Cek ${formatCheck(m.nextCheckAt)}`, urgent: isOverdue(m.nextCheckAt) };
  const last = m.history && m.history[m.history.length - 1];
  if (last) return { text: `Terakhir ngobrol ${timeAgo(last.at)}`, urgent: false };
  return { text: "Belum ngobrol", urgent: false };
};

const rank = (m) => {
  if (m.nextCheckAt && isOverdue(m.nextCheckAt)) return [0, m.nextCheckAt];
  if (m.nextCheckAt) return [1, m.nextCheckAt];
  const q = getQuadrant(m.competency, m.commitment).id;
  if (!m.history?.length && (q === "Q1" || q === "Q3")) return [2, 0];
  return [3, 0];
};

const sortPeople = (list) =>
  [...list].sort((a, b) => {
    const [ra, ta] = rank(a);
    const [rb, tb] = rank(b);
    if (ra !== rb) return ra - rb;
    if (ta !== tb) return ta - tb;
    return (a.name || "").localeCompare(b.name || "");
  });

const PersonCard = ({ person, onOpen, subtitle }) => {
  const q = getQuadrant(person.competency, person.commitment);
  const s = statusLine(person);
  return (
    <button
      type="button"
      onClick={() => onOpen(person)}
      className="flex w-full items-center gap-4 rounded-2xl border border-line-cream bg-white p-4 text-left transition-colors hover:border-ink/30"
    >
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold" style={{ background: q.soft, color: q.tone }}>
        {(person.name || "?").trim()[0]?.toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[17px] font-semibold text-ink">{panggilan(person)}</div>
        <div className="truncate text-[14px] text-muted">{subtitle || person.role || q.label}</div>
        {!person.demo && (
          <div className={`mt-1 flex items-center gap-1.5 text-[14px] ${s.urgent ? "font-semibold text-gold-deep" : "text-mutedsoft"}`}>
            {person.nextCheckAt && <CalendarClock className="h-3.5 w-3.5" />}
            {s.text}
          </div>
        )}
      </div>
      <ChevronRight className="h-5 w-5 flex-shrink-0 text-mutedsoft" />
    </button>
  );
};

export default function Home({ members, managerProfile, loading, onOpen, onAdd, onMatrix }) {
  const first = (managerProfile?.full_name || "").split(" ")[0];
  const people = sortPeople(members);
  const overdue = people.filter((m) => m.nextCheckAt && isOverdue(m.nextCheckAt));

  return (
    <div className="pb-28">
      <div className="mb-6">
        {first && <div className="text-[15px] text-muted">Halo, {first}</div>}
        <h1 className="font-serif text-[28px] font-semibold leading-tight text-ink">Siapa yang mau diajak ngobrol?</h1>
        {overdue.length > 0 && (
          <p className="mt-2 text-[15px] font-medium text-gold-deep">
            {overdue.length} jadwal cek sudah lewat. Mulai dari {panggilan(overdue[0])}.
          </p>
        )}
      </div>

      {loading ? (
        <p className="text-[15px] text-muted">Memuat tim...</p>
      ) : people.length === 0 ? (
        <div className="space-y-6">
          <div className="rounded-2xl bg-navy p-6 text-cream">
            <p className="font-serif text-xl">Mulai dari satu orang yang paling bikin pusing hari ini.</p>
            <p className="mt-2 text-[15px] text-slate-300">Dua menit untuk isi, langsung dapat kalimat pembukanya.</p>
            <Button variant="gold" className="mt-5" onClick={onAdd}>
              <Plus className="h-5 w-5" /> Tambah orang
            </Button>
          </div>
          <div>
            <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-muted">Atau lihat contoh dulu</h2>
            <div className="space-y-3">
              {DEMO_PEOPLE.map((p) => (
                <PersonCard key={p.id} person={p} onOpen={onOpen} subtitle={p.tagline} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {people.map((m) => (
            <PersonCard key={m.id} person={m} onOpen={onOpen} />
          ))}

          <div className="flex flex-wrap gap-2 pt-4">
            {people.length >= 3 ? (
              <Button variant="ghost" onClick={onMatrix}>
                <LayoutGrid className="h-5 w-5" /> Lihat peta tim
              </Button>
            ) : (
              <p className="text-[14px] text-mutedsoft">Peta tim muncul setelah ada 3 orang.</p>
            )}
          </div>

          <details className="pt-4">
            <summary className="cursor-pointer text-[14px] text-muted">Lihat contoh naskah</summary>
            <div className="mt-3 space-y-3">
              {DEMO_PEOPLE.map((p) => (
                <PersonCard key={p.id} person={p} onOpen={onOpen} subtitle={p.tagline} />
              ))}
            </div>
          </details>
        </div>
      )}

      {people.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-cream bg-cream/95 px-4 py-3 backdrop-blur hide-on-print">
          <div className="mx-auto max-w-2xl">
            <Button variant="gold" className="w-full" onClick={onAdd}>
              <Plus className="h-5 w-5" /> Tambah orang
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

