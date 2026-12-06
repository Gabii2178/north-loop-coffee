# Routines Registry (repo copy)

Canonical copy lives in the workspace root: `../ROUTINES.md`.
This copy is backed up in GitHub so routines survive anywhere.

Saved routines (owner-authorized; secrets are never stored here, only pointers):

- **R1 — Kaggle permanent Qwen model via Dataset** (approved, pending execution):
  one GPU session pulls `qwen3.8:27b` → package as private Kaggle Dataset
  `qwen3.8-27b-ollama` → notebook setup uses the dataset if present, else falls
  back to `ollama pull`. Notebook: https://www.kaggle.com/code/nchunggabriel/qwen-studio-2xt4-v5
- **R2 — Coffee shop deploy:** `git push origin main` → Vercel auto-deploys.
  Live: https://north-loop-coffee.vercel.app · Full manual: DOCUMENTATION.md
- **R3 — Secrets rules:** real secrets only in Vercel env / dashboards /
  gitignored `.env.local`; never commit or print. Admin is key-gated & unlinked.
- **R4 — Images on demand:** only call `image_tool.py` with `want_images=True`
  when images are wanted (pexels anywhere; flux needs a GPU, e.g. Kaggle).
- **R5 — Supabase:** insert-only RLS for publishable key; reads via service-role
  key server-side; migrate legacy keys → `sb_secret_…` before early 2027.

Usage: ask the agent to *"run R1"* / *"check my routines"* in any future session.
