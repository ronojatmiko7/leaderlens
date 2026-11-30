import React, { useMemo, useState } from "react";
import { ArrowLeft, Pencil, Trash2, Copy, Printer, CircleCheck, ChevronDown, CalendarClock, CalendarPlus } from "lucide-react";
import { Button, Chip, Label, QuadrantTag, ScriptText, Sheet, Rating } from "../components/ui";
import { getQuadrant, DISC } from "../content/meta";
import { getScript, panggilan } from "../content/scripts";
import { formatCheck, formatDate, isOverdue, toLocalInput, defaultNextCheck } from "../lib/format";
import { buildEvent, addToCalendar } from "../lib/calendar";

const BRANCHES = [
  { id: "diam", label: "Diam" },
  { id: "ngeles", label: "Mengelak" },
  { id: "baper", label: "Tersinggung" },
];

export function waMessage(person, script) {
  const last = person.history && person.history[person.history.length - 1];
  const nama = panggilan(person);
  if (last && last.agreement) {
    const when = person.nextCheckAt ? formatCheck(person.nextCheckAt).replace(/^(Hari ini|Besok|Kemarin)/, (m) => m.toLowerCase()) : "";
    const cek = when ? ` Kita cek lagi ${when}.` : "";
    const agreed = last.agreement.trim().replace(/[.!\s]+$/, "");
    return `${nama}, terima kasih untuk obrolan tadi. Yang kita sepakati: ${agreed}.${cek}`;
  }
  return `${nama}, terima kasih untuk obrolan tadi. ${script.sepakat}`;
}

function addCheckToCalendar(person) {
  if (!person.nextCheckAt) return;
  const last = person.history && person.history[person.history.length - 1];
  const link = person.demo ? window.location.origin : `${window.location.origin}/orang/${encodeURIComponent(person.id)}`;
  addToCalendar(buildEvent({ who: panggilan(person), at: person.nextCheckAt, agreement: last?.agreement, link }), `${person.id}-${person.nextCheckAt}`);
}

const Card = ({ label, children, tone }) => (
  <section className="rounded-2xl border border-line-cream bg-white p-5" style={tone ? { borderLeft: `4px solid ${tone}` } : undefined}>
    <div className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted">{label}</div>
    {children}
  </section>
);

function AfterTalkSheet({ person, onClose, onSave, saving }) {
  const [agreement, setAgreement] = useState("");
  const [nextCheck, setNextCheck] = useState(toLocalInput(defaultNextCheck()));
  const [competency, setCompetency] = useState(person.competency);
  const [commitment, setCommitment] = useState(person.commitment);
  const changed = competency !== person.competency || commitment !== person.commitment;
  const newQ = getQuadrant(competency, commitment);

  return (
    <Sheet
      title="Gimana obrolannya?"
      onClose={onClose}
      footer={
        <Button
          variant="gold"
          className="w-full"
          disabled={!agreement.trim() || saving}
          onClick={() => onSave({ agreement: agreement.trim(), nextCheckAt: nextCheck ? new Date(nextCheck).getTime() : null, competency, commitment })}
        >
          {saving ? "Menyimpan..." : "Simpan"}
        </Button>
      }
    >
      <div className="space-y-6">
        <div>
          <Label hint="Tulis singkat: apa, sampai kapan.">Apa yang disepakati?</Label>
          <textarea
            autoFocus
            rows={3}
            className="w-full rounded-xl border border-line-cream bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-navy"
            placeholder="Contoh: laporan stok dicek ulang sebelum dikirim, mulai Senin"
            value={agreement}
            onChange={(e) => setAgreement(e.target.value)}
          />
        </div>
        <div>
          <Label>Cek lagi kapan?</Label>
          <input
            type="datetime-local"
            className="w-full rounded-xl border border-line-cream bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-navy"
            value={nextCheck}
            onChange={(e) => setNextCheck(e.target.value)}
          />
        </div>
        <div className="space-y-5 rounded-2xl bg-cream2 p-4">
          <p className="text-[14px] text-muted">Setelah ngobrol, apakah penilaian Anda berubah?</p>
          <Rating dim="bisa" label="Bisa" value={competency} onChange={setCompetency} />
          <Rating dim="mau" label="Mau" value={commitment} onChange={setCommitment} />
          {changed && (
            <p className="text-[14px] text-ink">
              Naskah berikutnya menyesuaikan: <strong>{newQ.label}</strong>.
            </p>
          )}
        </div>
      </div>
    </Sheet>
  );
}

