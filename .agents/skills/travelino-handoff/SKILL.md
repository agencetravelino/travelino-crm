---
name: travelino-handoff
description: >-
  Manages automatic post-task handoffs, proactive incremental wip/* checkpoints to prevent losing work when AI credits run out, and seamless multi-account resumes on travelino-crm. Activate automatically after every completed task, during multi-step/heavy tasks, or whenever the user says "وجد handoff", "PREPARE HANDOFF", "سالي الصولد", "غادي نبدل الكونط", "كمل من handoff", "فين وصلنا", "كمل الخدمة".
---

# Travelino Multi-Account Antigravity Handoff

Use this workflow whenever working on or switching between Antigravity accounts on `/home/antigravity/agencetravelino/travelino-crm`.

## Mode 0 — Automatic Post-Task & Anti-Quota-Cutoff Checkpoints (Always Active)

- **After EVERY completed task (unprompted):** run `node /home/antigravity/agencetravelino/travelino-crm/scripts/verify.mjs` (add `--diff-emoji` if `index.html` was modified), update `PROJECT_STATUS.md` Section `0` (`Statut actuel`, `Branche active`, `Dernier travail effectué`, `Prochaine étape exacte`), commit, and push to `origin main`.
- **During multi-step / heavy tasks (proactive low-credit protection):** because an agent cannot run tool calls after credits hit `0`, slice large tasks into small atomic phases (`Phase 1`, `Phase 2`...) and push an incremental checkpoint (`git checkout -B wip/<short-topic>` + `PROJECT_STATUS.md` Section `0` listing the exact remaining steps + `git push -u origin wip/<short-topic>`) after **each** phase — or immediately if quota/rate-limit friction appears or remaining work is large. Once all phases finish and pass `node scripts/verify.mjs --diff-emoji`, merge `wip/<short-topic>` into `main`, reset Section `0` to `Prêt / Stable sur main`, push `main`, and delete `origin/wip/<short-topic>`.

## Mode A — Prepare Handoff Before Switching Account (`وجد handoff` / low solde)

1. Run the fast check with the CRM emoji diff guard:
   ```bash
   node /home/antigravity/agencetravelino/travelino-crm/scripts/verify.mjs --diff-emoji
   ```
2. Choose the target branch:
   - If the task is complete and verified (`verify.mjs` passes with no half-finished UI): stay on `main`.
   - If stopping mid-task because solde is low: switch to a WIP branch (`git -C /home/antigravity/agencetravelino/travelino-crm checkout -B wip/<short-topic>`) so live GitHub Pages (`main`) stays 100% stable while all unfinished edits are pushed to GitHub.
3. Update `## 0. Handoff Multi-Comptes Antigravity (État en direct)` at the top of `PROJECT_STATUS.md` with:
   - `Statut`
   - `Branche active`
   - `Dernier travail effectué` (exact files & functions touched)
   - `Prochaine étape exacte`
4. Re-run `node scripts/verify.mjs`, then commit and push everything:
   ```bash
   git -C /home/antigravity/agencetravelino/travelino-crm add -A
   git -C /home/antigravity/agencetravelino/travelino-crm commit -m "chore(handoff): <short summary>"
   git -C /home/antigravity/agencetravelino/travelino-crm push -u origin <branch>
   ```
5. Reply concisely in Darija telling the user everything is pushed and they only need to type **`كمّل من handoff`** on the other Antigravity account.

## Mode B — Resume Work on the Second Antigravity Account (`كمّل من handoff` / `فين وصلنا`)

1. Fetch all remote branches and inspect the 5 most recent remote commits:
   ```bash
   git -C /home/antigravity/agencetravelino/travelino-crm fetch --all --prune
   git -C /home/antigravity/agencetravelino/travelino-crm for-each-ref --sort=-committerdate --count=5 --format='%(refname:short) | %(committerdate:iso8601) | %(subject)' refs/remotes/origin
   ```
2. If an `origin/wip/*` branch is newer than `origin/main`, check it out (`git -C /home/antigravity/agencetravelino/travelino-crm checkout -B wip/<topic> origin/wip/<topic>`); otherwise run `git -C /home/antigravity/agencetravelino/travelino-crm pull --ff-only origin main`.
3. Read ONLY lines `1–65` of `PROJECT_STATUS.md` (`## 0. Handoff Multi-Comptes Antigravity`), report the current status in 2–3 lines in Darija, and continue directly from `Prochaine étape exacte` without re-scanning `index.html`.
4. Once a `wip/*` feature is completed and passes `node scripts/verify.mjs --diff-emoji`, merge it into `main`, update `PROJECT_STATUS.md` Section `0` back to `Prêt / Stable sur main`, run `git push origin main`, and delete the remote `wip/*` branch (`git push origin --delete wip/<topic>`).
