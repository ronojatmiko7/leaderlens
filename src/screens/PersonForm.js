import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Sheet, Button, Chip, Label, Rating } from "../components/ui";
import { SAPAAN, DISC, DISC_ORDER, QUIZ, scoreQuiz, getQuadrant } from "../content/meta";

const inputCls =
  "w-full rounded-xl border border-line-cream bg-white px-4 py-3 text-[16px] text-ink outline-none placeholder:text-mutedsoft focus:border-navy";

const EMPTY = {
  name: "", role: "", sapaan: "nama", competency: null, commitment: null, disc: "?",
  discQuizAnswers: null, kasus: "", competencyNotes: [], commitmentNotes: [],
};

const Quiz = ({ answers, onChange }) => (
  <div className="mt-3 space-y-4 rounded-2xl border border-line-cream bg-cream2 p-4">
    {QUIZ.map((q, qi) => (
      <div key={qi}>
        <p className="mb-2 text-[15px] font-medium text-ink">{qi + 1}. {q.text}</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {q.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                const next = [...answers];
                next[qi] = opt.value;
                onChange(next);
              }}
              className={`rounded-xl border px-3 py-2.5 text-left text-[15px] transition-colors ${
                answers[qi] === opt.value ? "border-navy bg-navy text-cream" : "border-line-cream bg-white text-ink"
              }`}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default function PersonForm({ initial, onSave, onClose, saving }) {
  const [form, setForm] = useState(() => ({ ...EMPTY, ...(initial || {}) }));
  const [quizOpen, setQuizOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(
    Boolean(initial && ((initial.competencyNotes || []).length || (initial.commitmentNotes || []).length))
  );
  const [answers, setAnswers] = useState(form.discQuizAnswers || Array(QUIZ.length).fill(null));
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const [compText, setCompText] = useState((form.competencyNotes || []).join("\n"));
  const [commText, setCommText] = useState((form.commitmentNotes || []).join("\n"));

  const onQuiz = (next) => {
    setAnswers(next);
    if (next.every(Boolean)) set({ disc: scoreQuiz(next), discQuizAnswers: next });
  };

  const ready = form.name.trim() && form.competency && form.commitment;
  const q = ready ? getQuadrant(form.competency, form.commitment) : null;

  const textToNotes = (t) => t.split("\n").map((x) => x.trim()).filter(Boolean);

  const submit = () => {
    if (!ready || saving) return;
    onSave({
      ...form,
      name: form.name.trim(),
      role: (form.role || "").trim(),
      kasus: (form.kasus || "").trim(),
      competencyNotes: textToNotes(compText),
      commitmentNotes: textToNotes(commText),
    });
  };


  return (
    <Sheet
      title={initial?.id ? "Ubah data" : "Tambah orang"}
      onClose={onClose}
      footer={
        <div className="flex items-center gap-3">
          <div className="flex-1 text-[14px] text-muted">{q ? `Hasilnya: ${q.label}` : "Isi nama, Bisa, dan Mau dulu"}</div>
          <Button variant="gold" disabled={!ready || saving} onClick={submit}>
            {saving ? "Menyimpan..." : "Lihat naskahnya"}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <Label>Nama</Label>
          <input autoFocus className={inputCls} placeholder="Contoh: Budi Santoso" value={form.name} onChange={(e) => set({ name: e.target.value })} />
          <input className={`${inputCls} mt-2`} placeholder="Peran (opsional), contoh: Staf Gudang" value={form.role || ""} onChange={(e) => set({ role: e.target.value })} />
        </div>

        <div>
          <Label hint="Naskahnya menyesuaikan cara Anda memanggil dia.">Biasanya Anda panggil dia</Label>
          <div className="flex flex-wrap gap-2">
            {SAPAAN.map((s) => (
              <Chip key={s.id} active={form.sapaan === s.id} onClick={() => set({ sapaan: s.id })}>
                {s.label}
              </Chip>
            ))}
          </div>
        </div>

        <Rating dim="bisa" label="Bisa: seberapa mampu dia di tugasnya?" value={form.competency} onChange={(v) => set({ competency: v })} />
        <Rating dim="mau" label="Mau: seberapa besar dorongannya?" value={form.commitment} onChange={(v) => set({ commitment: v })} />

        <div>
          <Label hint="Cara bicara yang paling dia pahami.">Gaya komunikasinya</Label>
          <div className="flex flex-wrap gap-2">
            {DISC_ORDER.map((id) => (
              <Chip key={id} active={form.disc === id} onClick={() => set({ disc: id })}>
                {id === "?" ? "Belum tahu" : `${id} · ${DISC[id].name}`}
              </Chip>
            ))}
          </div>
          <button type="button" onClick={() => setQuizOpen((v) => !v)} className="mt-3 flex items-center gap-1 text-[15px] font-medium text-gold-deep">
            Bantu tentukan (6 pertanyaan)
            <ChevronDown className={`h-4 w-4 transition-transform ${quizOpen ? "rotate-180" : ""}`} />
          </button>
          {quizOpen && <Quiz answers={answers} onChange={onQuiz} />}
          {quizOpen && answers.every(Boolean) && (
            <p className="mt-2 text-[14px] text-muted">
              Hasil: <strong className="text-ink">{DISC[form.disc].full}</strong>. Kalau dia terasa campuran, itu normal. Pilih yang paling sering muncul.
            </p>
          )}
        </div>

        <div>
          <Label hint="Satu kejadian nyata. Masuk otomatis ke naskahnya.">Yang mau dibahas (opsional)</Label>
          <input
            className={inputCls}
            placeholder="Contoh: laporan minggu lalu terlambat dua kali"
            value={form.kasus || ""}
            onChange={(e) => set({ kasus: e.target.value })}
          />
        </div>

        <div>
          <button type="button" onClick={() => setNotesOpen((v) => !v)} className="flex items-center gap-1 text-[15px] font-medium text-muted">
            Catatan pribadi (opsional)
            <ChevronDown className={`h-4 w-4 transition-transform ${notesOpen ? "rotate-180" : ""}`} />
          </button>
          {notesOpen && (
            <div className="mt-3 space-y-3">
              <textarea
                rows={2}
                className={inputCls}
                placeholder="Kenapa nilai Bisa-nya segitu? Satu catatan per baris."
                value={compText}
                onChange={(e) => setCompText(e.target.value)}
              />
              <textarea
                rows={2}
                className={inputCls}
                placeholder="Kenapa nilai Mau-nya segitu? Satu catatan per baris."
                value={commText}
                onChange={(e) => setCommText(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>
    </Sheet>
  );
}