function PrintSheet({ person, script, q, managerProfile }) {
  const disc = DISC[person.disc] || DISC["?"];
  const Row = ({ label, text }) => (
    <div style={{ marginBottom: "10pt" }}>
      <div style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#555" }}>{label}</div>
      <div style={{ fontSize: "11pt", lineHeight: 1.45 }}>{text}</div>
    </div>
  );
  return (
    <div className="print-only">
      <div style={{ borderBottom: "1.5pt solid #0E131B", paddingBottom: "6pt", marginBottom: "12pt" }}>
        <div style={{ fontSize: "9pt", color: "#555" }}>Persiapan 1-on-1 · {formatDate(Date.now())}{managerProfile?.full_name ? ` · ${managerProfile.full_name}` : ""}</div>
        <div style={{ fontSize: "18pt", fontWeight: 700 }}>{panggilan(person)}{person.role ? ` · ${person.role}` : ""}</div>
        <div style={{ fontSize: "10pt" }}>{q.label} · Gaya: {disc.full}</div>
      </div>
      <Row label="Kalimat pembuka" text={script.pembuka} />
      <Row label="Isi obrolan" text={script.inti} />
      <Row label="Kalau dia diam" text={script.diam} />
      <Row label="Kalau dia mengelak" text={script.ngeles} />
      <Row label="Kalau dia tersinggung" text={script.baper} />
      <Row label="Kalimat kesepakatan" text={script.sepakat} />
      {script.lanjut && <Row label="Kalau belum ada perubahan" text={script.lanjut} />}
      <Row label="Yang jangan diucapkan" text={script.jangan.join(" ")} />
      <div style={{ marginTop: "14pt", borderTop: "0.75pt solid #999", paddingTop: "8pt" }}>
        <div style={{ fontSize: "9pt", fontWeight: 700, textTransform: "uppercase", color: "#555" }}>Yang disepakati</div>
        <div style={{ height: "48pt", borderBottom: "0.75pt dotted #999" }} />
        <div style={{ fontSize: "9pt", marginTop: "6pt", color: "#555" }}>Cek lagi tanggal: ____________ jam: ________</div>
      </div>
    </div>
  );
}

