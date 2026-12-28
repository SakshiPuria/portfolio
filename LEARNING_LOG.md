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

## 2026-12-28 · Session 2: CI + hosting on Vercel

**Built:** GitHub Actions CI (build check on every push/PR) and hosting on Vercel via its Git integration. Added `vercel.json` (pinned install/build commands, security headers, long-term caching for hashed assets) and `.gitattributes` (LF line endings everywhere).

**Learned**
- CI = "does it build on a clean machine?" CD = "ship it." Here GitHub Actions does CI and Vercel does CD on every push to `main`, plus preview URLs for every PR.
- Actions are pinned to commit SHAs, because a tag can be moved to different code and a SHA can't.
- CRLF vs LF: Windows line endings break shell scripts inside Linux containers (`/bin/sh^M: bad interpreter`). `.gitattributes` fixes it per repo.
- Read the *first* error: `EPERM ... unlink` on a `.node` file meant a running `astro dev` server had it locked. Windows can't delete a file that's in use.
- Files named `*.[hash].js` (Astro's `/_astro/`) can be cached "forever" (`immutable`), because any change produces a new file name.

**Resume bullet:** Built a CI/CD pipeline for a static site: GitHub Actions build checks with SHA-pinned actions and least-privilege tokens, automatic Vercel deploys with PR preview environments, and hardened HTTP security/caching headers.
### Redesign: interactive "Cloud & DevSecOps" portfolio
- Studied a reference site's shipped bundles (GSAP 3.15 + ScrollTrigger, two signature easing curves) and rebuilt the *feel* in ~10 KB of plain TypeScript: no animation library means fewer dependencies to patch and scan.
- One `requestAnimationFrame` loop drives everything mouse-reactive (cursor, network canvas, parallax, marquee), and the canvas pauses when the tab is hidden.
- Accessibility & resilience: `prefers-reduced-motion` turns the motion off, touch devices skip the mouse-only effects, and a 4-second safety net shows the content if the script fails to load.
- Testing without a browser: headless Edge screenshots of a built copy. Lesson: Chromium windows can't go narrower than ~500px, so phone testing needs an iframe of the real width.
- Read the *first* real cause: mobile overflow came from long terminal lines setting a grid column's minimum width (fix: `min-width: 0` + `overflow-wrap: anywhere`).

**Resume bullet:** Designed and built a high-performance interactive portfolio (~50 KB total, dependency-free motion system, reduced-motion support) delivered through a CI/CD pipeline.
### Photo hero + skills index
- Cut out the photos with an AI model running **locally** (no upload of personal photos), then optimized them: 2 MB PNG to 107 KB WebP. Originals are git-ignored; only the optimized cutouts ship.
- npm now blocks package install scripts until approved, a supply-chain guard. I approved only the two that were needed (sharp, onnxruntime-node).
- The images are imported through Astro, so they get fingerprinted names (`portrait.SvbKh8sR.webp`) and the 1-year `immutable` cache rule in `vercel.json` covers them.
- Skills index: the 1–5 ratings live in `profile.ts`, and the radar chart is computed at **build time** (no chart library shipped to visitors).
- Incident: a PowerShell wildcard bug wrote an empty `profile.ts`. It was recovered instantly with `git restore` because the last change had been committed. Lesson: commit often, and make scripts refuse to write suspicious output (a line-count guard).

**Resume bullet:** Built a layered, parallax photo hero and a data-driven skills index (radar + proficiency charts generated at build time), keeping total page weight around 220 KB.
### Swapped the photos for a generated 3D "cloud core"
- Decided against personal photos. The hero centerpiece is now a 3D globe drawn in code on a canvas: ~1,500 points (Fibonacci sphere), a wireframe, network hubs with packet-carrying links, orbit rings with satellites, and a security "scan" line. The mouse rotates it and pushes points away from the cursor.
- No 3D library: rotation and perspective projection are about 10 lines of math. Page weight dropped from ~220 KB to ~57 KB.
- Debugging lesson: a blank headless screenshot didn't mean "not drawing". I injected a probe that counted bright pixels on the canvas and exported the canvas as an image. Measure, don't guess.