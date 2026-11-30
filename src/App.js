import React, { useCallback, useEffect, useRef, useState } from "react";
import { LogOut, MessageCircle } from "lucide-react";
import { supabase, insertMember, updateMember, deleteMember } from "./lib/supabase";
import { normaliseMember } from "./lib/format";
import { DEMO_PEOPLE } from "./content/meta";
import { Brand, Toast } from "./components/ui";
import { LoginScreen, SetPasswordScreen, OnboardingScreen } from "./screens/Auth";
import Home from "./screens/Home";
import PersonForm from "./screens/PersonForm";
import ScriptView from "./screens/ScriptView";
import TeamMatrix from "./screens/TeamMatrix";

const WA_SUPPORT = "https://wa.me/6287770781950?text=Halo%2C%20saya%20butuh%20bantuan%20dengan%20LeaderLens.";

// Local preview only: `REACT_APP_DEMO=1 npm start` skips login and keeps data in memory.
const DEMO_MODE = process.env.REACT_APP_DEMO === "1";

// ── tiny router (paths work because vercel.json rewrites everything to /) ─────
const parsePath = (path) => {
  const m = path.match(/^\/orang\/([^/]+)/);
  if (m) return { name: "person", id: decodeURIComponent(m[1]) };
  if (path.startsWith("/peta")) return { name: "matrix" };
  return { name: "home" };
};
const pathFor = (view) =>
  view.name === "person" ? `/orang/${encodeURIComponent(view.id)}` : view.name === "matrix" ? "/peta" : "/";

const PrintStyles = () => (
  <style>{`
    html, body { background: #FCFBF8; }
    .print-only { display: none; }
    @media print {
      @page { size: A4; margin: 1.5cm; }
      html, body, #root, .bg-cream { background: #fff !important; }
      main { padding: 0 !important; max-width: none !important; }
      .hide-on-print { display: none !important; }
      .print-only { display: block !important; color: #000; font-family: 'IBM Plex Sans', Arial, sans-serif; }
    }
  `}</style>
);

