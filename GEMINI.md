# GEMINI.md — Travelino CRM (Smart Agency Keys)

Guide auto-chargé par **Google Antigravity** à l'ouverture de chaque session (tous comptes confondus) sur `agencetravelino/travelino-crm`.

## 1. Démarrage & Économie de Solde (Obligatoire)

1. Lire **uniquement** les lignes `1–65` de `PROJECT_STATUS.md` (`## 0. Handoff Multi-Comptes Antigravity` + `## 1. Architecture`) avant toute modification.
2. **NE JAMAIS** lire `index.html` en entier (`~57 200` lignes / `4.9 MB`). Localiser les fonctions via :
   ```bash
   rg -n "function <nom>" index.html
   ```
   puis lire uniquement des tranches ciblées de `80–150` lignes avec `view_file`.
3. Utiliser le vérificateur instantané (`< 1s`, zéro dépendance) au lieu de réécrire des scripts de test temporaires :
   ```bash
   node scripts/verify.mjs --diff-emoji
   ```
   *(Omets `--diff-emoji` si tu n'as pas modifié `index.html`.)*

## 2. Carte Rapide de `index.html` (~57 200 lignes)

| Plage de lignes | Contenu principal |
|---|---|
| `L1–946` | Shell HTML, styles CSS CRM & scripts CDN (Tailwind, Chart.js, Lucide, SheetJS, QRCode). |
| `L947–15861` | `state` initial & données réelles seedées CNDP-safe (`_driveRealDataSeedV3`). |
| `L15862–18238` | Helpers UI (`showToast`, `openModal`, `goBackModal`), sécurité & session PIN 90s (`promptCrmPinGate`). |
| `L18239–20112` | Sidebar/Header, persistance `localStorage` (`flushCrmStateNow()`), intégrité relationnelle (`auditAndRepairCrmRelations`) & Google Drive Auto-Save. |
| `L20113–25055` | Multi-succursales (`Agadir` / `Casablanca`) & Smart Excel/CSV Importer. |
| `L25056–37506` | Moteur comptable B2B, `Packages` (Propre/Revente, International/Omra/National), `Réservations`, `FIT` & `Leads`. |
| `L37507–41736` | `Caisses`, Chèques, TVA sur la Marge (CGI Maroc Art. 125 quater) & `Travelino Academy TV`. |
| `L41737–54126` | Modales métier, Dossier `Office des Changes` (6 pages A4), `Billetterie` 11 col. & import GDS, `Visas` 12 col., `Factures` Hub & 19e module `Site Web & Pixels` (`website`). |
| `L54127–57200` | Pipeline `renderApp()`, écouteurs d'événements, séquence de boot & guides interactifs. |

## 3. Règles Métier & Design Non-Négociables

- **Site public** (`site.html`, `voyages.html`, `services.html`, `stories.html`, `blog.html`, `agences.html`, `contact.html`, `suivi.html`, `b2b.html`, `visas.html`, `sur-mesure.html`, `guides.html`, `assets/site/site.{css,js}`) :
  - **100 % Bleu dégradé (`#09163B` → `#1CACE0`), ZÉRO VERT**.
  - Typographie `Oswald` + `Roboto` + fallback `Cairo` (RTL), trilingue `FR / AR / EN`.
  - Activer le skill/plugin **`modern-web-guidance`** avant d'ajouter ou refondre des composants HTML/CSS/JS.
- **CRM (`index.html`)** :
  - **Zéro Emoji** : icônes **Lucide** (`data-lucide`) uniquement (seul `★` U+2605 est autorisé pour les avis 5★).
  - Préserver le scroll/focus lors des rafraîchissements (`modalKey`), garder la protection PIN 90s (`promptCrmPinGate`), et appeler `flushCrmStateNow()` sur les écritures critiques.
- **Dépôt GitHub PUBLIC & Loi 09-08 CNDP** :
  - Hébergé sur `https://agencetravelino.github.io/travelino-crm/` (build GitHub Pages `legacy` Jekyll — ne pas ajouter `.nojekyll` et éviter toute syntaxe Liquid dans les fichiers `.md`).
  - Ne jamais exposer ni commiter de vrais passeports/CIN/téléphones complets, de `buyPrice` dans le payload public, ni de clés/tokens API secrets.

## 4. Handoff Automatique & Checkpoints Anti-Coupure Solde (Obligatoire)

1. **Handoff automatique après CHAQUE tâche terminée (sans attendre la demande de l'utilisateur)** : dès qu'une tâche est finie et vérifiée, exécuter `node scripts/verify.mjs` (ajouter `--diff-emoji` si `index.html` a été modifié), mettre à jour `PROJECT_STATUS.md` Section `0` (`Statut actuel`, `Branche active`, `Dernier travail effectué`, `Prochaine étape exacte`), puis `git commit` + `git push origin main`.
2. **Protection anti-coupure solde / checkpoints incrémentaux automatiques** : sur toute tâche lourde ou multi-étapes (ou dès qu'un sous-agent/outil signale une limite de quota ou que la tâche risque de dépasser le solde restant), découper le travail en petites étapes atomiques et pousser un checkpoint **à la fin de chaque sous-étape** sur `wip/<sujet>` (avec `PROJECT_STATUS.md` Section `0` à jour sur la prochaine étape exacte) afin qu'une coupure soudaine de crédits IA ne perde jamais le travail dans la VM.
3. **Commandes rapides utilisateur** (skill `.agents/skills/travelino-handoff/SKILL.md`) :
   - **`وجد handoff`** (ou `PREPARE HANDOFF` / solde bas / changement de compte) → exécuter immédiatement le Mode A de `.agents/skills/travelino-handoff/SKILL.md`.
   - **`كمّل من handoff`** (ou `فين وصلنا`) → exécuter le Mode B (`git fetch --all --prune`, branche la plus récente `origin/wip/*` ou `origin/main`, lecture `PROJECT_STATUS.md` `L1–65` uniquement, et reprise directe à `Prochaine étape exacte`).
