# Learning Log

## 2026-11-05 · Session 1: Site scaffold

**Built:** Astro static site (Clean Minimal design, light/dark mode) with all content in `src/data/profile.ts`.

**Learned**
- The delivery path: code → `git push` → GitHub Actions runner (a temporary VM) → build `dist/` → deploy to Azure Static Web Apps → global CDN with HTTPS.
- A static site is just files after the build, which is why hosting it can be free and fast.
- Installed Node without admin rights (portable zip in user folder) and **verified its SHA-256 checksum**, the same supply-chain idea as pinned image digests and Trivy.
- Read the *first* error: "CHECKSUM MISMATCH" was only a symptom; the cause was `Invoke-WebRequest` failing in non-interactive PowerShell 5.1 (fix: `-UseBasicParsing`).
- `package-lock.json` + `save-exact` pin dependency versions, so the CI build uses exactly what was tested locally (`npm ci`).
- `.gitignore` keeps `node_modules/`, `dist/` and `.env` files out of Git: generated files are rebuilt, and secrets never get committed.

**Resume bullet (so far):** Built a responsive, accessible portfolio site with Astro (static output, light/dark mode) and pinned, reproducible dependencies.