export default function App() {
  const [session, setSession] = useState(DEMO_MODE ? { user: { id: "demo-user", email: "demo@local" } } : null);
  const [managerProfile, setManagerProfile] = useState(DEMO_MODE ? { full_name: "Rono" } : null);
  const [members, setMembers] = useState([]);
  const [demoPeople, setDemoPeople] = useState(DEMO_PEOPLE);
  const [loadingData, setLoadingData] = useState(false);
  const [flow, setFlowState] = useState(DEMO_MODE ? "app" : "loading");
  const flowRef = useRef(flow);
  const [view, setView] = useState(() => (DEMO_MODE ? { name: "home" } : parsePath(window.location.pathname)));
  const [form, setForm] = useState(null); // null | {} (new) | member (edit)
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const setFlow = (f) => {
    flowRef.current = f;
    setFlowState(f);
  };

  const toastTimer = useRef(null);
  const showToast = useCallback((msg) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }, []);

  const navigate = useCallback((next) => {
    setView(next);
    const path = pathFor(next);
    try {
      if (window.location.pathname !== path) window.history.pushState(null, "", path);
    } catch {
      // Sandboxed frames (e.g. an embedded preview) may refuse pushState; navigation still works in-app.
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onPop = () => setView(parsePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // ── data ────────────────────────────────────────────────────────────────
  const fetchProfile = async (userId) => {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
    if (!error && data && data.full_name) {
      setManagerProfile(data);
      return true;
    }
    return false;
  };

  const fetchMembers = useCallback(async (userId) => {
    if (!userId) return;
    setLoadingData(true);
    const { data, error } = await supabase.from("members").select("*").eq("manager_id", userId);
    if (error) showToast("Gagal memuat tim. Coba muat ulang.");
    else setMembers((data || []).map(normaliseMember));
    setLoadingData(false);
  }, [showToast]);

  const enterApp = useCallback(
    async (sess) => {
      const hasProfile = await fetchProfile(sess.user.id);
      setFlow(hasProfile ? "app" : "onboarding");
      fetchMembers(sess.user.id);
    },
    [fetchMembers]
  );

  // ── auth ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (DEMO_MODE) return undefined;

    // Invite / recovery links land with tokens in the URL hash.
    const hash = window.location.hash;
    if (hash && hash.includes("access_token")) {
      const params = new URLSearchParams(hash.substring(1));
      const type = params.get("type");
      const access_token = params.get("access_token");
      const refresh_token = params.get("refresh_token");
      if (access_token && refresh_token) {
        supabase.auth.setSession({ access_token, refresh_token }).then(({ data, error }) => {
          window.history.replaceState(null, "", window.location.pathname);
          if (error || !data.session) return setFlow("login");
          setSession(data.session);
          if (type === "invite" || type === "recovery") setFlow("setPassword");
          else enterApp(data.session);
        });
      }
    } else {
      supabase.auth.getSession().then(({ data: { session: s } }) => {
        setSession(s);
        if (s) enterApp(s);
        else setFlow("login");
      });
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "PASSWORD_RECOVERY") return setFlow("setPassword");
      if (event === "USER_UPDATED" || event === "TOKEN_REFRESHED") return undefined;
      if (event === "SIGNED_IN" && ["onboarding", "app", "setPassword"].includes(flowRef.current)) return undefined;
      if (s) enterApp(s);
      else {
        setManagerProfile(null);
        setMembers([]);
        setFlow("login");
      }
      return undefined;
    });
    return () => subscription.unsubscribe();
  }, [enterApp]);

  // ── actions ─────────────────────────────────────────────────────────────
  const savePerson = async (data) => {
    setSaving(true);
    const managerId = session.user.id;
    const fields = {
      name: data.name,
      role: data.role || "",
      sapaan: data.sapaan || "nama",
      disc: data.disc || "?",
      competency: Number(data.competency),
      commitment: Number(data.commitment),
      competencyNotes: data.competencyNotes || [],
      commitmentNotes: data.commitmentNotes || [],
      discQuizAnswers: data.discQuizAnswers || null,
      kasus: data.kasus || "",
      updatedAt: Date.now(),
    };

    if (DEMO_MODE) {
      const m = normaliseMember({ ...(data.id ? members.find((x) => x.id === data.id) : {}), ...fields, id: data.id || crypto.randomUUID() });
      setMembers((ms) => (data.id ? ms.map((x) => (x.id === m.id ? m : x)) : [...ms, m]));
      setSaving(false);
      setForm(null);
      navigate({ name: "person", id: m.id });
      return;
    }

    if (data.id) {
      const { data: rows, error } = await updateMember(data.id, managerId, fields);
      if (error || !rows?.length) showToast("Gagal menyimpan perubahan. Coba lagi.");
      else {
        const m = normaliseMember({ ...members.find((x) => x.id === data.id), ...rows[0] });
        setMembers((ms) => ms.map((x) => (x.id === m.id ? m : x)));
        setForm(null);
      }
    } else {
      const payload = { ...fields, id: crypto.randomUUID(), manager_id: managerId, history: [], createdAt: Date.now() };
      const { data: rows, error } = await insertMember(payload);
      if (error || !rows?.length) showToast("Gagal menambahkan. Coba lagi.");
      else {
        const m = normaliseMember({ ...payload, ...rows[0] });
        setMembers((ms) => [...ms, m]);
        setForm(null);
        navigate({ name: "person", id: m.id });
      }
    }
    setSaving(false);
  };

  const saveAfterTalk = async (person, entry) => {
    const record = {
      at: Date.now(),
      agreement: entry.agreement,
      competency: entry.competency,
      commitment: entry.commitment,
      before: { competency: person.competency, commitment: person.commitment },
    };
    const patch = {
      history: [...(person.history || []), record],
      nextCheckAt: entry.nextCheckAt,
      competency: entry.competency,
      commitment: entry.commitment,
      updatedAt: Date.now(),
    };

    if (person.demo) {
      setDemoPeople((ps) => ps.map((p) => (p.id === person.id ? { ...p, ...patch } : p)));
      return true;
    }
    if (DEMO_MODE) {
      setMembers((ms) => ms.map((m) => (m.id === person.id ? { ...m, ...patch } : m)));
      return true;
    }

    setSaving(true);
    const res = await updateMember(person.id, session.user.id, patch);
    setSaving(false);
    if (res.error || !res.data?.length) {
      showToast("Gagal menyimpan. Coba lagi.");
      return false;
    }
    setMembers((ms) => ms.map((m) => (m.id === person.id ? normaliseMember({ ...m, ...(res.legacy ? { competency: patch.competency, commitment: patch.commitment } : patch) }) : m)));
    if (res.legacy) showToast("Nilai tersimpan. Riwayat obrolan belum bisa disimpan, database perlu diperbarui.");
    return true;
  };

  const removePerson = async (person) => {
    if (!DEMO_MODE) {
      const { error } = await deleteMember(person.id, session.user.id);
      if (error) return showToast("Gagal menghapus. Coba lagi.");
    }
    setMembers((ms) => ms.filter((m) => m.id !== person.id));
    navigate({ name: "home" });
    return showToast("Terhapus.");
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast("Tersalin. Tinggal tempel di WhatsApp.");
  };

  // ── render ──────────────────────────────────────────────────────────────
  if (flow === "loading") return null;
  if (flow === "login" || !session) return <LoginScreen onLoginSuccess={(s) => setSession(s)} />;
  if (flow === "setPassword") return <SetPasswordScreen onSuccess={() => enterApp(session)} />;
  if (flow === "onboarding")
    return (
      <OnboardingScreen
        session={session}
        onSuccess={(profile) => {
          setManagerProfile(profile);
          setFlow("app");
        }}
      />
    );

  const allPeople = [...members, ...demoPeople];
  const current = view.name === "person" ? allPeople.find((p) => p.id === view.id) : null;

  let screen;
  if (view.name === "person" && current) {
    screen = (
      <ScriptView
        key={current.id}
        person={current}
        managerProfile={managerProfile}
        saving={saving}
        onBack={() => navigate({ name: "home" })}
        onEdit={() => setForm(current)}
        onDelete={removePerson}
        onAfterTalk={saveAfterTalk}
        onCopy={copyText}
        onAddOwn={() => setForm({})}
      />
    );
  } else if (view.name === "matrix") {
    screen = <TeamMatrix members={members} onBack={() => navigate({ name: "home" })} onOpen={(p) => navigate({ name: "person", id: p.id })} />;
  } else {
    screen = (
      <Home
        members={members}
        managerProfile={managerProfile}
        loading={loadingData || (view.name === "person" && !current && !members.length)}
        onOpen={(p) => navigate({ name: "person", id: p.id })}
        onAdd={() => setForm({})}
        onMatrix={() => navigate({ name: "matrix" })}
      />
    );
  }

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <PrintStyles />
      <header className="sticky top-0 z-30 border-b border-line-cream bg-cream/95 backdrop-blur hide-on-print">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <button type="button" onClick={() => navigate({ name: "home" })} aria-label="Beranda">
            <Brand />
          </button>
          <div className="flex items-center gap-1">
            <a href={WA_SUPPORT} target="_blank" rel="noopener noreferrer" className="rounded-lg p-2.5 text-muted hover:bg-cream2 hover:text-ink" aria-label="Bantuan lewat WhatsApp">
              <MessageCircle className="h-5 w-5" />
            </a>
            {!DEMO_MODE && (
              <button type="button" onClick={() => supabase.auth.signOut()} className="rounded-lg p-2.5 text-muted hover:bg-cream2 hover:text-ink" aria-label="Keluar">
                <LogOut className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {DEMO_MODE && (
        <div className="bg-navy px-4 py-2 text-center text-[13px] text-cream hide-on-print">
          Mode coba: semua data hanya tersimpan sementara dan hilang saat halaman dimuat ulang.
        </div>
      )}
      <main className="mx-auto max-w-2xl px-4 pt-6">{screen}</main>

      {form && <PersonForm initial={form.id ? form : null} onSave={savePerson} onClose={() => setForm(null)} saving={saving} />}
      <Toast message={toast} />
    </div>
  );
}
