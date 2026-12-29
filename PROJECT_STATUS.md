# PROJECT_STATUS.md — Travelino CRM (Smart Agency Keys)

> Fichier de suivi partagé du dépôt `agencetravelino/travelino-crm` (hébergé sur GitHub Pages : `https://agencetravelino.github.io/travelino-crm/`).
> **Dernière mise à jour :** 2026-12-28

---

## 1. Architecture actuelle & fichiers principaux

| Fichier | Rôle |
|---|---|
| `index.html` | Application CRM monopage complète (~56 501 lignes, HTML + Tailwind + Lucide Icons + JavaScript vanilla). Persistance via `localStorage` (`sak_crm_full_state_v1`) avec flush immédiat sur les écritures critiques (`flushCrmStateNow()`). |
| `site.html` | Site web vitrine public autonome (HTML5 + Vanilla CSS, responsive, FR/AR RTL), synchronisé en direct avec le CRM via `localStorage` (`travelino_public_site_sync_v1` et `travelino_site_leads_queue_v1`). |
| `assets/site/` | Visuels éditoriaux haute qualité (`hero_istanbul.jpg`, `hero_dubai.jpg`, `hero_omra.jpg`, `hero_maroc.jpg`). |
| `PROJECT_STATUS.md` | Journal partagé d'architecture, fonctionnalités livrées, champs ajoutés au `state`, TODOs et vérifications effectuées. |