export default function ScriptView({ person, managerProfile, onBack, onEdit, onDelete, onAfterTalk, onCopy, onAddOwn, saving }) {
  const q = getQuadrant(person.competency, person.commitment);
  const script = useMemo(() => getScript(person, q.id), [person, q.id]);
  const disc = DISC[person.disc] || DISC["?"];
  const [branch, setBranch] = useState(null);
  const [whyOpen, setWhyOpen] = useState(false);
  const [afterOpen, setAfterOpen] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const history = [...(person.history || [])].reverse();

  const save = async (entry) => {
    const ok = await onAfterTalk(person, entry);
    if (ok) {
      setAfterOpen(false);
      setJustSaved(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="pb-36">
      <div className="hide-on-print">
        <div className="mb-4 flex items-center justify-between">
          <button type="button" onClick={onBack} className="-ml-2 flex items-center gap-1 rounded-lg px-2 py-2 text-[15px] font-medium text-muted hover:text-ink">
            <ArrowLeft className="h-5 w-5" /> Tim saya
          </button>
          {!person.demo && (
            <div className="flex gap-1">
              <button type="button" onClick={onEdit} className="rounded-lg p-2.5 text-muted hover:bg-cream2 hover:text-ink" aria-label="Ubah data">
                <Pencil className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => setConfirmDelete(true)} className="rounded-lg p-2.5 text-muted hover:bg-cream2 hover:text-ink" aria-label="Hapus">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {person.demo && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-4 text-cream">
            <p className="text-[15px]">Ini contoh. Coba dengan orang di tim Anda.</p>
            <Button variant="gold" onClick={onAddOwn}>Tambah orang</Button>
          </div>
        )}

        {justSaved && (
          <div className="mb-4 rounded-2xl border border-line-cream bg-white p-5">
            <div className="mb-1 flex items-center gap-2 font-semibold text-ink">
              <CircleCheck className="h-5 w-5 text-[#2F5D50]" /> Tersimpan
            </div>
            <p className="mb-3 text-[15px] text-muted">
              Kirim ringkasan kesepakatannya ke {panggilan(person)}, lalu pasang pengingat cek di kalender Anda.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => onCopy(waMessage(person, script))}>
                <Copy className="h-4 w-4" /> Salin untuk WA
              </Button>
              {person.nextCheckAt && (
                <Button variant="ghost" onClick={() => addCheckToCalendar(person)}>
                  <CalendarPlus className="h-4 w-4" /> Tambah ke kalender
                </Button>
              )}
            </div>
          </div>
        )}

        <header className="mb-5">
          <h1 className="font-serif text-3xl font-semibold text-ink">{panggilan(person)}</h1>
          {person.role && <div className="mt-0.5 text-[15px] text-muted">{person.role}</div>}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <QuadrantTag q={q} />
            <span className="rounded-full bg-cream2 px-3 py-1 text-[13px] font-semibold text-ink">{disc.full}</span>
          </div>
          {person.nextCheckAt && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className={`flex items-center gap-2 text-[15px] ${isOverdue(person.nextCheckAt) ? "font-semibold text-gold-deep" : "text-muted"}`}>
                <CalendarClock className="h-4 w-4" /> Cek lagi: {formatCheck(person.nextCheckAt)}
              </span>
              {!isOverdue(person.nextCheckAt) && (
                <button type="button" onClick={() => addCheckToCalendar(person)} className="flex items-center gap-1 text-[14px] font-medium text-gold-deep">
                  <CalendarPlus className="h-4 w-4" /> Kalender
                </button>
              )}
            </div>
          )}
        </header>

        <div className="space-y-3">
          <Card label="Kalimat pembuka" tone={q.tone}>
            <p className="font-serif text-[21px] leading-snug text-ink">
              <ScriptText text={script.pembuka} />
            </p>
          </Card>

          <Card label="Isi obrolan">
            <p className="text-[17px] leading-relaxed text-ink"><ScriptText text={script.inti} /></p>
          </Card>

          <Card label="Kalau dia...">
            <div className="flex flex-wrap gap-2">
              {BRANCHES.map((b) => (
                <Chip key={b.id} active={branch === b.id} onClick={() => setBranch(branch === b.id ? null : b.id)}>
                  {b.label}
                </Chip>
              ))}
            </div>
            {branch && (
              <p className="mt-4 rounded-xl bg-cream2 p-4 text-[17px] leading-relaxed text-ink">
                <ScriptText text={script[branch]} />
              </p>
            )}
          </Card>

          <Card label="Kalimat kesepakatan" tone={q.tone}>
            <p className="font-serif text-[19px] leading-snug text-ink"><ScriptText text={script.sepakat} /></p>
            {script.lanjut && (
              <p className="mt-3 border-t border-line-cream pt-3 text-[15px] leading-relaxed text-muted">
                <span className="font-semibold text-ink">Kalau belum ada perubahan: </span>
                <ScriptText text={script.lanjut} />
              </p>
            )}
          </Card>

          <Card label="Yang jangan diucapkan">
            <ul className="space-y-2">
              {script.jangan.map((j, i) => (
                <li key={i} className="flex gap-2 text-[16px] leading-relaxed text-ink">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ink/40" />
                  {j}
                </li>
              ))}
            </ul>
          </Card>

          <section className="rounded-2xl border border-line-cream bg-white">
            <button type="button" onClick={() => setWhyOpen((v) => !v)} className="flex w-full items-center justify-between px-5 py-4 text-left">
              <span className="text-[15px] font-semibold text-ink">Kenapa naskahnya begini?</span>
              <ChevronDown className={`h-5 w-5 text-muted transition-transform ${whyOpen ? "rotate-180" : ""}`} />
            </button>
            {whyOpen && (
              <div className="space-y-3 px-5 pb-5 text-[15px] leading-relaxed text-ink">
                <p>{script.konteks}</p>
                <p><strong>{q.label}.</strong> {q.why}</p>
                <p><strong>Cara bicaranya ({disc.full}).</strong> {disc.gaya}</p>
                <p className="text-muted">Bisa {person.competency}/4 · Mau {person.commitment}/4</p>
              </div>
            )}
          </section>

          {history.length > 0 && (
            <section className="pt-4">
              <h2 className="mb-3 font-serif text-xl font-semibold text-ink">Riwayat obrolan</h2>
              <ol className="space-y-3">
                {history.map((h, i) => (
                  <li key={i} className="rounded-2xl border border-line-cream bg-white p-4">
                    <div className="text-[13px] text-muted">{formatDate(h.at)} · Bisa {h.competency} · Mau {h.commitment}</div>
                    <div className="mt-1 text-[16px] text-ink">{h.agreement}</div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-cream bg-cream/95 px-4 py-3 backdrop-blur">
          <div className="mx-auto flex max-w-2xl gap-2">
            <Button variant="gold" className="flex-1" onClick={() => setAfterOpen(true)}>
              <CircleCheck className="h-5 w-5" /> Selesai ngobrol
            </Button>
            <Button variant="ghost" onClick={() => onCopy(waMessage(person, script))} aria-label="Salin untuk WA">
              <Copy className="h-5 w-5" /> <span className="hidden sm:inline">Salin WA</span>
            </Button>
            <Button variant="ghost" onClick={() => window.print()} aria-label="Print 1 halaman">
              <Printer className="h-5 w-5" /> <span className="hidden sm:inline">Print</span>
            </Button>
          </div>
        </div>
      </div>

      <PrintSheet person={person} script={script} q={q} managerProfile={managerProfile} />

      {afterOpen && <AfterTalkSheet person={person} onClose={() => setAfterOpen(false)} onSave={save} saving={saving} />}

      {confirmDelete && (
        <Sheet
          title={`Hapus ${panggilan(person)}?`}
          onClose={() => setConfirmDelete(false)}
          footer={
            <div className="flex gap-2">
              <Button variant="ghost" className="flex-1" onClick={() => setConfirmDelete(false)}>Batal</Button>
              <Button variant="primary" className="flex-1" onClick={() => onDelete(person)}>Hapus</Button>
            </div>
          }
        >
          <p className="text-[16px] text-ink">Data dan riwayat obrolannya ikut terhapus. Ini tidak bisa dibatalkan.</p>
        </Sheet>
      )}
    </div>
  );
}
