# CLAUDE.md

Sakshi's portfolio site, also used as a hands-on DevOps learning project (Docker → CI/CD → AKS → GitOps).

## Environment
- Code lives on a locked Windows laptop (no admin). Node is portable: `%LOCALAPPDATA%\node\node-v26.13.0-win-x64` (on the user PATH).
- No Docker on the laptop. Docker lessons run on the Azure VM `vm-ubuntu-runner` (Ubuntu 24.04, user `azureuser`): Sakshi runs `git pull` + docker commands there. Claude Code is NOT logged in on the VM (seat limit).
- Laptop shell is PowerShell 5.1: use `curl.exe`, and `Invoke-WebRequest -UseBasicParsing`.

- GitHub: personal account `SakshiPuria`. Push ONLY via the SSH alias remote `git@github-personal:SakshiPuria/portfolio.git`, with the repo-local identity `sakshipuria@gmail.com`. The laptop also has office/client accounts (global git config, Credential Manager, ADO), so never switch to HTTPS or rely on global config.

## Commands
- `npm run dev` (http://localhost:4321) · `npm run build` (outputs `dist/`) · `npm run preview`

## Conventions
- All content goes in `src/data/profile.ts`. Leave the phone number off the site.
- Pin every version (npm `save-exact`, Docker image tags/digests, Action versions).
- Never commit secrets; use GitHub Secrets, later Azure Key Vault.
- Update `LEARNING_LOG.md` every session, with a resume bullet for each milestone.

## Teaching style
Short steps. After each step, give 2-4 sentences on what happened and why it matters in real jobs/Kubernetes. Let Sakshi run key commands, ask one small check question now and then, and teach reading the *first* error. Remind about Azure cost cleanup (deallocate the VM) at the end of a session.