### Modules principaux dans `index.html`
- **Dashboard & Multi-Succursales** : Agadir / Casablanca, RBAC (`Accès Total (Admin)`, `Supervision & Opérations`, `Finance & Trésorerie`, `Vente & Dossiers`, etc.), PIN Direction par défaut `2026` + PIN personnel par utilisateur (`u.pin`).
- **Packages (`renderPackages`, `renderPackEditorModal`, `saveFullPack`)** : Omra/Hajj, Internationaux, Nationaux (Maroc multi-départs & étapes Passage/Nuitée), vérification contrat DMC par type de chambre, gestion des deux modèles d'exploitation (`Production Propre` / `Revente / Pack Partenaire`).
- **Réservations (`renderReservations`, `openEditResModal`, `saveEditResDraft`, `recalcDossierTotals`, `computeResFinances`)** : Packs, National (onglet dédié + liste d'embarquement imprimable), À la Carte / FIT (4 onglets), immutabilité des prix historiques (`bookedBasePrice`, `excursionSnapshots`).
- **Agences B2B (`renderAgences`, `renderSupplierLedgerTab`, `renderB2bCompensationTab`)** : Revendeurs B2B, Fournisseurs / Partenaires, Plateformes Online, Comptes Fournisseurs Globaux, Rapprochement & Compensation B2B croisée.
- **Finance & Comptabilité (`renderCaisses`, `renderRapports`, `renderTvaMargeSection`, `renderPnlDepartTab`, `renderChargesRoiTab`, `renderGrandLivreTab`)** : Matrice Caisses × Modes de paiement avec contrôle de compatibilité, compte de dépôt chèques unique, Grand Livre CGNC, TVA sur la Marge (CGI Maroc Art. 125 quater), Charges (Mensuelle/Trimestrielle/Annuelle/Ponctuelle), Immobilisations & Amortissements (CAPEX/VNC), Seuil de rentabilité & Objectifs.
- **Documents & Navigation modale** : `BVG`, `FCT`, `PFM`, `DVS`, `ATT`, `PMT`, `AVO`, `BVS`, `VCH`, `IGOC` + historique de navigation `← Retour` (`window._modalHistory`, `goBackModal()`).
- **Synchronisation Site Web** : `buildPublicSitePayload()`, `syncPublicSiteStorage()`, `ingestPendingSiteLeads()`, `renderParamWebsiteTab()`.

---

## 2. Journal des fonctionnalités implémentées

### 2026-12-28 — Multi-Module Upgrade V2 (Clients, National, Base DB, Billetterie, Rooming/Banque, Visas, Factures, Commissions, UI/Scroll)
- **Scroll-Position Lock & Micro-Animations GPU** : ajout des animations légères (`crmViewFadeIn`, `crmModalEnter`, `crmBackdropFade`, `prefers-reduced-motion`), styles `.crm-db-icon-btn` / `.crm-db-edit-btn` / `.crm-db-del-btn`, scrollbars fines `#modalBody`, préservation du `scrollTop` / `window.scrollY` / `scrollLeft` et du focus/caret lors des mises à jour sur place (`openModal()`, `renderApp()`, clés `modalKey` explicites dont `pack_editor`, `res_edit`, `rml_preview`, `procuration_modal`, `visa_docs_hub`, `facture_docs_hub`, `db_integrity_audit`). *(Polissage visuel & animations intégrés directement dans `index.html`, aucune extension externe "Firma" présente dans le dépôt.)*
- **Clients (CNDP-safe)** : expansion déterministe des coordonnées anonymisées (`*`/`****`) en données marocaines synthétiques réalistes et complètes (`upgradeAnonymizedClientsAndSyncRelations`, flag `_fixRealClientCoordsV1`) propagées vers réservations/voyageurs/paiements/billets/visas/documents/avoirs, tout en masquant `passport`, `cin`, `phone`, `email` dans l'UI (`formatSensitivePhone`, `formatSensitiveEmail`) jusqu'au déverrouillage PIN.
- **Base de Données (Référentiels) & Audit d'Intégrité Relationnelle** : icônes Lucide universelles (`pencil` / `trash-2`) dans tous les onglets de `openReferentialsModal` (suppressions protégées par PIN frais), nouveau sous-onglet `Ramassages` (`pickups`, `state.refPickupRegions`), et moteur d'audit/réparation relationnelle (`auditAndRepairCrmRelations(autoFix)` — 9 contrôles, `openDbIntegrityAuditModal`, bouton dédié dans Base DB & `Paramètres`).
- **Packages Nationaux (Refonte Experte)** : seed Maroc dédié (`ensureMoroccoNationalDbSeed()` : villes, 15 aéroports domestiques, `AT`/`3O`, 8 hôtels marocains, 6 destinations), filtrage strict Maroc uniquement (`isHomeCountryCity`, `getHotelsForPackCity`), sélecteur de transport en tête à 4 modes (`terrestre`, `vol_domestique`, `combine`, `sans_transport` via `setNationalPackTransportType`), paramètres vol complets identiques à l'International quand le vol est actif, lignes véhicules éditables `Type × Quantité × Places` (`vehicleLines`, `syncGroupVehicleLines`, `addNationalVehicleLine`, `updateNationalVehicleLine`, `removeNationalVehicleLine`) et synchronisation `priceDeltaMad`.
- **Billetterie (Refonte 8 points)** : en-tête inline sans menu `Plus` (`inlineActions: true`), 15 logos SVG compagnies (`renderAirlineLogoBadgeHtml`), sélecteur de marque E-Ticket (`Travelino` / `Autre Agence B2B` / `Neutre` transmis à `openBrandedBLTPreview`), importateur GDS/PDF multi-billets & multi-passagers avec scoring **Date Départ + Nom** (`parseBatchGdsTickets`, `findBestCrmPassengerMatch`), édition/synchronisation rapide des Add-ons (`openTicketAddonQuickModal`, `saveTicketAddonQuick`, `syncTicketAddonToReservation` — ex: achat `900` / vente `1200` → `+1200` sur la réservation liée), billets assignés seedés de façon idempotente (`seedAssignedBilletsExamples`, flag `_seedAssignedBilletsV1`), et onglet `Stock Billets` (`state.filters.billTab='stock'`) avec colonnes séparées `LOT (PNR GROUPE)` & `SOURCE D'ACHAT`, filtres complets et suivi `Émis` vs `Assignés non émis` (`computeSeatBlockUsage`).
- **Rooming Dual-View, Procuration Devise & Dossier Banque 6 Pages** : bascule `Vue Tableau` / `Vue Chambres` (`state.filters.rmlRoomDisplay`, `renderHotelRoomsVisualCards`) dans `renderDeparts` et `openRmlPreviewModal` (`window._rmlModalRoomView`) ; montant devise éditable par voyageur (`USD`/`EUR`/`SAR`/`AED`) pour l'`Acte de Procuration` (`meta.paxCustomDev`, `updateOcPaxCustomDev`, `openSingleProcurationModal`) ; refonte de `buildOfficeChangesBundleHtml` générant **6 pages A4 séparées par voyageur** (1 document = 1 page : Passeport, CIN, Voucher Hôtel, Billet/PNR, Bon de Voyage, Procuration Dotation Touristique) avec cases à cocher de sélection (`meta.bundlePages`).
- **Visas (Tableau 12 colonnes, Remboursement & Récupération DB)** : tableau `Suivi` à **12 colonnes** (`SÉRIE VISA`, `NOM`, `SOURCE CLIENT` 3 lettres `B2C`/`REV`/`PRT`, `PAYS & TYPE`, `CADRE` Pack/Individuel, `FOURNISSEUR`, `ENTRÉE & SLA`, `ÉTAT DOC`, `STATUT`, `FINANCE` + badge remboursement, `DOC` Œil `openVisaDocsHubModal` BVS + Visa Émis, `ACTIONS` icônes Edit/Supp PIN) ; politiques de refus structurées (`computeVisaRefundInfo` : `non_remboursable`, `partiel` fixe/`%`, `remboursable`) ; récupération 1-clic depuis la Base CRM (`pullVisaDocFromDb` : Passeport, CIN, Photo, Hôtel, Billet CRM) et saisie/upload d'un billet externe fourni par le client (`v.externalTicket`, `saveVisaExternalTicket`, `uploadVisaExternalTicketFile`).
- **Factures (Hub Œil 1 page)** : extraction de `buildTravelinoDocSheetData` (sans régression sur `openTravelinoDocModal`), création de `openFactureDocsHubModal(resId, 'ALL')` regroupant tous les documents du dossier (`FCT`, `PFM`, `BVG`, `PMT`, `AVO`) sur 1 page scrollable/imprimable, et remplacement des 6 boutons de la colonne `DOCS` par un bouton Œil unique avec compteur.
- **Commissions Commerciaux par Service & Programme (Gate Objectif Mensuel)** : extension de `state.commSettings` (`ensureCommSettings()` : `targetMetric`, `unlockRule` `full_after_target` / `excess_only`, `agentTargets`, `serviceRules` sur 6 services : `packs_int`, `packs_omra`, `packs_nat`, `billetterie`, `visas`, `fit`, et `programmeOverrides` par programme spécifique). `computeTeamCommissionRows()` retourne strictement **`payableCommission = 0` (`commission = 0`)** tant que l'objectif mensuel n'est pas atteint et débloque la commission dès dépassement ; `renderTeamCommissionsTab()` affiche la grille éditable, les exceptions programmes, la progression et le statut `Débloqué` / `Bloqué`.

### 2026-12-28 — Mise à jour globale CRM : Sécurité PIN 90s, Clients inline, Packages Int./Nat., Billetterie 11 col. & GDS, Archivage Visas émis & Academy Thème
- **Academy TV (`getDefaultAcademyVideos`, `renderAcademy`)** : mise à jour des 18 liens Google Drive (`VID-01` `1TlAIWxI3ceZ92XIJgaYnGKOfFGoyLsuI` → `VID-17` `1A1dv7VZNuXE0RuVUWFaQQDcYii2IpZZm`, incluant `VID-14A` `1z83VSKjlSHLqBHNqpcc9fxxiekJ4rQkE` et `VID-14B` `1fD0j_QWuW8WSbtZy2m71XUtwxx4TkZrr`) et habillage dynamique des cadres/lecteurs/vignettes selon le thème actif (`[data-crm-theme]`, classes `.acad-theater-frame`, `.acad-thumb-box`, `.acad-play-circle`).
- **Sécurité PIN globale & Session de décryptage 90s** : `CRM_DECRYPT_IDLE_MS = 90000`, re-verrouillage automatique après 90s d'inactivité (`lockCrmSensitiveSession`), bouton d'état `renderDecryptSessionBtnHtml()`, et vérification PIN obligatoire (`promptCrmPinGate`) avant toute modification ou suppression sur l'ensemble des modules (`Clients`, `Réservations`, `FIT`, `Packages`, `Agences`, `Billetterie`, `Blocs Sièges`, `Visas`, `Référentiels`).
- **Clients** : suppression du menu `Plus` (actions alignées sur la même ligne que `Nouveau client`) et normalisation stricte des sources clients en `B2C Direct` ou `B2B Revendeur` (`_fixClientSourceB2cB2bV1`).
- **Packages Internationaux & Partage Bénéfice Activités** : résumés compacts 1 ligne (`isPackSecOpen`/`togglePackSec`), liaison automatique `DMC Visa` ↔ `state.refVisaCatalog` (`autoBindPackDmcVisaFromDb`), saisie groupée des commissions B2B (`global` / `per_hotel` / `per_date` + `dateCommOverrides`), gestion des taxes de séjour hôtels (`incluse` / `uniforme` / `par étoiles` presets `DXB`/`TUN`/`EUR` / `par hôtel`) & pourboires (`resolvePackNonIncludedLine`), import/téléchargement de programme `.pdf`/`.docx`/`.txt` avec scanner `Jour 1..N` (`scanPackProgramDocIntoItinerary`), et répartition de marge activités (`Agence` / `Guide` / `Autre`, `computeExcursionProfitSplit`).
- **Packages & Réservations National** : 3 modes de transport (`terrestre`, `vol`, `sans_transport`) avec exclusion automatique des dossiers sans vol dans `Billetterie`, masquage des villes `Passage` (`0 nuit`) dans la section hôtels + compteur de nuitées + `Swap` hôtel dernière minute (`openLastMinuteHotelSwapModal`), étapes personnalisées hors destination, liste régionale des points de ramassage (`state.refPickupRegions` : `Sud`, `Ouest`, `Centre`, `Nord & Oriental`) sélectionnable par voyageur, séparation `Type de véhicule` / `Places` (`formatVehicleLabel`) + flotte multi-véhicules par départ + choix du numéro de siège terrestre (`#1..#Cap`). Correction du typo `curGrp` → `curG` dans le sélecteur de siège voyageur (`renderEditResModalBody`).
- **Billetterie 11 colonnes, Hub BVG 3 onglets, 11 scénarios No-Show/Modif & Import GDS par lot** : nouveau tableau 11 colonnes (`PRIX / BÉNÉFICE` avec marge nette sur `Billet Sec`, compteur multi-PNR `1/2 PNR`), bouton Œil (`openTicketDocsHubModal` : `Design Travelino`, `Billet Original GDS/Cie`, `Modifié & Historique`), workflow expert 11 scénarios (`modHistory[]` + imputation optionnelle `r.fraisSupp`), et importateur GDS multi-passagers (`parseBatchGdsTickets` / `confirmBatchGdsImport`).
- **Visas émis & archivés** : enregistrement permanent du visa délivré (`openIssueVisaModal` / `saveIssuedVisaRecord` : `visaNumber`, `entriesGranted`, dates de validité, PDF/image) synchronisé dans `state.visas`, `client.issuedVisas[]`, `state.documents` et la réservation liée.

### 2026-12-27 — Travelino Academy TV : 18 vidéos de formation Google Drive (`VID-01` à `VID-17`)
- **Intégration complète dans `index.html`** (`getDefaultAcademyVideos()` & `ensureAcademyState()`):
  - **18 capsules vidéo réelles** (`VID-01` à `VID-17`, dont `VID-14A` TVA sur Marge & CGI et `VID-14B` Grand Livre / Charges / CAPEX) toutes liées à leurs URLs Google Drive (`/view?usp=drivesdk`), converties automatiquement en lecteur intégré `/preview` et vignettes Drive via `getAcademyVideoEmbedInfo()`.
  - **Durées exactes, titres, descriptions et statut** `Formation complète (Drive)` alignés sur les modules livrés (`Production Propre vs Revente`, `FIT 4 onglets`, `Matrice Caisses x Modes`, `Charges/CAPEX/VNC`, `PIN personnel`, `synchro site.html`).
  - **Migration automatique transparente** : `ensureAcademyState()` met à jour les vidéos existantes stockées dans `localStorage` et ajoute toute vidéo manquante sans perdre la progression `state.academyWatched`.

### 2026-12-27 — Navigation photo → tableau & Calculateur multi-chambres (adultes / enfants)
- **Clic sur n'importe quelle photo / carte (`site.html` & `voyages.html`)** : redirige directement vers le tableau interactif de la destination (`voyages.html?dest=IST|DXB|TUN|OMR|NRD`) via `getDestBoardKey()` / `goPackBoard()`.
- **Calculateur multi-chambres dans la modale de réservation (`assets/site/site.js` & `site.css`)** :
  - Chaque ligne du tableau transmet la grille complète `{ single, double, triple, quad, quint, enf411, enf24, bebe }`.
  - Support de **plusieurs chambres** (`+ Ajouter une chambre` / `Supprimer`), sélection du type de chambre et des compteurs **`Adultes (12+)`, `Enf. 4-11`, `Enf. 2-4`, `Bébés 0-2`** par chambre.
  - **Règles tarifaires métier strictes (`computeRoomBreakdown`)** :
    - `DOUBLE` / `TRIPLE` avec `1` adulte + enfant(s) : **1er enfant promu au tarif Adulte** (2e lit) avec alerte explicite.
    - `DOUBLE` avec `1` adulte seul : tarif `SINGLE` appliqué.
    - `QUAD` / `QUINTUPLE` (Omra) : tarif par lit.
    - `BÉBÉ` (<2 ans) : tarif bébé sans lit.
  - **Récapitulatif détaillé ligne par ligne** (sous-total par chambre + Total estimé global), transmis tel quel vers **WhatsApp** et la file **Leads CRM**.

### 2026-12-27 — Photos destinations réelles depuis `Travelino - Places` (`assets/site/places/`)
- **11 photos haute qualité sans texte** extraites du dossier Google Drive `Travelino - Places` (`1p4TIBowDsY3o1Nh1Ogi1CHhvJ7hLw_Mk`) et optimisées (`max 1280px`, JPEG progressif `116–362 Ko`) : `istanbul2.jpg`, `istanbul.jpg`, `dubai.jpg`, `dubai2.jpg`, `egypt.jpg`, `malaysia.jpg`, `bali.jpg`, `nord.jpg`, `ifrane.jpg`, `merzouga.jpg`, `dakhla.jpg` (+ `hero_omra.jpg` et `hero_tunisie.jpg` car pas de sous-dossier dédié dans `Travelino - Places`).
- **Format `16:10` paysage propre** sur `.pack-media`, Hero, blog et vignettes des tableaux de `voyages.html`.
- **Affiches officielles conservées en bonus** : bouton *Voir l’affiche officielle* dans le Hero (`site.html`) et clic sur les vignettes des tableaux tarifaires (`voyages.html`) pour ouvrir le flyer `assets/site/real/*_poster.jpg` en lightbox.
- **CRM (`index.html`)** : `state.packs[].siteImage` migré vers `assets/site/places/*.jpg` avec flag `_drivePlacesPhotosV1` dans `CRM_PERSIST_KEYS`.

### 2026-12-27 — Affiches officielles réelles importées de Google Drive (`assets/site/real/`)
- **9 visuels officiels Travelino** extraits des dossiers `PRG - IST27AT`, `PRG - DXB27`, `PRG - TUN27BJ`, `PRG - OMR2701`, `PRG - OMR2702`, `PRG - EGY26 08N`, `PRG - KLB26 14D`, `PRG - NAT27IFR_CAS` et `PRG - MRZ02N26_CAS`, optimisés en JPEG progressif `1000px` (`218–357 Ko` chacun) : `ist_poster.jpg`, `dxb_poster.jpg`, `tun_poster.jpg`, `omr_poster.jpg`, `omr_rmd_poster.jpg`, `egy_poster.jpg`, `klb_poster.jpg`, `nat_poster.jpg`, `mrz_poster.jpg`.
- **Intégration sans recadrage** : ratio `3:4` sur `.pack-media`, vignettes cliquables (`openPosterLightbox`) sur les tableaux tarifaires de `voyages.html`, affiche officielle flottante dans le Hero de `site.html`, et déduplication par destination (`Istanbul`, `Dubaï`, `Omra`) sur la sélection Accueil.
- **Synchronisation CRM (`index.html`)** : `state.packs[].siteImage` mis à jour vers `assets/site/real/*.jpg` + flag de migration `_driveRealPostersV1` dans `CRM_PERSIST_KEYS`.

### 2026-12-27 — Tableaux tarifaires interactifs par destination (`voyages.html` & `visas.html`)
- **Logique métier par destination** (données réelles issues de `istanbul_2027.xlsx`, `programmes_actifs.xlsx` et `nord_bus_2026.xlsx`, dans `assets/site/site.js` et `assets/site/site.css`) :
  - **Istanbul (`IST`) — Vue Dates + Switch Hôtel** : `16` dates réelles × types de chambres (`SINGLE / DOUBLE / TRIPLE / ENF 4-11 / ENF 2-4 / BÉBÉ`) avec onglets de changement d'hôtel (`GRAND ONS 3*`, `GRAND ASIYAN 4*`, `HAMIT 3*`).
  - **Dubaï (`DXB`) & Tunisie (`TUN`) — Vue Hôtels + Switch Date** : `7` hôtels Dubaï (`Wescott 3*` → `The Tower Plaza 5*`, y compris tarifs salons `AEEDC` & `Arab Health`) et `3` hôtels Tunisie × chambres avec switch par date.
  - **Omra (`OMR`) — Blocs par Date & Formules Hôtels** : `6` dates confirmées affichant chacune ses propres formules (`Éco / Éco+ / Confort / Luxe`, hôtels Médine + Mecque, `LS/PDJ`, `QUINT / QUAD / TRIPLE / DOUBLE`).
  - **Maroc National (`NRD`) — Switch Date + Groupes Bus** : groupes `Départ Sud` et `Départ Axe` avec points de ramassage et places restantes.
- **Pré-réservation au clic** (`openMatrixReserveModal`) : cliquer sur n'importe quel tarif ouvre le formulaire pré-rempli (`date`, `hôtel/formule`, `chambre`, estimation live, WhatsApp direct, file leads CRM).
- **`visas.html`** : vue **Tableau comparatif par défaut** (`32` visas, colonnes `Type & Pièces / Pays / Délai / Centre / Tarif Public / Action`) + bascule `Cartes`.
- **`index.html` (`buildPublicSitePayload`)** : limite `departures` augmentée de `8` à `20` avec métadonnées tarifaires par date.

### 2026-12-27 — Site web public multi-pages (7 pages dédiées + assets partagés)
- **Découpage clair & pratique** avec design system et moteur partagés dans `assets/site/site.css` et `assets/site/site.js` (header/footer/modale/WhatsApp/menu mobile + langue `FR / العربية RTL / EN` persistée dans `localStorage` entre les pages) :
  - `site.html` — **Accueil** (Hero slider, recherche rapide vers `voyages.html`, 4 raccourcis, 3 voyages phares, 3 visas populaires, stats, avis Google, CTA).
  - `voyages.html` — **Voyages & Omra** (filtres catégorie/recherche/budget/tri + simulateur chambre + liens profonds `?pack=`, `?cat=`, `?q=`).
  - `visas.html` — **Visas Express** (32 visas structurés, filtres pays, recherche, tri + modale avec pièce jointe + lien `?visa=`).
  - `sur-mesure.html` — **Sur-Mesure (FIT)** (3 étapes claires + formulaire dédié vers `travelino_site_leads_queue_v1`).
  - `suivi.html` — **Suivi & Espace B2B** (suivi dossier CNDP-safe + candidature partenaire B2B).
  - `guides.html` — **Guides & Blog** (articles synchronisés du CRM avec modale de lecture).
  - `contact.html` — **Agences & Contact** (Agadir & Casablanca, horaires, WhatsApp direct, formulaire rapide et FAQ).
- **Redirection transparente** des anciens liens profonds (`site.html?pack=...` → `voyages.html?pack=...`, `site.html?visa=...` → `visas.html?visa=...`).
- **`sitemap.xml`** mis à jour avec les 7 URLs publiques.

### 2026-12-27 — Catalogue Visas enrichi depuis `visas_tarifs.xlsx` (Structure CRM prioritaire)
- **Principe respecté** : la structure métier interne du CRM (`computeVisaAutoIdentity`, `autoId`, `autoName`, `suppliers[]`, `slaDays`, `docs[]`, `refundPolicy`, codes pays canoniques `UAE`/`KSA`/`EGY`/`BAH`/`QAT`/`IDN`) gouverne intégralement les données importées depuis `visas_tarifs.xlsx`.
- **30 produits structurés (+2 auto-normalisés au boot = 32)** dans `state.refVisaCatalog` & `state.refVisaTypes` :
  - **Déduplication multi-fournisseurs** : les 35 lignes Excel (28 IDs) sont fusionnées en **1 fiche produit par Visa** avec tableau relationnel `suppliers[]` (5 visas comparant 2 à 3 fournisseurs côte à côte : `UAE-30J-GAR-AD`, `UAE-30J-MULT`, `UAE-60J-NG-F`, `UAE-60J-NG-H`, `QAT-1M-STD`), sélection automatique du meilleur tarif d'achat.
  - **Noms fournisseurs alignés sur `state.agences`** : `YANA TRAVEL` (`#13`), `AL ABTAL VOYAGE` (`#8`), `ALRIKZA TRAVEL` (`#39`) — `badSup: []`.
  - **Corrections tarifaires** : `EGY-KD-CAI` corrigé (`buyPrice` `950 → 350 MAD`, `b2c: 900`, marge `+550 MAD` — zéro marge négative) et mise à jour des tarifs B2C Égypte (`EGY-GRP-MAW`, `EGY-SEUL-MAW`, `EGY-VIP-EXP`).
  - **Consistance nomination auto** : `deleteVisaCatalogItem()` appelle désormais `syncAllVisaAutoNames()` au lieu de réécrire l'ancien format `[DEST] Type`.
  - **Migration automatique** : flag `_driveVisaCatalogV1` ajouté à `CRM_PERSIST_KEYS` + synchronisation directe vers `site.html` (`32` cartes visas avec `autoName`).

### 2026-12-27 — Import des données réelles Google Drive (CNDP-safe)
- **Sources Google Drive analysées (`agence.travelino@gmail.com`)** : `BKP - CRM MASTER` (259 réservations, 935 clients, 84 agences issues de Smart Agency Keys CRM), `SUIVI - PROGRAMMES & DATES ACTIFS`, `PLANNING & TARIFS - ISTANBUL 2027`, `pack voyage novembre/decembre 2026`, `Nord Bus 2026`, `SUIVI - DOSSIERS 2026`, `DOSSIER COMPTABLE - CA S2 2026`, `Partenaires B2B, DMC & Hôtels`.
- **Jeu de données injecté dans `index.html` (`_driveRealDataSeedV3`)** :
  - **21 packages réels** (`15 Production Propre` + `6 Revente / Pack Partenaire`) avec tarifs, dates, capacités (`DISPO_SIEGES`), hôtels (`state.packHotels`), excursions Dubaï/Istanbul/Tunisie/Omra (`state.packExcursions`), et images `assets/site/hero_*.jpg`.
  - **85 réservations réelles** selon la règle métier : **50 cas variés Istanbul** (`RAM`, `Air Arabia 7N/10N`, `À la carte`, `Direct`, `Revendeur`, `Partenaire`, `À zéro`, `Payé`, `Partiel`, `En attente`, `Annulé`, `1–7 pax`, `Extra bed`), **toutes les 12 Dubaï**, **toutes les 6 Tunisie**, **toutes les 4 Omra**, **les 2 Riviera**, **la combinée Omra & Dubaï**, et **10 réservations Nord Bus 2026 (`National`)**.
  - **81 fiches clients + 69 paiements synchronisés** reliés aux caisses/banques compatibles (`CAISSE - AGADIR`, `ATTIJARIWAFA BANK - AT310`, `CIH BANK - RB`).
  - **Classification B2B réelle** (`04_Etat_B2B_Agences_ICE`) appliquée sur `state.agences` : `DAKHLA LUXURY TRAVEL - RABAT` (`#56`) et `GLOBAL JOURNEY SARLAU` (`#49`) en Fournisseur/Partenaire ; `WE TRAVEL SARL` (`#84`), `AL MIARAJ VOYAGE - MEKNÈS` (`#33`), `GOLDEN TRAVEL FÈS` (`#26`), `SOCIETE MAYAR TRAVELS` (`#53`) et `HD TRAVEL MOROCCO` (`#42`) en double rôle Fournisseur + Revendeur (synchronisés dans `SUP-REV-*` et `CMP-SYNC-*`).
- **Protection des données personnelles (dépôt GitHub `PUBLIC` / Loi 09-08 CNDP)** : masquage systématique des noms de clients, numéros de passeport (`PST-****`), CIN (`CIN-****`) et téléphones (`+212 6** ** ** XX`).
- **Migration automatique** : flag `_driveRealDataSeedV3` ajouté à `CRM_PERSIST_KEYS` ; les sessions navigateur existantes passent automatiquement à la base réelle Drive au rechargement + `syncAllReventeToLedgerAndComp()` + `flushCrmStateNow()`.

### 2026-12-27 — Site Web complet (`site.html`), SEO & Contrôle éditorial depuis le CRM
- **8 images éditoriales** dans `assets/site/` (`hero_istanbul.jpg`, `hero_dubai.jpg`, `hero_omra.jpg`, `hero_maroc.jpg`, `hero_tunisie.jpg`, `hero_asie.jpg`, `hero_egypte.jpg`, `hero_merzouga.jpg`) + sélecteur d'image par pack dans `Paramètres → Site Web`.
- **Site web `site.html` enrichi** :
  - Interface complète **trilingue `FR` / `العربية` (RTL) / `EN`**.
  - Contenu dynamique synchronisé depuis le CRM : `heroSlides`, `stats`, `reviews`, `blogPosts`, `packs` (avec `excursionForfaits` et `siteImage`), `visas`, et `tracking` (snapshot CNDP-safe sans passeport ni prix d'achat ni téléphone complet).
  - **Simulateur avancé** : choix du type de chambre (`SINGLE` / `DOUBLE` / `TRIPLE` / `QUAD`), règle stricte **2 bases adultes** en chambre `DOUBLE`, forfaits d'excursions, et **liens directs partageables** (`?pack=<id>`, `?visa=<id>` + bouton *Copier le lien*).
  - **Nouvelles sections** : *Suivi de réservation* (`RES-...` + 4 derniers chiffres tél.), *Devenir partenaire B2B* (nom agence, ICE, ville, collaboration → file leads CRM), *Guides & Stories* avec modale de lecture, et pièce jointe optionnelle (métadonnées) sur la demande de visa.
  - **Webhook externe optionnel** (`state.websiteSync.webhookUrl`) dans `Paramètres → Site Web → Contenu & Webhook` pour recevoir les leads sur un endpoint externe dès que connecté.
- **SEO** : métadonnées Open Graph / Twitter Card dans `site.html`, ajout de `sitemap.xml` et `robots.txt` (autorise `/site.html`, exclut `/index.html`).
- **CRM `Packages`** : ajout du filtre rapide par mode d'exploitation (`Tous modes`, `Production Propre`, `Revente / Partenaire`).

### 2026-12-27 — Gestion complète des 2 modèles d'exploitation des Packages (`Production Propre` vs `Revente / Pack Partenaire`)
- **Modèle de données ajouté sur chaque pack (`state.packs[]`)** via `ensurePackExploitationFields(p)` :
  - `exploitationType` : `'propre'` (défaut pour les packs existants) ou `'revente'` (auto-détecté si `partnerConfig.isExternal === true`).
  - Mode **`propre`** : `openToB2B` (boolean, défaut `true`), `b2bCommMode` (`'fixed'` | `'percent'`), `b2bCommValue` (MAD/pax ou `%`).
  - Mode **`revente`** : `supplierAgencyId` (ID relationnel strict vers `state.agences` filtré `isFournisseur || isPartenaire`), `commRecueMode` (`'fixed'` | `'percent'`), `commRecueValue` (MAD/pax ou `%`).
  - Rétrocompatibilité maintenue avec `p.partnerConfig` et `p.b2b`.
- **Éditeur Packages** : Sélecteur en tête de formulaire (`renderPackExploitationEditorCard`) avec aperçus temps réel (Prix Public, Commission donnée/reçue, Net B2B à encaisser ou Net à reverser au Fournisseur). Validation obligatoire de `supplierAgencyId` en mode `revente`.
- **Tableau & Cartes Packages** : Badges discrets Lucide uniquement (zéro emoji) : `Production Propre` (`building-2`) et `Revente — [Nom Agence Fournisseur]` (`handshake`). Nettoyage des icônes texte DMC.
- **Propagation Réservations** :
  - `editResSetPack` et `editResSetSource` propagent automatiquement `exploitationType`, `supplierAgencyId`, `agence`, `b2bCommMode`/`b2bCommValue` ou `commRecueMode`/`commRecueValue` (avec surcharge manuelle conservée).
  - `recalcDossierTotals` calcule désormais les commissions fixes **et** en pourcentage (`%` du prix public).
  - `openResDetailModal` affiche clairement le mode (`Production Propre · B2B Revendeur` ou `Revente / Pack Partenaire`) avec icônes Lucide.
- **Synchronisation Agences B2B & Compensation (`syncAllReventeToLedgerAndComp`)** :
  - Agrège automatiquement toutes les réservations actives sur des packs `revente` dans `state.supplierLedger` (`SUP-REV-<agencyId>`, Net à reverser, sans doublons).
  - Met à jour automatiquement `state.b2bCompensations` (`CMP-SYNC-<agencyId>`) pour toute agence à la fois Fournisseur (`revente`) et Revendeur B2B (`theyOwe`, `weOwe`, solde net).
- **Comptabilité & TVA sur Marge (CGI Maroc Art. 125 quater)** :
  - Helper `isReventeRes(r)` utilisé dans `computeResRealCost(r, fin)` et `renderPnlDepartTab()`.
  - Mode **`revente`** : Marge retenue pour la rentabilité et la TVA sur Marge (20% en dedans) **strictement égale à la Commission reçue par Travelino** (hors part sous-revendeur éventuelle).
  - Mode **`propre`** : inclut `excursions` (`dc.excursions`) dans les coûts réels de départ et déduit la commission B2B donnée y compris en mode `direct_client`.

### 2026-12-26 — Commit `a217123` (Livraison majeure multi-modules)
- Navigation modale `← Retour` (`window._modalHistory`, `goBackModal()`).
- Création Caisse / Banque / `Banque en ligne` avec type prioritaire, succursale, compatibilité modes et `flushCrmStateNow()`.
- PIN personnel par utilisateur (`u.pin`) dans `Référentiels → Utilisateurs` + PIN Direction `2026`.
- National Maroc : `departureGroups[]` multi-départs, étapes `Passage`/`Nuitée`, filtre `National` dans Réservations, `openNationalBoardingListModal()`, 2 packs et 2 réservations seedés.
- Vérification Contrat DMC par type de chambre (`contractRef`, `contractValidFrom/To`, `contractTolerancePct`, `contractVerified`, `contractRoomCosts`).
- FIT / Réservation à la Carte enrichie en 4 onglets (`travelers`, `services` multi-devises, `visas` auto + checklist, `echeancier` + paiements).
- Comptabilité : `fixedCharges` (4 périodicités), `amortizations` (CAPEX/VNC), `comptaObjectives` (Point Mort & Objectifs).
- Site web public `site.html` + visuels `assets/site/` + synchronisation bidirectionnelle CRM ↔ Site.

### 2026-12-26 — Commits précédents (`b248e14`, `2b14adc`, `54142a0`)
- Matrice `Caisses × Modes de paiement` (caisses en lignes, modes en colonnes), compatibilité stricte par type, compte de dépôt chèques unique (`chequeDepositCaisseId`).
- Abréviations régimes repas (`LS`, `PDJ`, `DP`, `PC`, `AI`) dans les tableaux d'hôtels du Pack Editor.
- Cases de commission compactées dans la grille tarifaire Pack.

---

## 3. Points en cours / TODO prioritaires

- [x] Ajouter un filtre rapide `Production Propre / Revente` dans la barre de filtres du module `Packages`.
- [x] Compléter les liens Google Drive et descriptions des vidéos de l'Académie Travelino (18 vidéos `VID-01` à `VID-17`, dont `VID-14A` / `VID-14B`).
- [ ] Brancher un backend / base cloud réelle (Firebase / Supabase / API Node) pour synchroniser `site.html` et `index.html` entre plusieurs appareils (Agadir & Casablanca + clients web).
- [ ] Permettre la saisie d'une commission B2B par tranche d'âge aussi en mode pourcentage (si besoin métier).
- [ ] Traduction complète du CRM interne (`index.html`) en Arabe / Anglais (le site public `site.html` est déjà en `FR / AR / EN`).

---

## 4. Instructions de vérification effectuées

- **Syntaxe JavaScript** : extraction de tous les blocs `<script>` de `index.html` (2 blocs : `Block 5` 3 470 749 octets, `Block 6` 1 317 802 octets) et contrôle `node --check` (`rc=0` sur tous).
- **Contrôle Zéro Emoji** : scan regex (`[\U0001F300-\U0001FAFF\u2600-\u27BF]`) sur toutes les lignes ajoutées de `git diff -U0 index.html` → **`0` occurrence**.
- **Tests Chrome Headless (CDP — Multi-Module Upgrade V2)** : suite automatisée (`localStorage.clear()` + rechargement) vérifiant boot (`85 clients`, `85 réservations`), coordonnées clients sans `*` + masquage PIN UI, `auditAndRepairCrmRelations(false)` (`totalOrphans=0`), icônes Lucide Base DB + onglet `Ramassages`, verrouillage scroll (`320 -> 320` sur Pack Editor et Res Editor), Packs Nationaux (hôtels 100% marocains, 4 modes transport, `vehicleLines` capacité `51 -> 87`), Billetterie (en-tête inline sans menu `Plus`, idempotence seed `33->33`, SVG compagnie + 3 marques E-Ticket + hub, découpage GDS multi-passagers, synchro Add-on `+1200`, onglet `Stock Billets` colonnes `LOT`/`SOURCE D'ACHAT`/filtres/`Émis` vs `Assignés non émis`), Rooming dual-view + Dossier Banque **6 pages A4 séparées** avec `1 250 USD` personnalisé, Visas **12 colonnes** + politiques de remboursement + billet externe + hub BVS/Visa, Factures bouton Œil unique vers hub 1 page, et Commissions par service/programme (`0 MAD` sous objectif, déblocage + `programmeOverrides` au-dessus) → **`SUMMARY: 24/24 PASS`, `ERRORS 0 []`**.
- **Déploiement** : `git push origin main` et attente de `built <sha>` via GitHub Pages API.
