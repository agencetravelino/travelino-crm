# CRM_GUIDE_GEMINI.md — Architecture Complète, Logique Métier & Brief Vidéos Academy (Travelino CRM)

Guide de référence autonome à fournir à **Gemini** (Web, Gem ou autre compte) pour comprendre en détail le fonctionnement réel de **`agencetravelino/travelino-crm`** (commit de référence : `098b39f`, site live : `https://agencetravelino.github.io/travelino-crm/`) et produire des **mises à jour structurelles** ou les **nouvelles vidéos de formation Travelino Academy (Darija + FR)**.

> **Règle de sécurité (dépôt GitHub PUBLIC & Loi 09-08 CNDP)** : ce guide ne contient aucune donnée personnelle réelle, aucun mot de passe, aucune clé API ni aucun prix d'achat confidentiel.

---

## 1. Architecture Technique & Carte des Fichiers

| Fichier | Rôle exact |
|---|---|
| `index.html` | CRM monopage complet (~58 600 lignes, Tailwind + Lucide Icons + JS vanilla, **19 modules**). Persistance `localStorage` (`sak_crm_full_state_v1`) + `flushCrmStateNow()` sur les écritures critiques. |
| `site.html` | Accueil du site public (100 % Bleu dégradé `#09163B` -> `#1CACE0`, zéro vert, `Oswald` + `Roboto` + `Cairo` RTL, `FR / AR / EN`). |
| `voyages.html` | Catalogue filtrable en cascade + pages offres (`hotel-tabs` Istanbul, `date-tabs` Dubaï/Tunisie/Asie, `omra-date-tabs` avec 3 offres sous 1 filtre `Omra` et distances Haram, `national-zones` 4 zones Maroc, moteur rooming famille, comparateur hôtels). |
| `services.html` | Services CRM exposés dynamiquement + table Visas B2C (`cleanLabel`, sans préfixe pays redondant). |
| `stories.html` / `blog.html` / `agences.html` / `contact.html` | Galerie Reels 9:16, Blog CRM, Agadir (Siège) & Casablanca, Formulaire connecté aux Leads CRM. |
| `suivi.html` | Portail **Espace Voyageur** sécurisé CNDP : jauge paiement, compte à rebours, documents imprimables (`BVG`, `PLN`, `VCH` avec QR Google Maps, `BLT`, `FCT`). |
| `b2b.html` | Portail **Espace B2B / Partenaires** : tarifs Public / Commission / Net B2B, allotement, `Option 24h`, fiches programmes sans logo (`NTR`). |
| `assets/site/site.{css,js}` | Design system bleu dégradé, `TravelinoPixelEngine` (Meta+CAPI, TikTok, Snap, GTM, GA4, Ads), `TravelinoCloudAdapter`, `computeTravelinoOfficialRooming`, carrousel 5★. |
| `PROJECT_STATUS.md` | Journal partagé d'architecture, fonctionnalités livrées, TODO et résultats de vérification. |
| `GEMINI.md` | Règles obligatoires de démarrage, économie de tokens, design et Auto-Handoff. |
| `scripts/verify.mjs` | Vérificateur instantané (`< 1s`) : syntaxe JS/JSON-LD, zéro-vert public, CNDP/secrets, Jekyll MD, zéro-emoji CRM (`--diff-emoji`). |

### Règles Non-Négociables du Projet
1. **CRM (`index.html`)** : **Zéro Emoji** (icônes Lucide uniquement ; `★` U+2605 autorisé pour les avis). **Ne jamais réécrire `index.html` en entier** : travailler uniquement par tranches ciblées.
2. **Site public** : **100 % Bleu dégradé (`#09163B` -> `#1CACE0`), ZÉRO VERT**. Typographie `Oswald` (titres & prix sur 1 ligne) + `Roboto` + `Cairo` (RTL).
3. **Sécurité & CNDP** : passeports masqués à l'affichage (icône œil + session PIN 90s via `promptCrmPinGate`), jamais de `buyPrice` dans le payload public, aucune clé API/secret dans le dépôt.
4. **GitHub Pages `legacy` Jekyll** : ne pas ajouter `.nojekyll` et éviter toute syntaxe Liquid dans les fichiers `.md`.

