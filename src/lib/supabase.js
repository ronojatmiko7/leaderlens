import { createClient } from "@supabase/supabase-js";

// Values come from .env / Vercel environment variables (REACT_APP_* are baked in at build time).
// The publishable/anon key is safe in the browser only while RLS is on for every table.
const url = process.env.REACT_APP_SUPABASE_URL;
const key = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!url || !key) {
  // eslint-disable-next-line no-console
  console.error("Supabase env vars are missing: set REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY.");
}

export const supabase = createClient(url || "http://localhost", key || "missing-key");

// Columns added by supabase/migrations/2026-11-30_redesign.sql. If that migration has not run yet,
// saves retry without them so the app keeps working on the old schema.
export const NEW_MEMBER_COLUMNS = ["sapaan", "kasus", "history", "nextCheckAt"];

const isMissingColumn = (error) =>
  error && (error.code === "PGRST204" || /column .* does not exist|Could not find the '.*' column/i.test(error.message || ""));

const stripNewColumns = (payload) => {
  const out = { ...payload };
  NEW_MEMBER_COLUMNS.forEach((c) => delete out[c]);
  return out;
};

export async function insertMember(payload) {
  let res = await supabase.from("members").insert([payload]).select();
  if (isMissingColumn(res.error)) {
    res = await supabase.from("members").insert([stripNewColumns(payload)]).select();
    res.legacy = true;
  }
  return res;
}

export async function updateMember(id, managerId, payload) {
  const run = (p) => supabase.from("members").update(p).eq("id", id).eq("manager_id", managerId).select();
  let res = await run(payload);
  if (isMissingColumn(res.error)) {
    res = await run(stripNewColumns(payload));
    res.legacy = true;
  }
  return res;
}

export async function deleteMember(id, managerId) {
  return supabase.from("members").delete().eq("id", id).eq("manager_id", managerId);
}
