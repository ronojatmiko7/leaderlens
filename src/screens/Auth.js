import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { supabase } from "../lib/supabase";
import { Brand } from "../components/ui";

const Shell = ({ subtitle, note, children }) => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-navy p-6 font-sans text-white">
    <div className="w-full max-w-md rounded-[28px] border border-line-soft bg-soft p-8 shadow-2xl sm:p-10">
      <div className="mb-8 flex flex-col items-center text-center">
        <Brand dark />
        {subtitle && <div className="mt-3 text-[15px] text-slate-300">{subtitle}</div>}
        {note && <p className="mt-2 text-[14px] text-slate-400">{note}</p>}
      </div>
      {children}
    </div>
  </div>
);

const inputCls =
  "w-full rounded-xl border border-line-soft bg-navy px-4 py-3.5 text-[16px] text-white outline-none placeholder:text-slate-500 focus:border-gold";
const submitCls =
  "w-full rounded-xl bg-gold py-3.5 text-[16px] font-semibold text-ink transition-colors hover:bg-gold-deep disabled:opacity-50";
const ErrorText = ({ children }) => (children ? <p className="text-center text-[14px] font-medium text-amber-300">{children}</p> : null);

export const LoginScreen = ({ onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login"); // login | forgot | sent

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) setError(err.message === "Invalid login credentials" ? "Email atau password salah." : err.message);
    else onLoginSuccess(data.session);
    setLoading(false);
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (err) setError(err.message);
    else setMode("sent");
    setLoading(false);
  };

  if (mode === "sent")
    return (
      <Shell>
        <div className="text-center">
          <CheckCircle className="mx-auto mb-4 h-10 w-10 text-gold" />
          <p className="mb-2 text-lg font-semibold">Email terkirim</p>
          <p className="mb-6 text-[15px] text-slate-400">Cek inbox Anda dan klik link untuk membuat password.</p>
          <button onClick={() => setMode("login")} className="text-[14px] text-slate-400 hover:text-white">
            Kembali ke login
          </button>
        </div>
      </Shell>
    );

  if (mode === "forgot")
    return (
      <Shell subtitle="Buat atau reset password" note="Masukkan email yang dipakai saat membeli. Kami kirim link untuk membuat password.">
        <form onSubmit={handleForgot} className="space-y-4">
          <input required type="email" placeholder="Alamat email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          <ErrorText>{error}</ErrorText>
          <button type="submit" disabled={loading} className={submitCls}>
            {loading ? "Mengirim..." : "Kirim link"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <button onClick={() => setMode("login")} className="text-[14px] text-slate-400 hover:text-white">
            Kembali ke login
          </button>
        </div>
      </Shell>
    );

  return (
    <Shell subtitle="Silakan masuk">
      <form onSubmit={handleLogin} className="space-y-4">
        <input required type="email" placeholder="Alamat email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
        <ErrorText>{error}</ErrorText>
        <button type="submit" disabled={loading} className={submitCls}>
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
      <div className="mt-6 space-y-2 text-center">
        <button onClick={() => setMode("forgot")} className="block w-full text-[14px] text-slate-300 hover:text-white">
          Pertama kali masuk atau lupa password? Klik di sini
        </button>
        <p className="text-[13px] text-slate-500">Akses diberikan setelah pembelian.</p>
      </div>
    </Shell>
  );
};

export const SetPasswordScreen = ({ onSuccess }) => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) return setError("Password tidak sama.");
    if (password.length < 6) return setError("Password minimal 6 karakter.");
    setLoading(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    if (err) {
      setError(err.message);
      setLoading(false);
    } else onSuccess();
  };

  return (
    <Shell subtitle="Buat password" note="Password ini dipakai untuk masuk berikutnya.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required type="password" placeholder="Password baru (min. 6 karakter)" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
        <input required type="password" placeholder="Ulangi password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} />
        <ErrorText>{error}</ErrorText>
        <button type="submit" disabled={loading} className={submitCls}>
          {loading ? "Menyimpan..." : "Simpan password"}
        </button>
      </form>
    </Shell>
  );
};

export const OnboardingScreen = ({ session, onSuccess }) => {
  const [fullName, setFullName] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const profile = { id: session.user.id, full_name: fullName.trim(), title: title.trim(), company: company.trim() };
    const { error: err } = await supabase.from("profiles").upsert([profile]);
    if (err) {
      setError(err.message);
      setLoading(false);
    } else onSuccess(profile);
  };

  return (
    <Shell subtitle="Kenalan dulu" note="Nama Anda muncul di lembar 1-on-1 yang dicetak.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required type="text" placeholder="Nama lengkap" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputCls} />
        <input required type="text" placeholder="Jabatan (contoh: Kepala Sekolah)" value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
        <input required type="text" placeholder="Nama tempat kerja" value={company} onChange={(e) => setCompany(e.target.value)} className={inputCls} />
        <ErrorText>{error}</ErrorText>
        <button type="submit" disabled={loading} className={submitCls}>
          {loading ? "Menyimpan..." : "Mulai"}
        </button>
      </form>
    </Shell>
  );
};