---

## 2. Les 19 Modules du CRM (`MODULES` dans `index.html`)

| # | `id` | Groupe | Nom FR | Nom AR | Fonction clé & logique métier |
|---|---|---|---|---|---|
| 1 | `dashboard` | — | Tableau de bord | لوحة القيادة | KPI globaux, alertes J-15/J-9, départs proches, soldes caisses Agadir/Casablanca, anniversaires clients. |
| 2 | `leads` | COMMERCIAL | Leads & Devis | الطلبات والعروض | Pipeline WhatsApp, devis `DVS` en 1 clic, relances, conversion directe en Réservation. |
| 3 | `clients` | COMMERCIAL | Clients | العملاء | Fiche client, import passeports OCR, passeports masqués (œil + PIN 90s), suivi avoirs. |
| 4 | `agences` | COMMERCIAL | Agences B2B | الوكالات (B2B) | Revendeurs, Fournisseurs / Partenaires, Plateformes Online, ICE obligatoire (CGI Art. 145), Compte Fournisseur Global, Rapprochement & Compensation B2B croisée. |
| 5 | `packs` | COMMERCIAL | Packages | الباقات | **2 tableaux séparés** : `International & Omra` (inchangé) + section dédiée `Packages Nationaux (Maroc)` (`TRANSPORT & FLOTTE`, `ÉTAPES NUITÉES/PASSAGE`, `RAMASSAGES`). Modèles `Production Propre` vs `Revente / Pack Partenaire`, DMC vs `Hôtel Direct`, audit logique `auditAllCrmPacks()`. |
| 6 | `website` | COMMERCIAL | Site Web & Pixels | الموقع والبيكسل | **19e module** (5 onglets) : Catalogue publié, Contenu/Stories/Blog/Avis 5★, Leads web (SLA 15 min) + validation reçus virement, Multi-Pixels/CAPI/Attribution, Cloud/Webhook (`BroadcastChannel` + adaptateur prêt Supabase/Firebase). |
| 7 | `reservations` | OPÉRATIONS | Réservations | الحجوزات | B2C / B2B / Revente, onglet dédié `National Maroc` (+ liste d'embarquement), FIT 4 onglets (`travelers`, `services`, `visas`, `echeancier`), immutabilité des prix historiques, blocage `VCH`/`BLT` avant solde intégral. |
| 8 | `billetterie` | OPÉRATIONS | Billetterie | التذاكر | Tableau zéro répétition (`RES-...` sous `CLIENT`, `DÉTAILS VOL` date en gras + itinéraire sans compagnie, `Direct` dédupliqué, `ADD-ON` Vente/Achat/Bénéf.), **Add-on structuré** (case `Identique au billet principal` + dates + bagages numériques), Logos Compagnies DB (vide si absent), **E-Ticket A4 strict** aligné sur le PDF officiel. |
| 9 | `departs` | OPÉRATIONS | Rooming & Départs | الغرف والرحلات | Rooming List (`RML`), Check-in J-1, Vouchers `VCH` avec **QR Code Google Maps haute lisibilité (`quiet=4`)** en modes officiel / partenaire / `_NTR` / FIT / Dossier Banque. |
| 10 | `visas` | OPÉRATIONS | Visas | التأشيرات | Dossiers visas par pays/type (`nomination auto`), entrée & SLA, remboursable / partiellement / non remboursable, pièces issues de la DB, Bon de Service (`BVS`). |
| 11 | `calendrier` | OPÉRATIONS | Calendrier | التقويم | Vue mensuelle des départs, deadlines hôtels (cut-off), échéances chèques, RDV visas, rappels J-15 / J-9 / J-3. |
| 12 | `paiements` | FINANCE | Encaissements | المدفوعات والشيكات | Paiements multi-modes, règle `PMT` espèces uniquement, plafond espèces 5 000 MAD (CGI Art. 193), droit de timbre 0,25 %, chèques liés au compte unique de dépôt. |
| 13 | `factures` | FINANCE | Factures & Avoirs | الفواتير والإشعارات | Facturation séquentielle légale (`FCT`), contrôle ICE B2B, Avoirs (`AVO`), Balance âgée, hub documents 1 clic (œil). |
| 14 | `caisses` | FINANCE | Caisses & Banques | الصناديق والأبناك | Matrice **Caisses (lignes) x Modes (colonnes)**, types stricts (Caisse / Banque / Banque en ligne), transferts multi-devises (`MAD/EUR/USD/TRY/SAR/AED`), dépôt chèques unique Agadir/Casablanca. |
| 15 | `rapports` | FINANCE | Comptabilité | المحاسبة والمردودية | TVA sur la Marge (CGI Maroc Art. 125 quater : `Production Propre` = CA - coûts réels ; `Revente` = commission reçue), P&L par départ, Grand Livre CGNC, Charges (Mensuelle/Trimestrielle/Annuelle/Ponctuelle), Immobilisations CAPEX/VNC, Point Mort & Objectifs. |
| 16 | `documents` | OUTILS | Documents | المستندات والأرشيف | Arborescence Drive `01_ADM` à `06_SHR`, dossiers `CLT`, `BVG`, `FCT`, `PFM`, `VCH`, `ATT`, `IGOC` (Office des Changes 6 pages A4 + Acte de procuration montant devise), historique modale `← Retour`. |
| 17 | `referentiels` | OUTILS | Référentiels | قاعدة البيانات | DB relationnelle éditable/supprimable : Pays, Villes, Destinations, Hôtels (+ lien Google Maps), **Compagnies aériennes (+ upload Logo PNG/SVG)**, Aéroports, Visas, Excursions, Smart Excel Importer, Utilisateurs & PIN personnel. |
| 18 | `academy` | OUTILS | Academy | أكاديمية ترافلينو | Bibliothèque vidéo style YouTube (liens Google Drive) classée par groupe et reliée aux modules (`getDefaultAcademyVideos()`). |
| 19 | `parametres` | OUTILS | Paramètres | الإعدادات | Multi-succursales (Agadir Siège / Casablanca), RBAC, PIN Direction & personnel, sauvegarde Auto-Save Google Drive, synchro site web. |

---

## 3. Flux Métier Bout-en-Bout (Comment Tout Est Interconnecté)

```text
Lead / Site Web (voyages.html / contact.html)
  -> [Module 6: website] SLA 15 min + attribution Agadir/Casa + suivi Pixels/CAPI
  -> [Module 2: leads] Qualification + Devis (DVS)
  -> [Module 7: reservations] Dossier B2C / B2B / Revente / National / FIT
        |-- [Module 3: clients] Passeports masqués (œil + PIN 90s)
        |-- [Module 5: packs] Héritage tarifs, dates, DMC / Hôtel Direct, flotte - guides
        |-- [Module 8: billetterie] Assignation, Stock sièges, Add-on structuré, E-Ticket A4
        |-- [Module 9: departs] Rooming List (RML) + Voucher (VCH) QR Google Maps
        |-- [Module 10: visas] Types auto + pièces DB + BVS
  -> [Module 12: paiements] Encaissements / Chèques / Virement (règle blocage VCH/BLT si non soldé)
  -> [Module 13: factures] FCT / AVO + Hub Docs (œil)
  -> [Module 14 & 15: caisses & rapports] Trésorerie, Grand Livre CGNC, TVA sur Marge (CGI Art. 125 quater)
  -> [Portails Publics] suivi.html (client) & b2b.html (partenaires, Option 24h, NTR)
```

### Détails Critiques des Dernières Mises à Jour (à mettre en avant dans les nouvelles vidéos)
1. **Packages (`14ecf89` + `1a29982`)** :
   - **2 tableaux distincts** : `International & Omra` (inchangé) vs **`Packages Nationaux (Maroc) — Section dédiée`**.
   - Éditeur Intl/Omra épuré : barre hôtel actif sur 1 ligne (`Coût Hôtel` unique), bandeau `Contrôle Cohérence Pack` masqué quand `0` erreur critique, `hotelGrid` Omra préservé.
   - **DMC vs Hôtel Direct** (`contractChannel: 'dmc' | 'hotel_direct'`), devises dont **`AED`**, chambre **`Quint`**, tarification **`Par Chambre` / `Par Pax`**.
   - **National Maroc** : 100 % villes Maroc, étapes **`Passage` (0 nuit)** vs **`Nuitée`**, capacité vendable = **`Véhicules - Guides`** avec sièges **`#1..#Guides` bloqués**.
   - **Audit Global des Packs** (`openAllPacksLogicAuditModal`) : contrôle automatique de tous les packs.
2. **Billetterie & E-Ticket A4 (`1a29982` + `098b39f`)** :
   - Tableau zéro répétition : `RES-...` petit sous `CLIENT`, `DÉTAILS VOL` = **Date en gras** en haut + itinéraire sans compagnie en bas, `(Direct)` dédupliqué, `ADD-ON` = `Vente` / `Achat :` / `Bénéf. :`, `Inclus pack` retiré de `PRIX`.
   - **Add-on structuré** : case `Identique au billet principal (mêmes dates & bagages)`, dates `<input type="date">`, bagages **numériques** (`Cabine kg / Pièces / Kg`) — idem sur chaque segment GDS.
   - **Logos Compagnies DB** (`Référentiels -> Compagnies & Aéroports` ou bouton `Logo Compagnie`) : upload PNG/SVG ; **emplacement strictement vide si aucun logo n'est uploadé** (zéro SVG factice).
   - **E-Ticket A4 Portrait strict (1 seule page)** : en-tête 3 col., bandeau marine 3 col. (`PASSAGER / PASSENGER` | `N° DE BILLET / E-TICKET` | `RÉFÉRENCE PNR`), dates FR complètes (`DIM. 08 NOVEMBRE 2026`), cartes vols à barre gauche bleue (`H.L.E.`, coche `Économique (classe) • Confirmée`, `Bagages`, `APPAREIL • IATA/PNR`), talon pointillé récapitulatif + code-barres, pied marine ancré en bas.
3. **Vouchers `VCH` (`14ecf89`)** :
   - **QR Code Google Maps haute lisibilité (`quiet=4`)** sur tous les modes (`official`, `partner`, `_NTR`, FIT, Dossier Banque P3/6, et `suivi.html`).

---

## 4. État Actuel des Vidéos Travelino Academy (`getDefaultAcademyVideos`)

| ID | Module | Titre actuel | Durée | Statut vidéo | Action recommandée |
|---|---|---|---|---|---|
| `VID-01` | `dashboard` | 01. Tableau de bord & Pilotage Quotidien | 1:55 | À jour (Drive) | Conserver |
| `VID-02` | `leads` | 02. Leads & Devis (Pipeline WhatsApp & Conversion) | 1:49 | À jour (Drive) | Conserver |
| `VID-03` | `clients` | 03. Clients & Import Passeports (OCR + Avoirs) | 1:50 | À jour (Drive) | Mineur (ajouter passeport masqué + œil PIN 90s si refaite) |
| `VID-04` | `agences` | 04. Agences Partenaires & Revendeurs B2B | 2:07 | À jour (Drive) | Conserver |
| `VID-05` | `packs` | 05. Packages, Production Propre vs Revente & Grilles Tarifaires | 2:35 | **À METTRE À JOUR** | Intégrer : National dédié, Hôtel Direct (`AED`/`Quint`/Chambre vs Pax), Flotte − Guides, Audit Packs |
| `VID-06` | `reservations` | 06. Réservations — Création, B2B/Revente, National & FIT | 2:28 | À jour (Drive) | Optionnel (siège guide bloqué + liste embarquement) |
| `VID-07` | `billetterie` | 07. Billetterie (BLT / GDS / Blocs Sièges) | 2:09 | **À METTRE À JOUR** | Intégrer : tableau zéro répétition, Add-on structuré, Upload Logo Compagnie DB, **nouveau E-Ticket A4** |
| `VID-08` | `departs` | 08. Rooming List (RML), Départs & Check-in J-1 | 2:20 | **À METTRE À JOUR** | Intégrer : **QR Code Google Maps** haute lisibilité sur tous les VCH + `suivi.html` |
| `VID-09` | `visas` | 09. Dossiers Visas & Bon de Service (BVS) | 2:07 | À jour (Drive) | Conserver |
| `VID-10` | `calendrier` | 10. Calendrier des Départs & Échéances | 1:44 | À jour (Drive) | Conserver |
| `VID-11` | `paiements` | 11. Encaissements, Chèques & Reçus (PMT) | 2:15 | À jour (Drive) | Conserver |
| `VID-12` | `factures` | 12. Facturation Légale (FCT), Avoirs & Balance Âgée | 2:16 | À jour (Drive) | Conserver |
| `VID-13` | `caisses` | 13. Caisses Agadir/Casablanca, Banques & Devises | 2:02 | À jour (Drive) | Conserver |
| `VID-14A` | `rapports` | 14A. Comptabilité & Rentabilité — Partie 1 : TVA sur Marge & CGI | 2:05 | À jour (Drive) | Conserver |
| `VID-14B` | `rapports` | 14B. Comptabilité & Rentabilité — Partie 2 : Grand Livre, Charges & CAPEX | 2:03 | À jour (Drive) | Conserver |
| `VID-15` | `documents` | 15. Documents Officiels & Archivage Google Drive | 1:56 | À jour (Drive) | Conserver |
| `VID-16` | `referentiels` | 16. Base Référentiels (DB) & Import Excel Intelligent | 2:08 | **À METTRE À JOUR** | Ajouter : **Upload/Suppression Logo Compagnie** + liens Google Maps Hôtels |
| `VID-17` | `parametres` | 17. Paramètres Multi-Succursales (Agadir / Casablanca), RBAC & Site Web | 2:04 | À jour (Drive) | Conserver (ou scinder la partie Site Web dans `VID-18`) |
| `VID-18` | `website` | **NOUVELLE : 18. Site Web Public, Espace Voyageur, Portail B2B & Multi-Pixels** | ~2:30 | **À CRÉER** | Couvrir les 5 onglets du module `website`, `suivi.html`, `b2b.html` (Option 24h / `_NTR`), validation reçus virement & Pixels/CAPI |

---

## 5. Brief Prêt-à-Utiliser pour Générer les Nouvelles Vidéos (Darija + FR)

Pour chaque vidéo nouvelle ou mise à jour (`VID-05 v2`, `VID-07 v2`, `VID-08 v2`, `VID-16 v2`, `VID-18 NEW`), demander à Gemini de produire :

1. **Fiche vidéo structurée** (titre, durée cible `1:45–2:35`, langue `Darija + FR`, public : équipe commerciale / opérations / direction).
2. **Script voix-off minute par minute** (Darija marocaine naturelle + termes techniques exacts en FR : `Production Propre`, `Revente`, `PNR`, `H.L.E.`, `VCH`, `BVS`, `NTR`, `Option 24h`, `CAPI`, etc.) :
   - `0:00–0:15` : **Hook** (pourquoi c'est important au quotidien chez Travelino).
   - `0:15–1:45` : **Démo écran étape par étape** (chaque clic exact + ce qui s'affiche à l'écran).
   - `1:45–2:15` : **Règle métier à ne jamais oublier** (ex. blocage VCH/BLT si non soldé, logo vide si absent, sièges guides bloqués, zéro `buyPrice` public).
   - `2:15–fin` : **Récapitulatif rapide + lien avec le module suivant**.
3. **Storyboard visuel / liste des écrans à enregistrer** (avec zooms recommandés et textes courts à l'écran, zéro emoji, palette bleu Travelino `#16325C` / `#0284C7` / `#38BDF8`).
4. **Entrée JS exacte** prête à être ajoutée dans `getDefaultAcademyVideos()` au retour sur Antigravity :
   - Champs : `id`, `moduleId`, `group`, `title`, `duration`, `lang`, `desc`, `driveUrl` (placeholder jusqu'à upload), `status`.

---

## 6. Format de Retour Obligatoire (`HANDBACK GEMINI`)

À la fin de chaque session avec Gemini, lui demander de retourner un bloc `HANDBACK GEMINI` avec :
1. **Résumé** des livrables (scripts/vidéos créés, ou fichiers/fonctions modifiés avec diff précis).
2. **Branche/commit** (si Git dispo) ou **liens Google Drive** des nouvelles vidéos générées.
3. **Points / risques à auditer** au retour sur Antigravity.
4. **Prochaine étape exacte**.
