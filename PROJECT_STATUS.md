# PROJECT_STATUS.md — Travelino CRM (Smart Agency Keys)

> Fichier de suivi partagé du dépôt `agencetravelino/travelino-crm` (hébergé sur GitHub Pages : `https://agencetravelino.github.io/travelino-crm/`).
> **Dernière mise à jour :** 2027-01-01

---

## 0. Handoff Multi-Comptes Antigravity (État en direct)

- **Statut actuel :** Prêt / Stable & synchronisé sur `main` (déployé sur GitHub Pages)
- **Branche active :** `main`
- **Vérification 1-commande :** `node scripts/verify.mjs --diff-emoji` (`15` scripts JS/JSON-LD OK, Zéro-Vert OK, CNDP/Secrets OK, Jekyll MD OK, Zéro-Emoji OK) + CDP smoke Handback v2 `8/8 PASS` (`jsErrors=0 []`)
- **Commandes rapides Darija :**
  - Avant épuisement du solde sur un compte : **`وجد handoff`**
  - À l'ouverture du second compte Antigravity : **`كمّل من handoff`**
- **Règle Auto-Handoff active :** Handoff automatique sur `main` à la fin de CHAQUE tâche + checkpoints incrémentaux automatiques sur `wip/<sujet>` à chaque sous-étape des tâches lourdes (zéro perte en cas d'épuisement soudain du solde IA).
- **Dernier travail effectué :** **HANDBACK GEMINI v2 (8 blocs appliqués directement sur `index.html`, zéro emoji, strict CNDP)** : (1) suppression `#birthdayBanner` + garde optional chaining des 3 écouteurs & `refreshDynamicBirthdaysBanner()`, (2) `formatClientDobParts(dob)`, colonne `DATE DE NAISSANCE` + recherche DOB dans `renderClients()`, sélecteurs/pickers CNDP-safe (`Pass`/`CIN`/`Né(e)` + `data-search` global + `filterPackClientPickerList`, masquage `#rpClient`/`#subNewPax`), et boutons Dashboard `Client` & `Pack` en `btn-primary`, (3) `isPackWithoutFlight(packOrName)` (onglet `2. Billets & ADD-ON` désactivé avec tooltip `Non applicable — Pack National sans vol`, `addonSum` exclu et masqué, villes `passage` `0 nuit` filtrées via `filterResHotelParts()`), (4) catalogue `Frais supplémentaires / Réductions` contextuel (`inferFraisItemScope`, `getResFraisContext`, `getFilteredFraisSuppCatalog`, 4 frais `national_ground` fusionnés dans `localStorage`), (5) colonne `DÉTAIL VOL` compacte & cliquable par PNR distinct (`resolveAddonCityName`, `renderCompactResFlightCell`, `openResFlightOrTicketModal`) et en-tête `DÉPART` sur filtre `NATIONAL` (`pickupPoint` / `Sans transport`), (6) documents `BVG`/`PFM`/`FCT`/`DVS` (`resolveDocHeaderMeta` dédupliqué, `.service-sub`/`.service-sub-red` `7.2pt` majuscules, `buildTravelinoCgvPage2Html` + `#travelino-doc-cgv-page2` auto-inclus dans `printTravelinoDoc`/`buildStandaloneDocHtml` et compteur 2 pages), (7) cachet `TRAVELINO_STAMP_B64` masqué à l'impression papier via `.travelino-stamp-screen-only` + `@media print` sur les 9 balises et feuilles d'impression (`head`, `buildStandaloneDocHtml`, IGOC, `printConvocationAeroport`), (8) `getPrimaryTicketSegment(segs)` (`mainSeg` non-ADD-ON pour code IATA/compagnie dans `detectAirlineFromTicketOrPack`, `renderBilletterie`, `buildBrandedBltSheetHtml`) et compteur PNR unifié dans `getTravelerTicketCountInfo`.
- **Prochaine étape exacte :** `main` est propre, vérifié (`verify.mjs --diff-emoji` + CDP `8/8 PASS`, `jsErrors=0`) et poussé sur GitHub Pages. Attendre la prochaine demande utilisateur.

---

## 1. Architecture actuelle & fichiers principaux

| Fichier | Rôle |
|---|---|
| `index.html` | Application CRM monopage complète (~57 400 lignes, HTML + Tailwind + Lucide Icons + JavaScript vanilla, **19 modules** dont `Site Web & Pixels`). Persistance via `localStorage` (`sak_crm_full_state_v1`) avec flush immédiat sur les écritures critiques (`flushCrmStateNow()`). |
| `site.html` | Accueil du site web public 100 % bleu dégradé (`travelino.site`, zéro vert, `Oswald` + `Roboto` + fallback `Cairo` RTL, FR/AR/EN) : Hero Slider 8 offres, recherche rapide en cascade, grille 8 packs officiels, KPI bleu nuit, vitrine Services/Visas & Stories 9:16, carrousel global Avis 5★. |
| `voyages.html` | Catalogue filtrable en cascade (filtre unique `Omra` regroupant 3 offres) + workspace détail offre (`hotel-tabs` Istanbul, `date-tabs` Dubaï/Tunisie/Asie, `omra-date-tabs` distances Haram, `national-zones` 4 zones Maroc, Reel 9:16 unique affiché en 1er sur mobile, cartes prix non cliquables + bouton `Réserver` pair/impair, moteur rooming famille officiel, comparateur 2 hôtels, liste d'attente, add-ons, upload reçu virement & CMI-ready). |
| `services.html` | Exposition dynamique de tous les services CRM (Billetterie IATA, Hôtels à la carte, Excursions, Transferts VIP, Assurances, Location voiture, Sur-Mesure FIT) + table **Visas B2C** avec libellé `cleanLabel` (sans préfixe pays redondant) + `FAQPage` Schema.org. |
| `stories.html` | Galerie verticale 9:16 des Reels & Stories terrain avec visionneuse plein écran. |
| `blog.html` | Guides & articles synchronisés avec le CRM et lecteur modal. |
| `agences.html` | Pages Agadir (Siège, Cité Salam) & Casablanca (96 Bd Anfa), Google 4.9/5, plans embarqués & WhatsApp. |
| `contact.html` | Formulaire direct CRM (honeypot anti-spam), 5 lignes WhatsApp cliquables, `b2b@travelino.ma`, `contact@travelino.ma`, FAQ Schema.org. |
| `suivi.html` | Portail **Espace Voyageur** sécurisé CNDP (`CLT...`/`RES-...` + 4 derniers chiffres tél./passeport) : jauge règlement, compte à rebours départ et documents imprimables (`BVG`, `PLN`, `VCH`, `BLT`, `FCT`). |
| `b2b.html` | Portail **Espace B2B / Partenaires** connecté à `state.agences` : tarifs `Public / Commission / Net B2B`, allotement sièges, pose d'`Option 24h` sync CRM et export **Fiche Programme SANS LOGO (`NTR`)**. |
| `visas.html`, `sur-mesure.html`, `guides.html` | Pages historiques harmonisées au design system 100 % bleu dégradé (`guides.html` redirige vers `blog.html`). |
| `assets/site/site.css` & `assets/site/site.js` | Design system pur bleu dégradé (zéro vert), animations GPU légères, `TravelinoPixelEngine` (Meta+CAPI `event_id`, TikTok, Snap, GTM, GA4, Ads), `TravelinoCloudAdapter` (local + `BroadcastChannel` + Supabase/Webhook prêts), `computeTravelinoOfficialRooming`, carrousel 5★ global. |
| `assets/site/` (`logo-travelino.webp` + 28 `*.webp`) | 100 % WebP unifié (`28 *.webp` + `logo-travelino.png` conservé en fallback `onerror`, zéro `.jpg` résiduel). |
| `sitemap.xml` & `robots.txt` | Indexation SEO des pages publiques et URLs `?offre=`, exclusion de `/index.html`. |
| `PROJECT_STATUS.md` | Journal partagé d'architecture, fonctionnalités livrées, champs ajoutés au `state`, TODOs et vérifications effectuées. |
| `CRM_GUIDE_GEMINI.md` | Guide complet autonome (19 modules, flux métier, dernières fonctionnalités, tableau des 18 vidéos Academy + écarts & brief de production Darija + FR) pour prise de relais / génération de vidéos via Gemini. |

### Modules principaux dans `index.html`
- **Dashboard & Multi-Succursales** : Agadir / Casablanca, RBAC (`Accès Total (Admin)`, `Supervision & Opérations`, `Finance & Trésorerie`, `Vente & Dossiers`, etc.), PIN Direction par défaut `2026` + PIN personnel par utilisateur (`u.pin`).
- **Packages (`renderPackages`, `renderPackEditorModal`, `saveFullPack`)** : Omra/Hajj, Internationaux, Nationaux (Maroc multi-départs & étapes Passage/Nuitée), vérification contrat DMC par type de chambre, gestion des deux modèles d'exploitation (`Production Propre` / `Revente / Pack Partenaire`). `ensurePackExploitationFields(p)` retourne désormais `p` explicitement (et `{}` si falsy).
- **Réservations (`renderReservations`, `openEditResModal`, `saveEditResDraft`, `recalcDossierTotals`, `computeResFinances`)** : Packs, National (onglet dédié + liste d'embarquement imprimable), À la Carte / FIT (4 onglets), immutabilité des prix historiques (`bookedBasePrice`, `excursionSnapshots`).
- **Agences B2B (`renderAgences`, `renderSupplierLedgerTab`, `renderB2bCompensationTab`)** : Revendeurs B2B, Fournisseurs / Partenaires, Plateformes Online, Comptes Fournisseurs Globaux, Rapprochement & Compensation B2B croisée.
- **Finance & Comptabilité (`renderCaisses`, `renderRapports`, `renderTvaMargeSection`, `renderPnlDepartTab`, `renderChargesRoiTab`, `renderGrandLivreTab`)** : Matrice Caisses × Modes de paiement avec contrôle de compatibilité, compte de dépôt chèques unique, Grand Livre CGNC, TVA sur la Marge (CGI Maroc Art. 125 quater), Charges (Mensuelle/Trimestrielle/Annuelle/Ponctuelle), Immobilisations & Amortissements (CAPEX/VNC), Seuil de rentabilité & Objectifs.
- **Documents & Navigation modale** : `BVG`, `FCT`, `PFM`, `DVS`, `ATT`, `PMT`, `AVO`, `BVS`, `VCH`, `IGOC` + historique de navigation `← Retour` (`window._modalHistory`, `goBackModal()`).
- **Site Web & Pixels (`website` — 19e module)** : `renderWebsiteAdminModule()` / `renderWebsiteAdminBody()` (5 onglets : Catalogue, Contenu/Stories/Blog/Avis 5★, Leads/SLA 15 min/Reçus virement, Pixels/CAPI/Attribution, Cloud/Webhook), `buildPublicSitePayload()`, `syncPublicSiteStorage()`, `BroadcastChannel('travelino_ecosystem_sync')`, `ingestPixelEventsFromStorage()`, `assignWebLeadBranchAndAgent()`, `validateLeadWireReceiptToPayment()`, `ingestPendingSiteLeads()`.

---

## 2. Journal des fonctionnalités implémentées

### 2027-01-01 — Handback Gemini v2 (8 blocs ciblés sur `index.html`, zéro emoji, CNDP strict)
1. **Bandeau Anniversaires supprimé (`#birthdayBanner`)** : retrait du HTML en tête du `<body>`, garde `?.addEventListener(...)` sur `prevBirthdayBtn`/`nextBirthdayBtn`/`closeBirthdayBtn`, et retour anticipé dans `refreshDynamicBirthdaysBanner()`.
2. **Clients (`renderClients`) & sélecteurs CNDP-safe** : ajout de `formatClientDobParts(dob)`, colonne `DATE DE NAISSANCE` (avec âge en `ans`) + recherche DOB et placeholder mis à jour ; helpers `formatClientCompactMeta`, `formatClientOptionText`, `buildClientSafeSearchAttr`, `filterPackClientPickerList` + support `data-search` dans les `<select>` searchables globaux ; masquage CNDP (`Pass`/`CIN`/`Né(e)`) appliqué à `Réservations`, `FIT`, `Visas`, `Nouvelle réservation`, `#rpClient` et `#subNewPax` ; boutons Dashboard `Client` et `Pack` uniformisés en `btn-primary`.
3. **Packs Nationaux terrestres sans vol** : ajout de `isPackWithoutFlight(packOrName)` ; désactivation de l'onglet `2. Billets & ADD-ON` (`disabled`, tooltip `Non applicable — Pack National sans vol`, redirection vers `dossier`, `editResSetTab` bloqué), exclusion de `addonSum` dans `recalcDossierTotals` et masquage de la ligne `ADD-ON Vols domestiques` ; exclusion des villes étapes `passage` (`0 nuit`) via `filterResHotelParts(r)`.
4. **Catalogue Frais Supp / Réductions contextuel** : ajout de `inferFraisItemScope`, `getResFraisContext`, `getFilteredFraisSuppCatalog` (`all`, `flight`, `international`, `national_ground`), 4 frais Nationaux terrestres fusionnés automatiquement dans le catalogue persisté `localStorage`.
5. **Tableau `Réservations` — `DÉTAIL VOL` / `DÉPART` compact & cliquable** : ajout de `resolveAddonCityName`, `renderCompactResFlightCell` (1 ligne cliquable par PNR distinct) et `openResFlightOrTicketModal` ; en-tête renommé en `DÉPART` sur filtre `NATIONAL` (`pickupPoint` ou `Sans transport`).
6. **Documents commerciaux (`BVG` / `PFM` / `FCT` / `DVS`)** : ajout de `resolveDocHeaderMeta(r, resTickets, docAir)` (compagnies dédupliquées sans doublon nom/code IATA, multi-hôtels nettoyés, gestion terrestre), `.service-sub`/`.service-sub-red` affinés à `7.2pt` majuscules, et `buildTravelinoCgvPage2Html` (`#travelino-doc-cgv-page2` auto-inclus dans `printTravelinoDoc`/`buildStandaloneDocHtml` avec aperçu 2 pages).
7. **Cachet Travelino écran uniquement** : classe `.travelino-stamp-screen-only` appliquée aux 9 images `TRAVELINO_STAMP_B64` + règle `@media print` dans `<head>`, `buildStandaloneDocHtml`, `Dossier_Bancaire_IGOC` et `printConvocationAeroport`.
8. **Billetterie & ADD-ON unifié** : ajout de `getPrimaryTicketSegment(segs)` utilisé dans `detectAirlineFromTicketOrPack`, `renderBilletterie` et `buildBrandedBltSheetHtml` (priorité au segment principal non-ADD-ON pour code IATA/compagnie) et compteur PNR unifié dans `getTravelerTicketCountInfo`.

### 2026-12-29 — Gabarit E-Ticket A4 aligné sur la maquette PDF officielle (`BLT_-_BENDEHOU_ILYAS_94UYFG.pdf`)
- **`buildBrandedBltSheetHtml()` (`index.html`)** :
  - En-tête 3 colonnes : logo compagnie DB (**strictement vide si absent**), surtitre `DOCUMENT DE VOYAGE OFFICIEL`, titre `BILLET ÉLECTRONIQUE (E-TICKET)`, sous-titre `Reçu d'itinéraire & confirmation de réservation`, logo Travelino / agence partenaire / neutre à droite.
  - Bandeau marine 3 colonnes : `PASSAGER / PASSENGER` | `N° DE BILLET / E-TICKET` | `RÉFÉRENCE PNR`.
  - Segments vol : dates complètes FR (`DIM. 08 NOVEMBRE 2026`), `DÉPART / ARRIVÉE • DD MMM YYYY`, `DURÉE`, ligne avion pointillée SVG, badge `SANS ESCALE` (sans répétition de bagage), pied de carte (`H.L.E.`, coche SVG `Économique (classe) • Confirmée`, `Bagages` structurés, `APPAREIL • IATA/PNR`).
  - Talon inférieur pointillé : `RÉCAPITULATIF DU BILLET ÉLECTRONIQUE`, `BILLET : ... POUR NOM/PRÉNOM`, mention passeport/H.L.E. et code-barres `#16325C` + référence.
  - Pied marine `AGENCE TRAVELINO` (ou partenaire / neutre) ancré en bas de la feuille A4 (`margin-top: auto`).
- **`buildStandaloneDocHtml()` (`index.html`)** : suppression du `padding` body et règle `.doc-sheet #bltPrintableSheet` (`min-height: 273mm`, sans bordure/ombre) garantissant **1 seule page A4 Portrait** à l'impression PDF.

### 2026-12-29 — Isolation tableau National, Éditeur Intl/Omra épuré, Add-on structuré, Logos Compagnies DB & E-Ticket A4 zéro-répétition
- **Packages (`renderPackages`, `renderPackEditorModal`, `saveFullPack`)** :
  - Séparation de la vue liste en 2 tableaux distincts : **`International & Omra`** (colonnes d'origine strictement inchangées) et **`Packages Nationaux (Maroc) — Section dédiée`** (`TRANSPORT & FLOTTE`, `ÉTAPES (NUITÉES)`, `RAMASSAGES`, `DÉPARTS`, `PRIX DÈS`, `STATUT / SITE`, `ACTIONS`).
  - Bandeau `Contrôle Cohérence Pack` masqué dès que `criticalCount === 0`.
  - Barre hôtel actif dans l'éditeur restaurée sur 1 ligne épurée (`Coût Hôtel` unique, `Deadline`, `City Tax`, `ou sim.`), sans grille 8 cases ni sélecteur d'achat dupliqué.
  - `saveFullPack()` préserve les personnalisations `hotelGrid` existantes sur les packs `Omra`.
- **Billetterie (`renderBilletterie`, `formatTicketItineraryOnly`, `openTicketDetailModal`)** :
  - `CLIENT` : `RES-...` affiché en petit sous le nom client (retiré de `TYPE / PACK`).
  - `DÉTAILS VOL` : Date en gras au-dessus de l'itinéraire sans nom de compagnie (déjà affiché dans `COMPAGNIE`).
  - `FOURNISSEUR` : suffixe `(Direct)` dédupliqué automatiquement.
  - `ADD-ON` : `Vente` en gras + `Achat : ...` et `Bénéf. : ...` en petit dessous.
  - `PRIX / BÉNÉFICE` : badge redondant `Inclus pack` / `FIT` retiré.
- **Add-on structuré & bagages numériques (`getMainTicketAddonDefaults`, `resolveTicketAddonDetails`, `openTicketAddonQuickModal`, `saveTicketAddonQuick`, `openEditTicketModal`, `saveTicketEdit`, `renderTicketSegmentsEditor`)** :
  - Option **`Identique au billet principal (mêmes dates & bagages)`** (`addonSameAsMain`), dates `<input type="date">` (`addonDateAller`, `addonDateRetour`) et bagages numériques calculables (`addonBagCabineKg`, `addonBagSoutePieces`, `addonBagSouteKg` — zéro texte libre) avec `flushCrmStateNow()` et synchronisation réservation + fiche détail + segments GDS (`bagCabineKg`, `bagSoutePieces`, `bagSouteKg`).
- **Logos Compagnies DB & E-Ticket A4 strict unifié (`openReferentialsModal('air')`, `uploadRefAirlineLogo`, `removeRefAirlineLogo`, `findRefAirline`, `renderAirlineLogoBadgeHtml`, `buildBrandedBltSheetHtml`, `buildStandaloneDocHtml`)** :
  - Suppression des 15 SVG factices codés en dur et du fallback `FL COMPAGNIE` : **si aucun logo n'est chargé en DB, l'emplacement reste strictement vide**.
  - Ajout de l'upload/aperçu/suppression PNG/SVG (redimensionnement canvas `260×100` max, SVG `≤ 120 Ko`) dans `Référentiels → Compagnies & Aéroports`, accessible via le raccourci `Logo Compagnie` dans `openTicketDocsHubModal` et `openBrandedBLTPreview`.
  - `@page { size: A4 portrait; margin: 10mm; }` et gabarit A4 unifié `buildBrandedBltSheetHtml()` (`max-width: 740px`, `min-height: 1046px`, `aspect-ratio: 210/297`) sans répétition de `Confirmé`, `SANS ESCALE` ni bagages à l'intérieur d'un même segment.

### 2026-12-29 — QR Google Maps sur Vouchers (VCH), Hôtel Direct / Chambre-Pax DMC, Flotte Nationale (− Guides), Refonte 100 % Maroc & Audit Logique Global des Packs
- **QR Code Google Maps haute lisibilité sur tous les Vouchers (`VCH`)** :
  - `buildQrSvg()` mis à niveau avec zone calme ISO **`quiet = 4`**, `padding: 4px`, contraste `#0F172A` et fallback `margin=10` ; ajout de `resolveVoucherHotelMapsList()` (gestion des combinés multi-hôtels `+` / `/` avec correspondance `state.hotelsCatalog`).
  - `openVchPreviewModal()` : QR **`96×96`** visible en Section 2 dans **tous les modes** (`official`, `partner`, `ntr` avec option `ntrQr`) + carte `GOOGLE MAPS · SCAN DIRECT` en Section 3 (`120×120` hôtel simple / `104×104` côte à côte en combiné).
  - Propagation sur `openFitDocPreview(..., 'VCH')` (`112×112`), `buildOfficeChangesBundleHtml()` Page 3/6 (`104×104`) et portail voyageur `suivi.html` (`120×120` Retina `240×240`, bleu `#132C6E`, `margin=10`, `SCANNER GPS HÔTEL`).
- **DMC vs Hôtel Direct & Tarification Par Chambre / Par Pax par Type de Chambre** :
  - Ajout de `AED` dans `DMC_CURRENCIES`, `quint` & `occ` dans `DMC_ROOM_FIELDS` (`DMC_ROOM_OCC`).
  - Support de `contractChannel: 'dmc' | 'hotel_direct'` (`directHotelId` sans intermédiaire), `pricingMode: 'per_room_by_type'` (Par Chambre `/ occ`) vs `'per_room_type'` (Par Pax) et `durationBasis: 'per_night' | 'per_stay'` dans `computePackDmcSummary()` et l'éditeur DMC.
  - Grille d'achat `roomBuyCosts` par type de chambre sur la barre hôtel actif (`costChannel: 'direct_hotel' | 'via_dmc'`, `costBasis: 'room_night' | 'room_stay' | 'pax_night' | 'pax_stay'`, `recalcPackHotelRoomCosts`, `syncPackHotelBuyCostsFromDmc`) intégrée à `computeResRealCost`.
  - Filtrage strict des fournisseurs DMC Nationaux (`MAROC` + plateformes online uniquement) et nettoyage zéro-emoji des alertes/vérifications DMC.
- **Capacité Nationale Vendable = Véhicules − Guides** :
  - `computeNationalFleetCapacity()`, `syncGroupVehicleLines()` (`guidesCount`, `grossCapacity`, `capacity = grossCapacity - guidesCount`) et `syncNationalDeparturesCapacity()` synchronisés avec les dates de départ.
  - Verrouillage automatique des sièges `#1..#guidesCount` (`Réservé Guide / Staff`) dans le sélecteur de siège Réservation, affichage `places clients (+ X Guides · Véhicule Y pl.)` sur `openNationalBoardingListModal()` et `computePackPublicAvailability()`.
- **Refonte Packs Nationaux 100 % Maroc & Étapes Passage (`0 nuit`)** :
  - Enrichissement de `ensureMoroccoNationalDbSeed()` (villes Maroc étendues, **17 hôtels Maroc** avec `mapsUrl` Google Maps, **9 excursions Maroc**).
  - Protection de `ensurePackDetails(p)` (ne jamais écraser un pack National ni injecter Dubaï/Istanbul/AT910/billet d'avion) et ajout de `sanitizePackByCategory(p)`.
  - Correction critique de `auditAndRepairCrmRelations()` : séparation sur `+` ET `,`, déduction de la ville depuis les enseignes connues avant le nom du pack, et purge automatique des faux combinés étrangers à virgule tagués au Maroc (ex: ex-ID `83` `GRAND ONS HOTEL, GRAND ASIYAN HOTEL`).
  - Respect strict de `Passage = 0 nuit` dans `computeDepartureCityStays()` et `syncDepartureDatesFromStays()` ; liaison hôtels limitée à `getPackOvernightCities(p)` (`multi_step` / `single_base`, badge `Total nuitées étapes` + `Aligner durée`, suppression du fallback étranger `extraSel`).
  - Unification de `Flotte, Guides & Ramassages` : bascule **`Standard (1 flotte commune)`** liée automatiquement aux dates (avec `Exception flotte / guides` par date) vs **`Multi-Axes simultanés`** (`multiAxisMode`).
- **Audit Expert Global de tous les Packs (`auditPackCoherence`, `auditAllCrmPacks`, `openAllPacksLogicAuditModal`)** :
  - Respect strict de `pricingMode` (`Sans vol` masque le bloc vol ; `Sans hôtel` masque la liaison hôtels et adapte le libellé tarifaire).
  - Restriction des vols domestiques Nationaux aux seuls aéroports et compagnies du Maroc (`AT`/`3O`).
  - Synchronisation `omraDepartures` → `departures` / `hotelGrid` / `dateCellPrices` dans `saveFullPack()`.
  - Bannière live de cohérence dans l'éditeur de pack et bouton `Audit Logique Packs` dans la barre d'outils `Packages`.

### 2026-12-29 — Kit Continuité Multi-Comptes Antigravity & Économie de Solde
- **`GEMINI.md`** : guide auto-chargé par Antigravity à chaque session (tous comptes) avec la carte rapide de `index.html`, la règle de lecture ciblée (`rg -n` + tranches `80–150` lignes), les invariants design/CNDP/Zéro-Vert/Zéro-Emoji et le rappel `modern-web-guidance`.
- **`.agents/environment.json`** : préchauffe `modern-web-guidance` et exécute `node scripts/verify.mjs` automatiquement au démarrage de la VM.
- **`.agents/skills/travelino-handoff/SKILL.md`** : workflow dédié **`وجد handoff`** (vérification + branche `wip/*` si en cours ou `main` si terminé + push) et **`كمّل من handoff`** (fetch + checkout de la branche la plus récente + reprise directe depuis `PROJECT_STATUS.md` Section `0`).
- **`scripts/verify.mjs`** : contrôle `< 1s` sans dépendances (syntaxe JS/JSON-LD, Zéro-Vert public, garde secrets/tokens, garde syntaxe Liquid Jekyll sur `*.md`, et drapeau optionnel `--diff-emoji` pour `index.html`). Audit `modern-web-guidance legacy-scan` vérifié (`0` pattern obsolète sur 14 fichiers).

### 2026-12-29 — Écosystème Complet Site Web Public 100 % Bleu + CRM Unifié + Portails Voyageur/B2B + Multi-Pixels
- **Identité visuelle & typographie** : refonte complète de `assets/site/site.css` (palette 100 % bleu dégradé `#09163B` → `#1CACE0`, fond `#F5FAFF` → `#ECF6FE`, **zéro vert**), typographie Google Fonts `Oswald` (titres & tous les prix en capitales sur 1 ligne, `tabular-nums`) + `Roboto` (corps/CTAs, fallback `Cairo` en RTL), animations GPU légères (`prefers-reduced-motion`), barre utilitaire desktop sur 1 ligne avec les **5 WhatsApp**, fixe Agadir `0528 22 53 98`, `b2b@travelino.ma`, `Suivi dossier`, `Espace B2B`, `Reel : Activé/Masqué` et `FR/AR/EN`.
- **Assets WebP & logo officiel** : extraction `assets/site/logo-travelino.{png,webp}` et conversion de **28 images** en `.webp` (`quality=82`) avec lazy-loading tout en conservant les `.jpg` d'origine pour `index.html`.
- **9 pages dédiées + 3 historiques harmonisées** (`site.html`, `voyages.html`, `services.html`, `stories.html`, `blog.html`, `agences.html`, `contact.html`, `suivi.html`, `b2b.html` + `visas.html`, `sur-mesure.html`, `guides.html`), toutes munies du **carrousel global Avis 5★** (`rating === 5` strict) avant le Footer, honeypot anti-spam (`website_url_hp`), Schema.org (`TravelAgency`, `Product`/`Offer`, `FAQPage`), `sitemap.xml` et `robots.txt`.
- **Règles offres & mobile (`voyages.html` & `assets/site/site.js`)** : filtre unique `Omra` regroupant `Omra 1448H`, `Omra + Dubaï` et `Omra + Istanbul` + filtre compagnie/saison + **1 hôtel par ligne avec distance en mètres & minutes à pied** ; `Istanbul` (`hotel-tabs`), `Dubaï`/`Tunisie`/`Asie` (`date-tabs`), `National Maroc` (4 zones de départ) ; **Reel 9:16 unique affiché en 1er en haut sur mobile `< 1024px`** (`grid-template-areas: "reel" "main" "sticky"`) ; **cartes prix non cliquables** + bouton `Réserver` pair/impair (`odd` à côté du dernier prix, `even` centré en dessous) ; moteur **`computeTravelinoOfficialRooming`** (règle famille exacte `2A + 1E(5–11) + 1E(2–4)` → `1 Chambre Double + Lit Supplémentaire + Lit Bébé`, min. 2 tarifs Adulte, optimiseur Omra `Quintuple → Quadruple → Triple → Double → Single`) ; comparateur 2 hôtels, partage WhatsApp, liste d'attente `Complet`, add-ons dynamiques, upload reçu virement (`En attente de validation comptable`) et option acompte CMI-ready.
- **CRM Unifié (19e module `website` + `CRM_PERSIST_KEYS: 'marketingPixels'`)** : 5 onglets (`catalog`, `content`, `leads`, `pixels`, `cloud`), `BroadcastChannel('travelino_ecosystem_sync')`, attribution UTM/`fbclid`/`gclid`/`ttclid`, routage auto Agadir/Casablanca + alerte SLA 15 min, validation comptable des reçus de virement, `TravelinoPixelEngine` (dedup `event_id`, `MAD`, aucun token CAPI secret exposé), `tracking[]` et `b2bPartners[]` strictement CNDP-safe (**0** passeport complet, **0** téléphone complet, **0** `buyPrice`).
- **Correction `index.html`** : `ensurePackExploitationFields(p)` retourne désormais explicitement `p` (ou `{}` si falsy) afin d'éviter `TypeError: Cannot read properties of undefined (reading 'openToB2B')` dans `buildPublicSitePayload()`.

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

- **الجولة 2 — Nettoyage Profond `-10.2 MB` & `-932` lignes (2027-01-01)** :
  - **Vérificateur unifié** : `node scripts/verify.mjs --diff-emoji` → **`[OK] Travelino verify passed in 223ms (scripts=15, zero-vert=OK, secrets=OK, jekyll-md=OK, diff-emoji=OK)`**.
  - **Test Chrome Headless CDP (interception `Fetch.enable` des CDN externes, `localStorage` testé avec snapshot legacy `.jpg`)** : migration idempotente `.jpg -> .webp` sur `state.packs` + `state.websiteSync` (`publishedPacks`, `heroSlides`, `stories`, `blogPosts`) + `coloadingPax=[]`, `Rapports` (`synthese` = `1` table + `2` cartes-raccourcis, `pnl_depart` = `57` lignes + `role="region"`, `commissions` enrichi + `role="region"`, `grand_livre` = `6` onglets unifiés), `Co-loading` (`53` départs, colonnes dynamiques par pack/destination, toggle `NON -> OUI`, `95` agences & `4` hôtels DB dans la modale), `site.html` (`12/12` images OK), `voyages.html` (`16/16` images OK) → **`SUMMARY: 6/6 PASS | jsErrors=0 [] | 404=[] | net=[]`**.

- **Audit & Nettoyage Sûr `-2.3 MB` (2026-12-30)** :
  - **Vérificateur unifié** : `node scripts/verify.mjs --diff-emoji` → **`[OK] Travelino verify passed in 310ms (scripts=15, zero-vert=OK, secrets=OK, jekyll-md=OK, diff-emoji=OK)`**.
  - **Test Chrome Headless CDP (port `9239`, cache désactivé, `localStorage` vierge)** : `liveTour` supprimé & `CRM_CONTEXTUAL_GUIDES` intact, `Leads` catalogue unifié sur `publishedOnSite` / `Site Web & Pixels`, `Encaissements` sans tableau Chèques dupliqué (`1` table dans chaque onglet), `Academy V3` (`19` vidéos, `VID-18` protégée contre la suppression), `openBrandedBLTPreview` A4 OK → **`SUMMARY: 5/5 PASS | ERRORS 0 []`**.

- **E-Ticket A4 aligné sur `BLT_-_BENDEHOU_ILYAS_94UYFG.pdf` (2026-12-29)** :
  - **Vérificateur unifié** : `node scripts/verify.mjs --diff-emoji` → **`[OK] Travelino verify passed in 815ms (scripts=15, zero-vert=OK, secrets=OK, jekyll-md=OK, diff-emoji=OK)`**.
  - **Test Chrome Headless CDP (`Page.printToPDF`, port `9237`)** : header 3 col., bandeau marine 3 col. (`PASSAGER / PASSENGER`, `N° DE BILLET / E-TICKET`, `RÉFÉRENCE PNR`), dates FR complètes + courtes, pied de carte (`Économique (G) • Confirmée`, `BOEING 787-8 • AT/94UYFG`, `2 × 23 kg soute + 10 kg cabine`), talon récapitulatif + code-barres, logo compagnie vide si non uploadé, modes `neutral` (`neutralHasTravelino=false`) & `agency` (`agencyHasName=true`, `ALFAROUK TRAVELS`), PDF exporté **strictement 1 page A4 Portrait (`pages=1, bytes=90123`, `ERRORS 0 []`)**.
  - **Inspection visuelle** : `blt_match_a4_preview.png` et `blt_match_a4.pdf` comparés côte à côte avec le PDF de référence.

- **Packages split (National dédié / Intl-Omra inchangé), Add-on structuré, Logos Compagnies DB & E-Ticket A4 zéro-répétition (2026-12-29)** :
  - **Vérificateur unifié** : `node scripts/verify.mjs --diff-emoji` → **`[OK] Travelino verify passed in 275ms (scripts=15, zero-vert=OK, secrets=OK, jekyll-md=OK, diff-emoji=OK)`**.
  - **Tests Chrome Headless (CDP port `9236`, cache HTTP désactivé, `localStorage` vierge, PIN `2026` validé)** : séparation en 2 tableaux (`7` Intl/Omra + `1` National dédié), éditeur Intl sans bandeau critique quand `critical=0` & barre hôtel actif 1 ligne (`single=true`, `dupSel=false`, `grid=false`), tableau Billetterie (`RES-002` sous `CLIENT` uniquement, `DÉTAILS VOL` date d'abord sans nom de compagnie, `(Direct)` dédupliqué, `ADD-ON` `Vente` / `Achat` / `Bénéf.`, `PRIX` sans `Inclus pack` redondant), Add-on structuré (`Identique au billet principal` décoché → `date` + bagages numériques `7 kg / 2 × 23 kg`, sync fiche détail), édition billet émis (`emittedHasGds=true`, `segBagInputs=6` champs numériques sur 2 segments), logo compagnie DB (vide si absent, `<img>` si uploadé, input `uploadRefAirlineLogo` + raccourci `Logo Compagnie`), E-Ticket A4 strict unifié (`@page size: A4 portrait; margin: 10mm;`, Docs Hub & Aperçu `210/297`, `Confirmé`/`SANS ESCALE` exactement 1× par segment) → **`SUMMARY: 16/16 PASS | ERRORS 0 []`**.
  - **Inspection visuelle** : captures confirmées (`packages_split.png`, `pack_editor_intl.png`, `billetterie_table.png`, `addon_modal.png`, `edit_ticket_modal.png`, `blt_a4_preview.png`).

- **QR VCH Maps, DMC Hôtel Direct/Chambre-Pax, Flotte Nationale − Guides, Maroc 100 % & Audit Logique Global (2026-12-29)** :
  - **Syntaxe** : `index.html` (`Block 5: rc=0`, `3 601 198 octets` ; `Block 6: rc=0`, `1 317 802 octets`), `suivi.html` (script inline `rc=0`).
  - **Qualité** : Audit **Zéro-Emoji** sur `git diff -U0 index.html` (`0` emoji) ; Audit **Zéro-Vert** sur `suivi.html` (`0` hit).
  - **Tests Chrome Headless (CDP port `9235`, cache HTTP désactivé, `localStorage` vierge)** : `VCH` QR Maps (`official`/`partner`/`ntr` : `qrCount=2`, `maxQrPx=120`, `google.com/maps`, `FIT` OK, `Bank Bundle` P3/6 `len=202 763` OK, `suivi.html` Retina `240×240`→`120×120` `#132C6E` OK), `DMC` (`AED`, `quint occ=5`, `hotel_direct` `per_room_by_type` `1200×4/2 = 2400 MAD/pax` / `4800 MAD/chambre`, `per_room_type` `4800 MAD/pax`, `roomBuyCosts` `dbl=2400 / sgl=4000`, `27` fournisseurs Nationaux `0` étranger), `National` (`901` & `902` 100 % Maroc sans hôtel/vol/excursion étranger, `NRD` 2 villes nuitées / 2 passages `0 N`, zéro `GRAND ONS` / `Sapanca` après correction de `auditAndRepairCrmRelations()`, flotte `51 − 2 = 49` vendables, exception date `#0` `35 − 1 = 34`, sièges `#1/#2` bloqués `Réservé Guide / Staff`, Boarding List `49 places clients + 2 Guides`), `pricingMode` (`Sans hôtel` & `Sans vol`), synchro `Omra` (`saveFullPack`), **`auditAllCrmPacks()` (`21` packs, `0` erreur critique, `12` alertes info)** → **`SUMMARY: 23/23 PASS`, `ERRORS 0 []`**.
  - **Inspection visuelle** : captures confirmées (`vch_qr_preview.png`, `national_pack_editor.png`, `all_packs_audit_modal.png`).
- **Écosystème Site Web + CRM + Portails + Pixels (2026-12-29)** :
  - **Syntaxe** : `index.html` (`Block 5: rc=0`, `3 526 824 octets` ; `Block 6: rc=0`, `1 317 802 octets`), `assets/site/site.js` (`node --check`, `rc=0`), **12 pages HTML publiques** (scripts inline `0` erreur).
  - **Qualité** : Audit statique **Zéro-Vert** sur `site.css`, `site.js` et 12 HTML publics (`0` occurrence) ; Audit **Zéro-Emoji** sur `git diff -U0 index.html` (`0` emoji, uniquement `★` U+2605 pour les avis 5★).
  - **Tests Chrome Headless (CDP port `9234`, cache HTTP désactivé)** : module `website` CRM (`11` packs, `32` visas, `85` suivis CNDP, `71` partenaires B2B, `syncLen=131 400`, `leaks=[]`, avis strictement 5★), 11 pages publiques (`revBeforeFoot=true`, 5 WhatsApp, `b2b@travelino.ma`, `broken=[]` après scroll lazy-load, `green=0`), typographie `Oswald`/`Roboto` + 8 cartes phares, `Services` (8 services CRM + 32 visas `badPrefix=[]`), filtre unique `Omra` (3 offres), `Istanbul` (`hotel-tabs`, 35 cartes prix non cliquables), calculs rooming (`2A+1E511+1E24 = 28 740 DH`, `min_2_adults = 16 100 DH`, optimiseur Omra `1× Quadruple = 63 600 DH`), funnel Multi-Pixels (`PageView`/`ViewContent`/`InitiateCheckout`/`Purchase`, `MAD`, `eventId`, `fbclid=fb_test_99`) + reçu virement (`En attente de validation comptable`), distances Omra (`m` / `min à pied`), 4 zones Maroc National, **mobile `390×844`** (Reel unique en 1er, `odd` `Réserver` à côté du 5e prix `sameRowDiffTop=0`, `heightDiff=0`, `even` centré en dessous `centerDiff=0`), aller-retour CRM lead → `Casablanca` → conversion réservation (`TEST CLIENT E2E`), portail `suivi.html` (`CLT - DXB261227AT02`), portail `b2b.html` (`14` offres, export `NTR` sans logo `hasBrandLeak=false`) → **`SUMMARY: 28/28 PASS`, `ERRORS 0 []`**.
- **Syntaxe JavaScript (V2 2026-12-28)** : extraction de tous les blocs `<script>` de `index.html` (2 blocs : `Block 5` 3 470 749 octets, `Block 6` 1 317 802 octets) et contrôle `node --check` (`rc=0` sur tous).
- **Tests Chrome Headless (CDP — Multi-Module Upgrade V2)** : `SUMMARY: 24/24 PASS`, `ERRORS 0 []`.
- **Déploiement** : `git push origin main` et attente de `built <sha>` via GitHub Pages API.
