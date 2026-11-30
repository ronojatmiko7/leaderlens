# LeaderLens

1-on-1 script app for first-time managers: rate a person's **Bisa** (competency) and **Mau** (commitment), pick their communication style, and get the exact words for the conversation.

## Structure

- `src/App.js`: auth flow, routing, data actions
- `src/screens/`: Home, PersonForm, ScriptView (script, after-talk, print), TeamMatrix, Auth
- `src/content/scripts.js`: the 20 DISC × quadrant scripts, with `{nama}` / `{kamu}` sapaan tokens
- `src/content/meta.js`: quadrant labels, DISC styles, quiz, demo people
- `api/webhook-scalev.js`: Scalev purchase → Supabase invite (signature-checked)
- `supabase/migrations/`: SQL to run in the Supabase SQL editor

## Environment variables (Vercel)

| Name | Used by |
|---|---|
| `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY` | browser app (also in `.env`) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | webhook |
| `SCALEV_WEBHOOK_SIGNING_SECRET` | webhook signature check (skipped until set) |

## Local preview without login

```
REACT_APP_DEMO=1 npm start
```
