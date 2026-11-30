import React from "react";
import { ArrowLeft } from "lucide-react";
import { QUADRANTS, getQuadrant } from "../content/meta";
import { panggilan } from "../content/scripts";

// Layout: top row = Bisa cukup (Q3, Q4), bottom row = Bisa belum cukup (Q1, Q2).
const GRID = ["Q3", "Q4", "Q1", "Q2"];

export default function TeamMatrix({ members, onBack, onOpen }) {
  const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
  members.forEach((m) => byQ[getQuadrant(m.competency, m.commitment).id].push(m));
  const priority = [...byQ.Q1, ...byQ.Q3].filter((m) => !m.history?.length);

  return (
    <div className="pb-16">
      <button type="button" onClick={onBack} className="-ml-2 mb-4 flex items-center gap-1 rounded-lg px-2 py-2 text-[15px] font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-5 w-5" /> Tim saya
      </button>
      <h1 className="mb-1 font-serif text-[28px] font-semibold text-ink">Peta tim</h1>
      <p className="mb-5 text-[15px] text-muted">Ketuk nama untuk membuka naskahnya.</p>

      <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
        <div />
        <div className="text-center text-[12px] font-semibold uppercase tracking-wide text-muted">Mau belum cukup</div>
        <div className="text-center text-[12px] font-semibold uppercase tracking-wide text-muted">Mau cukup</div>
        {[0, 1].map((row) => (
          <React.Fragment key={row}>
            <div className="flex items-center justify-center text-[12px] font-semibold uppercase tracking-wide text-muted [writing-mode:vertical-rl] rotate-180">
              {row === 0 ? "Bisa cukup" : "Bisa belum cukup"}
            </div>
            {GRID.slice(row * 2, row * 2 + 2).map((qid) => {
              const q = QUADRANTS[qid];
              return (
                <div key={qid} className="min-h-[140px] rounded-2xl p-3" style={{ background: q.soft }}>
                  <div className="mb-2 text-[13px] font-semibold" style={{ color: q.tone }}>
                    {q.label} · {byQ[qid].length}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {byQ[qid].map((m) => (
                      <button key={m.id} type="button" onClick={() => onOpen(m)} className="rounded-full bg-white px-3 py-1.5 text-[14px] text-ink shadow-sm hover:shadow">
                        {panggilan(m)}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {priority.length > 0 && (
        <div className="mt-6 rounded-2xl border border-line-cream bg-white p-5">
          <div className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-gold-deep">Prioritas minggu ini</div>
          <p className="text-[16px] leading-relaxed text-ink">
            Mulai dari {priority.map((m) => panggilan(m)).join(", ")}. Dua situasi ini paling cepat memburuk kalau didiamkan.
          </p>
        </div>
      )}
    </div>
  );
}
