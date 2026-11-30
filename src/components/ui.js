import React, { useEffect } from "react";
import { X } from "lucide-react";
import { ANCHORS } from "../content/meta";

export const Button = ({ variant = "primary", className = "", children, ...props }) => {
  const styles = {
    primary: "bg-navy text-cream hover:bg-ink",
    gold: "bg-gold text-ink hover:bg-gold-deep",
    ghost: "bg-transparent text-ink border border-line-cream hover:border-ink/40",
    soft: "bg-cream2 text-ink hover:bg-line-cream",
    danger: "bg-transparent text-muted border border-line-cream hover:text-ink",
  };
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Chip = ({ active, children, className = "", ...props }) => (
  <button
    type="button"
    className={`rounded-full border px-4 py-2.5 text-[15px] font-medium transition-colors ${
      active ? "border-navy bg-navy text-cream" : "border-line-cream bg-white text-ink hover:border-ink/40"
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const Label = ({ children, hint }) => (
  <div className="mb-2">
    <div className="text-[13px] font-semibold uppercase tracking-wide text-muted">{children}</div>
    {hint && <div className="mt-0.5 text-[14px] text-mutedsoft">{hint}</div>}
  </div>
);

export const Rating = ({ dim, label, value, onChange }) => (
  <div>
    <Label>{label}</Label>
    <div className="grid grid-cols-4 gap-2">
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className={`rounded-xl border py-3 text-lg font-semibold transition-colors ${
            value === n ? "border-navy bg-navy text-cream" : "border-line-cream bg-white text-ink hover:border-ink/40"
          }`}
        >
          {n}
        </button>
      ))}
    </div>
    <p className="mt-2 text-[14px] text-muted">{ANCHORS[dim][value]}</p>
  </div>
);

// Renders text with [blanks] highlighted so the manager sees what to fill in.
export const ScriptText = ({ text, className = "" }) => {
  const parts = String(text).split(/(\[[^\]]+\])/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <span key={i} className="rounded bg-gold/25 px-1 font-medium text-ink">
            {p.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </span>
  );
};

export const QuadrantTag = ({ q }) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold"
    style={{ background: q.soft, color: q.tone }}
  >
    <span className="h-2 w-2 rounded-full" style={{ background: q.tone }} />
    {q.label}
  </span>
);

export const Sheet = ({ title, onClose, children, footer }) => {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/60 sm:items-center hide-on-print" onClick={onClose}>
      <div
        className="flex max-h-[92vh] w-full max-w-lg flex-col rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={title}
      >
        <div className="flex items-center justify-between border-b border-line-cream px-5 py-4">
          <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-muted hover:bg-cream2" aria-label="Tutup">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="border-t border-line-cream px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
};

export const Toast = ({ message }) =>
  message ? (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-[15px] text-cream shadow-xl hide-on-print">
      {message}
    </div>
  ) : null;

export const Brand = ({ dark = false }) => (
  <div className="flex items-center gap-2.5">
    <svg className="h-7 w-7 flex-shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#F2B441" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.4" fill="#F2B441" />
    </svg>
    <span className={`text-base font-semibold uppercase tracking-tight ${dark ? "text-white" : "text-ink"}`}>
      Leader<span className="text-gold-deep">Lens</span>
    </span>
  </div>
);
