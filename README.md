# Sakshi Puria · Portfolio

Personal portfolio site for a Cloud & DevOps Engineer, and a hands-on DevOps project: the site is built, containerized, scanned, and deployed through an automated pipeline.

## Stack

| Layer | Tool |
|---|---|
| Site | [Astro](https://astro.build) 7 (static output, zero client JS except the theme toggle) |
| Runtime | Node.js 26 LTS (build only) |
| Container *(planned)* | Multi-stage Docker build → unprivileged nginx |
| CI *(planned)* | GitHub Actions: build, checks, Trivy scan, push to GHCR |
| Hosting *(planned)* | Azure Static Web Apps (Free) with deploy on push |
| Platform *(planned)* | AKS with Helm and Argo CD |

## Run locally

```bash
npm ci          # install exact versions from package-lock.json
npm run dev     # dev server at http://localhost:4321
npm run build   # production build into dist/
npm run preview # serve the built dist/ locally
```

## Project layout

```
src/data/profile.ts   # all site content (edit this to update the site)
src/pages/index.astro # page structure
src/layouts/Base.astro# <head>, theme handling
src/styles/global.css # design tokens and styles
public/               # static files copied as-is
```

## Roadmap

- [x] Static site with light/dark mode, responsive and accessible
- [ ] GitHub repository with protected `main`
- [ ] Dockerfile: multi-stage, non-root, health check
- [ ] GitHub Actions CI with Trivy scanning and GHCR push
- [ ] Deploy to Azure Static Web Apps on push, PR preview environments
- [ ] Deploy the container to AKS (Deployment, Service, Ingress, TLS), then Helm and Argo CD

See [LEARNING_LOG.md](LEARNING_LOG.md) for what was learned at each step.
