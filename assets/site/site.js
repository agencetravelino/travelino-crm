/* ==========================================================================
   AGENCE TRAVELINO — UNIFIED PUBLIC ENGINE (travelino.site)
   - Zero Green · 100% Blue Gradient · Oswald + Roboto · WebP Lazy-Loading
   - Live CRM Sync (localStorage + BroadcastChannel + Supabase/Webhook ready)
   - Multi-Pixel & CAPI Attribution Engine (event_id deduplication)
   - Official Travelino Family Rooming & Omra Optimizer
   - Anti-Spam Honeypot + Rate Limiting + CNDP-safe Traveler & B2B Portals
   ========================================================================== */

const PUBLIC_SITE_SYNC_KEY = 'travelino_public_site_sync_v1';
const PUBLIC_SITE_LEADS_KEY = 'travelino_site_leads_queue_v1';
const PUBLIC_SITE_PIXEL_LOG_KEY = 'travelino_site_pixel_events_v1';
const SITE_LANG_KEY = 'travelino_site_lang_v1';
const SITE_REEL_PREF_KEY = 'travelino_site_reels_enabled_v1';
const SITE_ATTR_KEY = 'travelino_site_attribution_v1';
const SITE_RATE_KEY = 'travelino_site_submit_times_v1';
const TRAVELINO_BC_NAME = 'travelino_ecosystem_sync';

const TRAVELINO_PHONES = [
  { raw: '212661905496', label: '0661 90 54 96', branch: 'Agadir' },
  { raw: '212661537678', label: '0661 53 76 78', branch: 'Agadir' },
  { raw: '212661433585', label: '0661 43 35 85', branch: 'Casablanca' },
  { raw: '212661438798', label: '0661 43 87 98', branch: 'Casablanca' },
  { raw: '212600900101', label: '0600 90 01 01', branch: 'Direction' }
];
const TRAVELINO_FIXE_AGADIR = '0528 22 53 98';
const TRAVELINO_EMAIL_B2B = 'b2b@travelino.ma';
const TRAVELINO_EMAIL_CONTACT = 'contact@travelino.ma';

const FALLBACK_REVIEWS_5 = [
  { initials: 'NB', name: 'Nadia Berrada', rating: 5, branch: 'Agence Casablanca', trip: 'Tunisie Sousse · Nouvelair', date: 'Il y a 1 mois', text: 'Super vacances en famille à El Ksar Resort Sousse ! Le calcul tarif famille était très clair dès la réservation.' },
  { initials: 'OI', name: 'Omar Idrissi', rating: 5, branch: 'Agence Agadir', trip: 'Omra + Istanbul · Turkish', date: 'Il y a 2 mois', text: 'Deux destinations en un seul voyage sans stress. Équipe professionnelle, honnête et transparente du départ au retour.' },
  { initials: 'FZ', name: 'Fatima Zahra M.', rating: 5, branch: 'Agence Agadir', trip: 'Istanbul · Grand Asiyan 4★', date: 'Il y a 2 mois', text: 'Troisième voyage avec Travelino et toujours la même qualité de service, de ponctualité et de suivi WhatsApp.' },
  { initials: 'HA', name: 'Hicham Alaoui', rating: 5, branch: 'Agence Casablanca', trip: 'Désert Merzouga · Week-end', date: 'Il y a 3 mois', text: 'Organisation impeccable depuis Casa Voyageurs, autocar climatisé, hôtel 4★ propre et très bonne ambiance.' },
  { initials: 'AC', name: 'Amine Chraibi', rating: 5, branch: 'Agence Agadir', trip: 'Omra + Dubaï · Emirates', date: 'Il y a 1 mois', text: 'Le combiné Omra + Dubaï avec Emirates était tout simplement parfait. Transferts ponctuels et accompagnement chaleureux.' },
  { initials: 'SB', name: 'Salma Bennani', rating: 5, branch: 'Agence Casablanca', trip: 'Dubaï RAM · Safari BBQ', date: 'Il y a 3 semaines', text: 'Visa Émirats reçu en 48h, hôtel idéalement situé et safari désert inoubliable. Je recommande vivement Travelino.' },
  { initials: 'YT', name: 'Youssef Tazi', rating: 5, branch: 'Agence Agadir', trip: 'Malaisie & Bali 15J', date: 'Il y a 2 mois', text: 'Itinéraire Kuala Lumpur et Bali millimétré, hôtels 4★ et 5★ splendides et assistance réactive à chaque escale.' },
  { initials: 'KE', name: 'Khadija El Fassi', rating: 5, branch: 'Agence Casablanca', trip: 'Omra 1448H · Saudia', date: 'Il y a 1 mois', text: 'Distance exacte du Haram respectée, encadrement rassurant et transparence totale sur tous les documents.' }
];

const FALLBACK_STORIES = [
  { id: 'STR-01', title: 'Istanbul 8J/7N — Bosphore & Balat', dest: 'IST', packSlug: 'istanbul-ram', posterWebp: './assets/site/places/istanbul2.webp', durationSec: 28, active: true, highlights: 'Vol direct RAM · 56 kg bagages · 3 jours visites' },
  { id: 'STR-02', title: 'Dubaï Marina & Safari Désert BBQ', dest: 'DXB', packSlug: 'dubai-ram', posterWebp: './assets/site/places/dubai.webp', durationSec: 24, active: true, highlights: 'Vol AT246 · Visa inclus · Hôtels 3★ à 5★' },
  { id: 'STR-03', title: 'Omra 1448H — Médine & Makkah', dest: 'OMR', packSlug: 'omra-1448h', posterWebp: './assets/site/hero_omra.webp', durationSec: 32, active: true, highlights: 'Distances réelles du Haram · Accompagnement Travelino' },
  { id: 'STR-04', title: 'Combiné Omra + Istanbul Turkish', dest: 'OMR', packSlug: 'omra-istanbul', posterWebp: './assets/site/places/istanbul.webp', durationSec: 26, active: true, highlights: '4N Istanbul + 6N Makkah + 4N Médine' },
  { id: 'STR-05', title: 'Tunisie Sousse — Bord de mer DP', dest: 'TUN', packSlug: 'tunisie-sousse', posterWebp: './assets/site/hero_tunisie.webp', durationSec: 20, active: true, highlights: 'Vol direct Rabat · Demi-pension incluse' },
  { id: 'STR-06', title: 'Week-end Merzouga — Dunes & Bivouac', dest: 'NRD', packSlug: 'national-maroc', posterWebp: './assets/site/places/merzouga.webp', durationSec: 22, active: true, highlights: 'Multi-départs Maroc · CIN uniquement' }
];

const FALLBACK_BLOG = [
  { id: 'BLG-1', tag: 'Guide Turquie', readMin: 5, img: './assets/site/places/istanbul2.webp', relatedSlug: 'istanbul-ram', title: 'Première fois à Istanbul : 5 quartiers incontournables & budget 2027', summary: 'Sultanahmet, Balat, Taksim, Ortaköy et Kadıköy — optimiser vos 7 nuits et vos excursions incluses.', content: 'Istanbul se découvre idéalement entre la rive historique (Sultanahmet, Sainte-Sophie, Grand Bazar) et les quartiers animés (Balat, Taksim, Ortaköy). Prévoyez votre carte Istanbulkart pour le tramway T1 et profitez de la croisière sur le Bosphore en fin de journée. Nos départs Royal Air Maroc incluent 56 kg de bagages, hôtels 3★ ou 4★ et 3 jours de visites accompagnées.' },
  { id: 'BLG-2', tag: 'Omra 1448H', readMin: 6, img: './assets/site/hero_omra.webp', relatedSlug: 'omra-1448h', title: 'Préparer sa Omra sereinement : visa Nusuk, bagages & distance du Haram', summary: 'Toutes les étapes clés avant le départ depuis Casablanca : documents, distance réelle et conseils pratiques.', content: 'Avant de réserver votre Omra 1448H, comparez toujours la distance réelle de chaque hôtel par rapport au Masjid Al-Haram et au Masjid An-Nabawi en mètres et en minutes à pied. Vérifiez la validité du passeport (≥ 6 mois), la compagnie aérienne (Saudia, Flynas, Royal Air Maroc) et la formule repas adaptée (LS ou PDJ).' },
  { id: 'BLG-3', tag: 'Dubaï Express', readMin: 4, img: './assets/site/places/dubai.webp', relatedSlug: 'dubai-ram', title: 'Visa Émirats & Safari Désert : le guide pratique 2027 pour familles', summary: 'Documents requis, délais d’obtention 24-48h et activités idéales pour parents et enfants.', content: 'Le visa touristique Émirats s’obtient rapidement sur simple scan de passeport et photo fond blanc. Côté hébergement, privilégiez Barsha Heights / Tecom ou Business Bay pour rester proche du métro et des grandes attractions (Burj Khalifa, Dubai Mall, Miracle Garden, Global Village).' },
  { id: 'BLG-4', tag: 'Maroc National', readMin: 4, img: './assets/site/places/merzouga.webp', relatedSlug: 'national-maroc', title: 'Merzouga & Nord Maroc : choisir son groupe de départ multi-villes', summary: 'Ramassage Casa & Rabat, Agadir & Marrakech, Tanger & Tétouan, Fès & Meknès avec CIN uniquement.', content: 'Nos circuits nationaux réunissent plusieurs zones de ramassage vers la même destination avec des autocars Grand Tourisme climatisés. Sélectionnez simplement votre région de départ pour consulter vos points de rendez-vous exacts, horaires et tarifs actualisés.' },
  { id: 'BLG-5', tag: 'Combiné Omra', readMin: 5, img: './assets/site/places/istanbul.webp', relatedSlug: 'omra-istanbul', title: 'Omra + Istanbul ou Omra + Dubaï : quel combiné choisir ?', summary: 'Comparatif complet Turkish Airlines vs Emirates, durée des escales et budget par chambre.', content: 'Le combiné Omra + Istanbul avec Turkish Airlines offre un excellent équilibre budget/confort (14 nuits, Sorriso ou Ramada Sultanahmet). Le combiné Omra + Dubaï avec Emirates mise sur le confort premium avec 4 nuits Dubaï, 4 nuits Médine, 5 nuits Makkah et 1 nuit offerte à Dubaï.' },
  { id: 'BLG-6', tag: 'Conseils Visa', readMin: 3, img: './assets/site/places/egypt.webp', relatedSlug: 'services', title: 'Passeport ≥ 6 mois & dossier bancaire IGOC : checklist avant départ', summary: 'Évitez les refus de visa et préparez vos justificatifs de voyage en toute conformité.', content: 'La plupart des destinations internationales exigent un passeport valide au moins 6 mois après la date de retour. Vérifiez l’orthographe exacte du nom sur vos billets et conservez vos reçus officiels Travelino (BVG, FCT, VCH, BLT) accessibles dans votre Espace Voyageur.' }
];

const FLAGSHIP_OFFERS = [
  {
    slug: 'istanbul-ram',
    name: 'ISTANBUL — ROYAL AIR MAROC',
    cat: 'Turquie',
    filterGroup: 'Turquie',
    dest: 'IST',
    displayMode: 'hotel-tabs',
    airline: 'Royal Air Maroc',
    departCity: 'Casablanca',
    routeAR: 'CMN - IST - CMN',
    baggage: '56 kg (2×23kg + 10kg cabine)',
    durationLabel: '8 Jours / 7 Nuits',
    badgeTop: 'TURQUIE · BEST-SELLER',
    img: './assets/site/places/istanbul2.webp',
    poster: './assets/site/real/ist_poster.webp',
    priceFrom: 8050,
    oldPrice: 9500,
    summary: '8 Jours / 7 Nuits · Départ Casablanca · 56 kg bagages · 3 jours d’excursions incluses',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Transferts Aéroport / Hôtel / Aéroport',
      'Hébergement 7 nuits avec petit-déjeuner (PDJ)',
      '3 jours de visites & excursions accompagnées'
    ],
    addons: [
      { id: 'ist-ex1', label: 'Excursion Sapanca & Maşukiye (Déjeuner inclus)', price: 350 },
      { id: 'ist-ex2', label: 'Croisière Bosphore & Dîner Spectacle', price: 450 },
      { id: 'ist-ins', label: 'Assurance Voyage Multirisques', price: 180 },
      { id: 'ist-trf', label: 'Transfert Privé Mercedes Vito A/R', price: 650 }
    ],
    b2bComm: 350,
    hotels: [
      {
        id: 'grand-ons', name: 'GRAND ONS HOTEL', cityBadge: 'Istanbul', stars: '3★', meal: 'PDJ',
        distanceMeters: 250, walkMinutes: 3, metroInfo: 'Tramway T1 Aksaray à 250 m (3 min)',
        singleAdd: 1860, tripleDiff: -200, enf511Diff: -1100, enf24: 5690, bebe: 1000
      },
      {
        id: 'grand-asiyan', name: 'GRAND ASIYAN HOTEL', cityBadge: 'Istanbul', stars: '4★', meal: 'PDJ',
        distanceMeters: 300, walkMinutes: 4, metroInfo: 'Métro Yenikapı / Tram T1 à 300 m (4 min)',
        singleAdd: 2000, tripleDiff: -200, enf511Diff: -1240, enf24: 5790, bebe: 1000
      },
      {
        id: 'hamit', name: 'HAMIT HOTEL', cityBadge: 'Istanbul', stars: '3★', meal: 'PDJ',
        distanceMeters: 350, walkMinutes: 5, metroInfo: 'Grand Bazar à 10 min · Tram T1 350 m',
        singleAdd: 1900, tripleDiff: -200, enf511Diff: -1100, enf24: 5590, bebe: 1000
      }
    ],
    dates: [
      { depart: '10/01/2027', retour: '17/01/2027', season: 'Janvier', status: 'Disponible', seatsLeft: 12, prices: { 'grand-ons': 8050, 'grand-asiyan': 8490, hamit: 7990 } },
      { depart: '16/01/2027', retour: '23/01/2027', season: 'Janvier', status: 'Disponible', seatsLeft: 9, prices: { 'grand-ons': 8090, 'grand-asiyan': 8490, hamit: 7990 } },
      { depart: '22/01/2027', retour: '29/01/2027', season: 'Janvier', status: 'Dernières places', seatsLeft: 4, prices: { 'grand-ons': 8590, 'grand-asiyan': 8990, hamit: 8490 } },
      { depart: '30/01/2027', retour: '06/02/2027', season: 'Février', status: 'Complet', seatsLeft: 0, prices: { 'grand-ons': 8390, 'grand-asiyan': 8790, hamit: 8290 } },
      { depart: '14/03/2027', retour: '21/03/2027', season: 'Mars', status: 'Disponible', seatsLeft: 16, prices: { 'grand-ons': 8590, 'grand-asiyan': 8990, hamit: 8490 } },
      { depart: '04/04/2027', retour: '11/04/2027', season: 'Avril', status: 'Disponible', seatsLeft: 18, prices: { 'grand-ons': 8050, 'grand-asiyan': 8490, hamit: 7990 } },
      { depart: '01/05/2027', retour: '08/05/2027', season: 'Mai', status: 'Disponible', seatsLeft: 14, prices: { 'grand-ons': 8590, 'grand-asiyan': 8990, hamit: 8490 } }
    ]
  },
  {
    slug: 'dubai-ram',
    name: 'DUBAÏ — ROYAL AIR MAROC',
    cat: 'Dubaï',
    filterGroup: 'Dubaï',
    dest: 'DXB',
    displayMode: 'date-tabs',
    airline: 'Royal Air Maroc',
    departCity: 'Casablanca',
    routeAR: 'CMN - DXB - CMN',
    baggage: '46 kg + 10 kg cabine',
    durationLabel: '8 Jours / 7 Nuits',
    badgeTop: 'DUBAÏ · VOL DIRECT RAM',
    img: './assets/site/places/dubai.webp',
    poster: './assets/site/real/dxb_poster.webp',
    priceFrom: 10900,
    oldPrice: 0,
    summary: '8 Jours / 7 Nuits · Vol direct AT246/247 · Visa inclus · City Tour & Safari Désert BBQ',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Visa touristique Émirats Arabes Unis inclus',
      'City Tour Dubaï & Safari Désert 4x4 + Dîner BBQ'
    ],
    addons: [
      { id: 'dxb-ex1', label: 'Dîner Croisière Marina (Dhow Cruise)', price: 650 },
      { id: 'dxb-ex2', label: 'Miracle Garden & Global Village', price: 550 },
      { id: 'dxb-ex3', label: 'Burj Khalifa 124e étage (Billet + Transfert)', price: 490 },
      { id: 'dxb-ins', label: 'Assurance Voyage Multirisques', price: 180 }
    ],
    b2bComm: 450,
    dates: [
      { id: 'd1', depart: '10/01/2027', retour: '17/01/2027', label: 'Janvier', season: 'Janvier', status: 'Disponible', seatsLeft: 11, hotels: [
        { name: 'Wescott Hotel', cityBadge: 'Dubaï', stars: '3★', meal: 'PDJ', distanceMeters: 450, walkMinutes: 6, metroInfo: 'Métro Al Ghubaiba à 450 m', single: 13900, double: 10900, triple: 10900, enf511: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', cityBadge: 'Dubaï', stars: '4★', meal: 'PDJ', distanceMeters: 300, walkMinutes: 4, metroInfo: 'Métro Internet City à 300 m', single: 15900, double: 12500, triple: 12500, enf511: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Citymax Business Bay', cityBadge: 'Dubaï', stars: '4★', meal: 'PDJ', distanceMeters: 900, walkMinutes: 11, metroInfo: 'Burj Khalifa / Dubai Mall à 8 min', single: 16500, double: 12800, triple: 12800, enf511: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', cityBadge: 'Dubaï', stars: '5★', meal: 'PDJ', distanceMeters: 500, walkMinutes: 6, metroInfo: 'Mall of the Emirates à 500 m', single: 17900, double: 13500, triple: 13500, enf511: 10900, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', cityBadge: 'Dubaï', stars: '5★', meal: 'PDJ', distanceMeters: 100, walkMinutes: 1, metroInfo: 'Métro Emirates Towers à 100 m', single: 18500, double: 13900, triple: 13900, enf511: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd2', depart: '17/01/2027', retour: '24/01/2027', label: 'AEEDC', season: 'Janvier', status: 'Dernières places', seatsLeft: 3, hotels: [
        { name: 'Wescott Hotel', cityBadge: 'Dubaï', stars: '3★', meal: 'PDJ', distanceMeters: 450, walkMinutes: 6, metroInfo: 'Métro Al Ghubaiba à 450 m', single: 13900, double: 10900, triple: 10900, enf511: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Golden Tulip Media City', cityBadge: 'Dubaï', stars: '4★', meal: 'PDJ', distanceMeters: 350, walkMinutes: 4, metroInfo: 'Métro Internet City à 350 m', single: 15900, double: 12500, triple: 12500, enf511: 10200, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', cityBadge: 'Dubaï', stars: '5★', meal: 'PDJ', distanceMeters: 100, walkMinutes: 1, metroInfo: 'Métro Emirates Towers à 100 m', single: 23400, double: 16300, triple: 15500, enf511: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd3', depart: '24/01/2027', retour: '31/01/2027', label: 'Arab Health', season: 'Janvier', status: 'Disponible', seatsLeft: 8, hotels: [
        { name: 'Wescott Hotel', cityBadge: 'Dubaï', stars: '3★', meal: 'PDJ', distanceMeters: 450, walkMinutes: 6, metroInfo: 'Métro Al Ghubaiba à 450 m', single: 16500, double: 12400, triple: 12400, enf511: 9800, enf24: 6900, bebe: 2700 },
        { name: 'Ramada Barsha Heights', cityBadge: 'Dubaï', stars: '4★', meal: 'PDJ', distanceMeters: 400, walkMinutes: 5, metroInfo: 'Métro Internet City à 400 m', single: 20700, double: 14700, triple: 14500, enf511: 10900, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', cityBadge: 'Dubaï', stars: '5★', meal: 'PDJ', distanceMeters: 500, walkMinutes: 6, metroInfo: 'Mall of the Emirates à 500 m', single: 20500, double: 14900, triple: 14900, enf511: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd4', depart: '31/01/2027', retour: '07/02/2027', label: 'Février', season: 'Février', status: 'Disponible', seatsLeft: 14, hotels: [
        { name: 'Wescott Hotel', cityBadge: 'Dubaï', stars: '3★', meal: 'PDJ', distanceMeters: 450, walkMinutes: 6, metroInfo: 'Métro Al Ghubaiba à 450 m', single: 13900, double: 10900, triple: 10900, enf511: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', cityBadge: 'Dubaï', stars: '4★', meal: 'PDJ', distanceMeters: 300, walkMinutes: 4, metroInfo: 'Métro Internet City à 300 m', single: 15900, double: 12500, triple: 12500, enf511: 10200, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', cityBadge: 'Dubaï', stars: '5★', meal: 'PDJ', distanceMeters: 100, walkMinutes: 1, metroInfo: 'Métro Emirates Towers à 100 m', single: 18500, double: 13900, triple: 13900, enf511: 10900, enf24: 6900, bebe: 2700 }
      ]}
    ]
  },
  {
    slug: 'omra-1448h',
    name: 'OMRA 1448H — CHAÂBANE & RAMADAN',
    cat: 'Omra',
    filterGroup: 'Omra',
    dest: 'OMR',
    displayMode: 'omra-date-tabs',
    airline: 'Saudia · Flynas · Royal Air Maroc',
    departCity: 'Casablanca',
    routeAR: 'CMN - JED/MED - CMN',
    baggage: '46 kg + 5L Zamzam',
    durationLabel: '13 à 40 Jours · Jan–Mar 2027',
    badgeTop: 'OMRA · DIRECT',
    img: './assets/site/hero_omra.webp',
    poster: './assets/site/real/omr_poster.webp',
    priceFrom: 14200,
    oldPrice: 0,
    summary: 'Départs directs Casablanca · Chaâbane & Ramadan 1448H · Filtrage Saudia, Flynas, Royal Air Maroc',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Visa Omra électronique (Nusuk) & Assurance médicale',
      'Transferts en bus climatisés + Mazarates Médine & Makkah'
    ],
    addons: [
      { id: 'omr-ex1', label: 'Excursion Taëf (Journée accompagnée)', price: 350 },
      { id: 'omr-trf', label: 'TGV Haramain Express (Médine ↔ Makkah)', price: 650 }
    ],
    b2bComm: 400,
    dates: [
      { id: 'o1', depart: '04/01/2027', retour: '18/01/2027', season: 'Chaâbane', airline: 'Saudia', status: 'Disponible', seatsLeft: 16, split: '5N Médine · 9N Makkah', packs: [
        { tier: 'Éco', meal: 'LS', quint: 0, quad: 15900, triple: 17000, double: 19000, single: 25900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Taiba', stars: '3★', distanceMeters: 350, walkMinutes: 5 },
            { city: 'Makkah', name: 'Emaar Al Diwan', stars: '3★', distanceMeters: 700, walkMinutes: 9 }
          ]
        },
        { tier: 'Confort', meal: 'PDJ', quint: 0, quad: 17500, triple: 19900, double: 24800, single: 33900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Manar', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Makkah', name: 'Emaar Grand', stars: '4★', distanceMeters: 650, walkMinutes: 8 }
          ]
        },
        { tier: 'Luxe', meal: 'PDJ', quint: 0, quad: 24500, triple: 27800, double: 32000, single: 43500,
          hotelLines: [
            { city: 'Médine', name: 'Worth El Tharawat', stars: '5★', distanceMeters: 150, walkMinutes: 2 },
            { city: 'Makkah', name: 'Shohada / Sheraton', stars: '5★', distanceMeters: 400, walkMinutes: 5 }
          ]
        }
      ]},
      { id: 'o2', depart: '07/01/2027', retour: '21/01/2027', season: 'Chaâbane', airline: 'Flynas', status: 'Disponible', seatsLeft: 10, split: '4N Médine · 9N Makkah', packs: [
        { tier: 'Éco', meal: 'LS', quint: 14200, quad: 14600, triple: 15500, double: 16900, single: 22900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Taiba', stars: '3★', distanceMeters: 350, walkMinutes: 5 },
            { city: 'Makkah', name: 'Abraj Al Kiswa', stars: '3★', distanceMeters: 950, walkMinutes: 12 }
          ]
        },
        { tier: 'Confort', meal: 'PDJ', quint: 0, quad: 16900, triple: 18500, double: 20900, single: 28900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Manar', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Makkah', name: 'Emaar Khalil', stars: '4★', distanceMeters: 500, walkMinutes: 6 }
          ]
        }
      ]},
      { id: 'o3', depart: '08/01/2027', retour: '21/01/2027', season: 'Chaâbane', airline: 'Royal Air Maroc', status: 'Dernières places', seatsLeft: 5, split: '4N Médine · 9N Makkah', packs: [
        { tier: 'Éco', meal: 'LS', quint: 16700, quad: 17300, triple: 18300, double: 20300, single: 27900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Taiba', stars: '3★', distanceMeters: 350, walkMinutes: 5 },
            { city: 'Makkah', name: 'Emaar Al Diwan', stars: '3★', distanceMeters: 700, walkMinutes: 9 }
          ]
        },
        { tier: 'Luxe', meal: 'PDJ', quint: 0, quad: 25600, triple: 28900, double: 32900, single: 44500,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Royal', stars: '5★', distanceMeters: 100, walkMinutes: 1 },
            { city: 'Makkah', name: 'Shohada / Sheraton', stars: '5★', distanceMeters: 400, walkMinutes: 5 }
          ]
        }
      ]},
      { id: 'o4', depart: '18/02/2027', retour: '04/03/2027', season: 'Ramadan', airline: 'Saudia', status: 'Disponible', seatsLeft: 14, split: '4N Médine · 10N Makkah', packs: [
        { tier: 'Confort Ramadan', meal: 'Iftar + Shour', quint: 0, quad: 26900, triple: 29500, double: 34900, single: 47900,
          hotelLines: [
            { city: 'Médine', name: 'Emaar Manar', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Makkah', name: 'Emaar Grand', stars: '4★', distanceMeters: 650, walkMinutes: 8 }
          ]
        }
      ]}
    ]
  },
  {
    slug: 'omra-dubai',
    name: 'OMRA + DUBAÏ — EMIRATES (14 NUITS)',
    cat: 'Omra + Dubaï',
    filterGroup: 'Omra',
    dest: 'OMR',
    displayMode: 'omra-date-tabs',
    airline: 'Emirates',
    departCity: 'Casablanca',
    routeAR: 'CMN - DXB - MED / JED - DXB - CMN',
    baggage: '46 kg + 5L Zamzam',
    durationLabel: '14 Nuits · Jan 2027',
    badgeTop: 'OMRA + DUBAÏ',
    img: './assets/site/places/dubai2.webp',
    poster: './assets/site/real/omr_rmd_poster.webp',
    priceFrom: 24800,
    oldPrice: 0,
    summary: '4N Dubaï + 4N Médine + 5N Makkah + 1N offerte à Dubaï avec repas · Vols Emirates & Safari inclus',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Double Visa inclus : Émirats + Omra Nusuk',
      'City Tour Dubaï + Safari Désert BBQ + Mazarates'
    ],
    addons: [
      { id: 'od-ex1', label: 'Dîner Croisière Marina Dubaï', price: 650 },
      { id: 'od-ins', label: 'Assurance Voyage Multirisques', price: 220 }
    ],
    b2bComm: 600,
    dates: [
      { id: 'od1', depart: '15/01/2027', retour: '29/01/2027', season: 'Chaâbane', airline: 'Emirates', status: 'Disponible', seatsLeft: 9, split: '4N Dubaï · 4N Médine · 5N Makkah · 1N Dubaï', packs: [
        { tier: 'Confort Emirates', meal: 'PDJ + Repas', quint: 0, quad: 24800, triple: 26900, double: 29900, single: 39800,
          hotelLines: [
            { city: 'Dubaï', name: 'Signature 1 Tecom', stars: '4★', distanceMeters: 300, walkMinutes: 4 },
            { city: 'Médine', name: 'Emaar Manar', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Makkah', name: 'Emaar Grand', stars: '4★', distanceMeters: 650, walkMinutes: 8 }
          ]
        }
      ]}
    ]
  },
  {
    slug: 'omra-istanbul',
    name: 'OMRA + ISTANBUL — TURKISH AIRLINES (14 NUITS)',
    cat: 'Omra + Istanbul',
    filterGroup: 'Omra',
    dest: 'OMR',
    displayMode: 'omra-date-tabs',
    airline: 'Turkish Airlines',
    departCity: 'Casablanca',
    routeAR: 'CMN - IST - MED / JED - IST - CMN',
    baggage: '46 kg + 5L Zamzam',
    durationLabel: '14 Nuits · Déc & Juil',
    badgeTop: 'OMRA + ISTANBUL',
    img: './assets/site/places/istanbul.webp',
    poster: './assets/site/real/ist_poster.webp',
    priceFrom: 15900,
    oldPrice: 0,
    summary: '4N Istanbul (Sorriso ou Ramada Sultanahmet avec PDJ) + 6N Makkah + 4N Médine · Vols Turkish',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Visa Omra inclus + City Tour Istanbul Bosphore',
      'Transferts climatisés et accompagnement complet'
    ],
    addons: [
      { id: 'oi-ex1', label: 'Excursion Sapanca & Maşukiye', price: 350 },
      { id: 'oi-ins', label: 'Assurance Voyage Multirisques', price: 220 }
    ],
    b2bComm: 500,
    dates: [
      { id: 'oi1', depart: '20/01/2027', retour: '03/02/2027', season: 'Chaâbane', airline: 'Turkish Airlines', status: 'Disponible', seatsLeft: 13, split: '4N Istanbul · 4N Médine · 6N Makkah', packs: [
        { tier: 'Confort Sorriso', meal: 'PDJ Istanbul / LS Haram', quint: 0, quad: 15900, triple: 17400, double: 19600, single: 26800,
          hotelLines: [
            { city: 'Istanbul', name: 'Hotel Sorriso', stars: '4★', distanceMeters: 250, walkMinutes: 3 },
            { city: 'Médine', name: 'Emaar Taiba', stars: '3★', distanceMeters: 350, walkMinutes: 5 },
            { city: 'Makkah', name: 'Emaar Al Diwan', stars: '3★', distanceMeters: 700, walkMinutes: 9 }
          ]
        },
        { tier: 'Supérieur Ramada', meal: 'PDJ', quint: 0, quad: 18400, triple: 20500, double: 23400, single: 31900,
          hotelLines: [
            { city: 'Istanbul', name: 'Ramada Sultanahmet', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Médine', name: 'Emaar Manar', stars: '4★', distanceMeters: 200, walkMinutes: 3 },
            { city: 'Makkah', name: 'Emaar Grand', stars: '4★', distanceMeters: 650, walkMinutes: 8 }
          ]
        }
      ]}
    ]
  },
  {
    slug: 'tunisie-sousse',
    name: 'TUNISIE SOUSSE — 8 JOURS / 7 NUITS',
    cat: 'Tunisie',
    filterGroup: 'Tunisie',
    dest: 'TUN',
    displayMode: 'date-tabs',
    airline: 'Nouvelair',
    departCity: 'Rabat-Salé',
    routeAR: 'RBA - MIR - RBA',
    baggage: '35 kg (25kg + 10kg cabine)',
    durationLabel: '8 Jours / 7 Nuits',
    badgeTop: 'TUNISIE · DEMI-PENSION',
    img: './assets/site/hero_tunisie.webp',
    poster: './assets/site/real/tun_poster.webp',
    priceFrom: 5900,
    oldPrice: 0,
    summary: 'Départ Rabat-Salé · Vol A/R Nouvelair (35 kg) · Demi-pension · Hôtels 3★, 4★ & 5★',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Hébergement 7 nuits en bord de mer (Demi-pension)',
      'Transferts Aéroport / Hôtel / Aéroport'
    ],
    addons: [
      { id: 'tun-ex1', label: 'Excursion Sidi Bou Saïd & Carthage', price: 320 },
      { id: 'tun-ins', label: 'Assurance Voyage Multirisques', price: 150 }
    ],
    b2bComm: 300,
    dates: [
      { id: 't1', depart: '24/01/2027', retour: '31/01/2027', label: 'Janvier', season: 'Janvier', status: 'Disponible', seatsLeft: 14, hotels: [
        { name: 'Marabout Sousse', cityBadge: 'Sousse', stars: '3★', meal: 'DP', distanceMeters: 50, walkMinutes: 1, metroInfo: 'Bord de mer direct · Centre 10 min', single: 7900, double: 6300, triple: 5900, enf511: 4900, enf24: 3900, bebe: 900 },
        { name: 'El Ksar Resort & Thalasso', cityBadge: 'Sousse', stars: '4★', meal: 'DP', distanceMeters: 80, walkMinutes: 1, metroInfo: 'Plage privée · Port El Kantaoui 8 min', single: 8900, double: 7300, triple: 5900, enf511: 5900, enf24: 3900, bebe: 900 },
        { name: 'Sentido Bellevue Park', cityBadge: 'Sousse', stars: '5★', meal: 'DP', distanceMeters: 60, walkMinutes: 1, metroInfo: 'All-in disponible sur demande', single: 9900, double: 8500, triple: 7900, enf511: 6500, enf24: 4900, bebe: 900 }
      ]}
    ]
  },
  {
    slug: 'national-maroc',
    name: 'WEEK-END MERZOUGA, ERFOUD & RISSANI',
    cat: 'National (Maroc)',
    filterGroup: 'National (Maroc)',
    dest: 'NRD',
    displayMode: 'national-zones',
    airline: 'Autocar Grand Tourisme',
    departCity: 'Multi-villes Maroc',
    routeAR: 'MAROC — A/R CLIMATISÉ',
    baggage: '1 Valise 20 kg + Sac cabine',
    durationLabel: '3 Jours / 1 Nuit',
    badgeTop: 'NATIONAL · MAROC',
    img: './assets/site/places/merzouga.webp',
    poster: './assets/site/real/mrz_poster.webp',
    priceFrom: 749,
    oldPrice: 980,
    summary: 'Multi-départs (Casa & Rabat, Agadir & Marrakech, Tanger & Tétouan, Fès & Meknès) · Hôtel 4★',
    included: [
      'TRANSPORT {{VILLE_DEPART}} — {{COMPAGNIE}}',
      'BAGAGE {{BAGAGES}}',
      'Hébergement Hôtel 4★ / Bivouac dunes en demi-pension',
      'Animation & accompagnement Travelino · CIN uniquement'
    ],
    addons: [
      { id: 'nat-ex1', label: 'Balade 4x4 & Dromadaires Coucher de Soleil', price: 250 },
      { id: 'nat-ex2', label: 'Excursion Quad Dunes de Merzouga', price: 400 }
    ],
    b2bComm: 100,
    zones: [
      { id: 'casa-rabat', label: 'Casa & Rabat', pickups: 'Casablanca Voyageurs · Mohammedia · Rabat Ville', depart: 'Chaque Vendredi (20h30)', vehicle: 'Autocar 51 pl.', seatsLeft: 18, single: 1050, double: 749, triple: 720, enf511: 590, enf24: 390, bebe: 0, program: 'J1: Départ Casa/Mohammedia/Rabat · J2: Vallée du Ziz, Erfoud, Rissani & Dunes Merzouga · J3: Lever du soleil & retour.' },
      { id: 'agadir-marrakech', label: 'Agadir & Marrakech', pickups: 'Agadir (Inzgane / Massira) · Marrakech Gare', depart: 'Chaque Vendredi (19h00)', vehicle: 'Autocar 51 pl.', seatsLeft: 15, single: 1190, double: 890, triple: 850, enf511: 690, enf24: 450, bebe: 0, program: 'J1: Départ Agadir/Marrakech · J2: Ouarzazate, Tinghir, Gorges Todra & Merzouga · J3: Retour par la vallée du Dadès.' },
      { id: 'tanger-tetouan', label: 'Tanger & Tétouan', pickups: 'Tanger Gare · Tétouan Centre · Larache', depart: 'Un vendredi sur deux', vehicle: 'Autocar 51 pl.', seatsLeft: 21, single: 1290, double: 950, triple: 910, enf511: 750, enf24: 490, bebe: 0, program: 'J1: Départ Tanger/Tétouan · J2: Ifrane, Midelt, Ziz & Merzouga · J3: Lever de soleil & retour Nord.' },
      { id: 'fes-meknes', label: 'Fès & Meknès', pickups: 'Meknès Hamria · Fès Gare ONCF · Ifrane', depart: 'Chaque Vendredi (22h00)', vehicle: 'Minibus / Sprinter 18 pl.', seatsLeft: 7, single: 990, double: 749, triple: 710, enf511: 550, enf24: 350, bebe: 0, program: 'J1: Départ Meknès/Fès · J2: Cèdre Gouraud, Midelt, Errachidia & Merzouga · J3: Retour Fès/Meknès.' }
    ]
  },
  {
    slug: 'malaisie-bali',
    name: 'KUALA LUMPUR & BALI — 15 JOURS / 13 NUITS',
    cat: 'Asie',
    filterGroup: 'Asie',
    dest: 'KUL',
    displayMode: 'date-tabs',
    airline: 'Etihad Airways / Batik Air',
    departCity: 'Casablanca',
    routeAR: 'CMN - AUH - KUL - DPS - CMN',
    baggage: '30 kg soute + 7 kg cabine',
    durationLabel: '15 Jours / 13 Nuits',
    badgeTop: 'ASIE · 4★ & 5★',
    img: './assets/site/places/bali.webp',
    poster: './assets/site/real/klb_poster.webp',
    priceFrom: 21300,
    oldPrice: 24500,
    summary: 'Malaisie & Indonésie · Hôtels 4★ & 5★ · Séjour combiné nature, culture & plages',
    included: [
      "BILLET d'avion A/R DÉPART {{VILLE_DEPART}} {{ROUTE_AR}} AVEC {{COMPAGNIE}}",
      'BAGAGE {{BAGAGES}}',
      'Vols internes Kuala Lumpur ↔ Bali inclus (Batik Air)',
      'Hôtels 4★ & 5★ avec petit-déjeuner et transferts'
    ],
    addons: [
      { id: 'klb-ex1', label: 'Excursion Ubud, Rizières & Balançoire Bali', price: 690 },
      { id: 'klb-ex2', label: 'Nusa Penida Journée Complète', price: 890 },
      { id: 'klb-ins', label: 'Assurance Voyage Multirisques', price: 290 }
    ],
    b2bComm: 750,
    dates: [
      { id: 'k1', depart: '12/02/2027', retour: '27/02/2027', label: 'Février', season: 'Février', status: 'Disponible', seatsLeft: 10, hotels: [
        { name: 'IBIS Styles KL + Swiss-Belresort Bali', cityBadge: 'KL + Bali', stars: '4★', meal: 'PDJ', distanceMeters: 400, walkMinutes: 5, metroInfo: 'KLCC 10 min · Plage Seminyak/Kuta', single: 26800, double: 21300, triple: 20800, enf511: 17900, enf24: 13500, bebe: 3500 },
        { name: 'Pullman KLCC + Courtyard Nusa Dua', cityBadge: 'KL + Bali', stars: '5★', meal: 'PDJ', distanceMeters: 250, walkMinutes: 3, metroInfo: 'Tours Petronas 5 min · Nusa Dua 5★', single: 31900, double: 24900, triple: 24100, enf511: 19900, enf24: 14500, bebe: 3500 }
      ]}
    ]
  }
];

const FALLBACK_VISAS = [
  { id: 'UAE-30J-GAR-AD', dest: 'UAE', country: 'Émirats Arabes Unis', cleanLabel: 'Tourisme 30 Jours Adulte (Avec garantie · Simple entrée)', b2c: 1500, delay: '24h - 48h', centre: 'Portail Officiel', docs: ['Passeport (> 6 mois)', 'Photo fond blanc', "Billet d'avion A/R", "Réservation d'hôtel"] },
  { id: 'UAE-30J-MULT', dest: 'UAE', country: 'Émirats Arabes Unis', cleanLabel: 'Tourisme 30 Jours (Multi-entrées)', b2c: 2600, delay: '48h - 72h', centre: 'Portail Officiel', docs: ['Passeport (> 6 mois)', 'Photo fond blanc'] },
  { id: 'KSA-OMR-NUSUK', dest: 'KSA', country: 'Arabie Saoudite', cleanLabel: 'Visa Omra Électronique avec Hôtel Confirmé (Nusuk · 90J)', b2c: 2600, delay: '24h', centre: 'Plateforme Nusuk', docs: ['Copie passeport', 'Billets A/R', 'Réservation hôtel confirmée'] },
  { id: 'EGY-KD-CAI', dest: 'EGY', country: 'Égypte', cleanLabel: 'Khitab Daman (Le Caire · Individuel 30J)', b2c: 900, delay: '24h', centre: 'Ambassade / Consulat', docs: ['Passeport (> 6 mois)', 'Photo fond blanc'] },
  { id: 'QAT-1M-STD', dest: 'QAT', country: 'Qatar', cleanLabel: 'Visa Tourisme 1 Mois (Hayya)', b2c: 1350, delay: '48h - 72h', centre: 'Portail Hayya', docs: ['Passeport (> 6 mois)', 'Réservation hôtel'] },
  { id: 'IDN-VOA-30', dest: 'IDN', country: 'Indonésie', cleanLabel: 'E-VOA Tourisme Bali 30 Jours', b2c: 650, delay: '24h - 48h', centre: 'En ligne', docs: ['Passeport (> 6 mois)', 'Photo fond blanc', 'Billet retour'] }
];

const FALLBACK_SERVICES = {
  config: {
    visas_b2c: { active: true, label: 'Visas Express B2C', fromPrice: 650, summary: 'Émirats, Arabie Saoudite / Omra, Égypte, Qatar, Bahreïn, Indonésie — dossiers vérifiés & suivi.' },
    billetterie_seche: { active: true, label: 'Billetterie Sèche & Vols', fromPrice: 650, summary: 'Émission GDS IATA directe sur RAM, Air Arabia, Saudia, Turkish Airlines, Emirates, Nouvelair.' },
    hotels_carte: { active: true, label: 'Hôtels à la Carte', fromPrice: 550, summary: 'Tarifs contractuels DMC sur Istanbul, Dubaï, Médine, Makkah, Sousse, Marrakech et Dakhla.' },
    excursions_activites: { active: true, label: 'Excursions & Activités', fromPrice: 250, summary: 'Safari Désert BBQ, Croisière Bosphore, Sapanca, Îles des Princes et forfaits multi-jours.' },
    transferts_vip: { active: true, label: 'Transferts Privés & Groupes', fromPrice: 300, summary: 'Mercedes Vito, Sprinter VIP et Autocars Grand Tourisme 51 places (Aéroports & Circuits).' },
    assurances_voyage: { active: true, label: 'Assurance Voyage', fromPrice: 180, summary: 'Assistance médicale, rapatriement et bagages conforme aux exigences consulaires.' },
    location_voiture: { active: true, label: 'Location de Voiture', fromPrice: 290, summary: 'Véhicules économiques, SUV et berlines avec livraison aéroport Agadir, Casablanca & Marrakech.' },
    sur_mesure_fit: { active: true, label: 'Voyages Sur-Mesure (FIT)', fromPrice: 0, summary: 'Lune de miel, famille VIP, séminaires corporate et combinés multi-destinations sur devis 2h.' }
  },
  airlines: [{ code: 'AT', name: 'Royal Air Maroc' }, { code: '3O', name: 'Air Arabia' }, { code: 'SV', name: 'Saudia' }, { code: 'TK', name: 'Turkish Airlines' }, { code: 'EK', name: 'Emirates' }, { code: 'XY', name: 'Flynas' }, { code: 'BJ', name: 'Nouvelair' }],
  hotelsCarte: [
    { name: 'GRAND ASIYAN HOTEL', city: 'Istanbul', country: 'Turquie', stars: '4★', meal: 'PDJ', fromPrice: 780 },
    { name: 'SIGNATURE 1 TECOM', city: 'Dubaï', country: 'Émirats Arabes Unis', stars: '4★', meal: 'PDJ', fromPrice: 920 },
    { name: 'EMAAR MANAR', city: 'Médine', country: 'Arabie Saoudite', stars: '4★', meal: 'PDJ', fromPrice: 1100 },
    { name: 'EL KSAR RESORT', city: 'Sousse', country: 'Tunisie', stars: '4★', meal: 'DP', fromPrice: 690 }
  ],
  excursions: [
    { city: 'Dubaï', duration: 'Demi-journée', name: 'Safari Désert 4x4 & Dîner BBQ', salePrice: 490 },
    { city: 'Istanbul', duration: 'Journée', name: 'Sapanca, Maşukiye & Cascade', salePrice: 350 },
    { city: 'Istanbul', duration: 'Soirée', name: 'Croisière Bosphore Dîner Spectacle', salePrice: 450 },
    { city: 'Merzouga', duration: 'Demi-journée', name: 'Quad & Balade Dromadaire Dunes', salePrice: 400 }
  ]
};

const I18N = {
  fr: {
    nav_home: 'Accueil', nav_voyages: 'Nos Voyages', nav_services: 'Services', nav_stories: 'Nos Stories',
    nav_blog: 'Notre Blog', nav_agences: 'Nos Agences', nav_contact: 'Contactez-nous',
    cta_top: 'Offre Istanbul'
  },
  ar: {
    nav_home: 'الرئيسية', nav_voyages: 'رحلاتنا', nav_services: 'الخدمات', nav_stories: 'ستورياتنا',
    nav_blog: 'المدونة', nav_agences: 'وكالاتنا', nav_contact: 'اتصل بنا',
    cta_top: 'عرض إسطنبول'
  },
  en: {
    nav_home: 'Home', nav_voyages: 'Our Tours', nav_services: 'Services', nav_stories: 'Stories',
    nav_blog: 'Blog', nav_agences: 'Agencies', nav_contact: 'Contact Us',
    cta_top: 'Istanbul Offer'
  }
};

let siteData = {
  syncedLabel: 'Catalogue officiel',
  stats: { travelers: '2 999+', trips: '208+', rating: '4.9 / 5', cities: '2 VILLES', reviewCount: '242' },
  reviews: FALLBACK_REVIEWS_5,
  stories: FALLBACK_STORIES,
  blogPosts: FALLBACK_BLOG,
  packs: [],
  visas: FALLBACK_VISAS,
  servicesCatalog: FALLBACK_SERVICES,
  tracking: [],
  b2bPartners: [],
  siteConfig: { reelsEnabled: true, cmiConfig: { enabled: true, depositPct: 30 } },
  pixels: {}
};

let currentLang = localStorage.getItem(SITE_LANG_KEY) || 'fr';
if (!I18N[currentLang]) currentLang = 'fr';
let _activePage = 'home';
let _reelsEnabled = localStorage.getItem(SITE_REEL_PREF_KEY) !== '0';
let _reviewSlideIdx = 0;
let _reviewTimer = null;
let _reviewPaused = false;
let _bc = null;

try {
  if (typeof BroadcastChannel === 'function') {
    _bc = new BroadcastChannel(TRAVELINO_BC_NAME);
    _bc.onmessage = (ev) => {
      if (ev?.data?.type === 'CATALOG_SYNCED') {
        loadSyncedData();
        if (typeof window._onSiteDataRefresh === 'function') window._onSiteDataRefresh();
      }
    };
  }
} catch (e) {}

function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fmtDH(n) { return (Math.round(Number(n) || 0)).toLocaleString('fr-FR') + ' DH'; }

function showSiteToast(msg) {
  const el = document.getElementById('siteToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._siteToastTimer);
  window._siteToastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}

/* ==========================================================================
   MULTI-PIXEL & ATTRIBUTION ENGINE (Meta + CAPI event_id, TikTok, Snap, GTM/GA4/Ads)
   ========================================================================== */
const TravelinoPixelEngine = {
  captureAttribution() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const prev = JSON.parse(localStorage.getItem(SITE_ATTR_KEY) || '{}') || {};
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid', 'ttclid'];
      let updated = false;
      keys.forEach(k => {
        const v = sp.get(k);
        if (v) { prev[k] = v; updated = true; }
      });
      if (!prev.referrer && document.referrer) { prev.referrer = document.referrer; updated = true; }
      if (!prev.landingPage) { prev.landingPage = window.location.pathname; updated = true; }
      if (updated || !localStorage.getItem(SITE_ATTR_KEY)) localStorage.setItem(SITE_ATTR_KEY, JSON.stringify(prev));
      return prev;
    } catch (e) { return {}; }
  },
  getAttribution() {
    try { return JSON.parse(localStorage.getItem(SITE_ATTR_KEY) || '{}') || {}; } catch (e) { return {}; }
  },
  initPixels() {
    const px = siteData.pixels || {};
    if (window._travelinoPixelsMounted) return;
    window._travelinoPixelsMounted = true;
    try {
      if (px.gtmId) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      }
      if (px.metaPixelId && !window.fbq) {
        window.fbq = function () { window.fbq.q.push(arguments); };
        window.fbq.q = [];
        window.fbq('init', px.metaPixelId);
      }
      if (Array.isArray(px.customScripts)) {
        px.customScripts.forEach(cs => {
          if (!cs || !cs.code || document.getElementById('tv-px-' + cs.id)) return;
          const wrap = document.createElement('div');
          wrap.id = 'tv-px-' + cs.id;
          wrap.style.display = 'none';
          wrap.dataset.placement = cs.placement || 'head';
          (cs.placement === 'head' ? document.head : document.body).appendChild(wrap);
        });
      }
    } catch (e) {}
  },
  track(eventName, params = {}) {
    const eventId = 'evt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const payload = {
      eventId,
      eventName,
      value: Number(params.value) || 0,
      currency: 'MAD',
      content_name: String(params.content_name || document.title || '').slice(0, 120),
      content_category: String(params.content_category || _activePage || 'Site'),
      content_ids: Array.isArray(params.content_ids) ? params.content_ids : (params.content_id ? [String(params.content_id)] : []),
      page: window.location.pathname,
      attribution: this.getAttribution(),
      time: new Date().toLocaleString('fr-FR'),
      ts: Date.now()
    };
    const px = siteData.pixels || {};
    try {
      if (px.metaPixelId && typeof window.fbq === 'function') {
        window.fbq('track', eventName, { value: payload.value, currency: 'MAD', content_name: payload.content_name, content_category: payload.content_category, content_ids: payload.content_ids }, { eventID: eventId });
      }
      if (px.tiktokPixelId && typeof window.ttq?.track === 'function') {
        window.ttq.track(eventName, { value: payload.value, currency: 'MAD', content_name: payload.content_name });
      }
      if (px.snapPixelId && typeof window.snaptr === 'function') {
        window.snaptr('track', eventName, { price: payload.value, currency: 'MAD', item_ids: payload.content_ids });
      }
      if (px.gtmId && Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: eventName, event_id: eventId, value: payload.value, currency: 'MAD', content_name: payload.content_name });
      }
      if (px.ga4Id && typeof window.gtag === 'function') {
        window.gtag('event', eventName, { value: payload.value, currency: 'MAD', event_id: eventId, item_name: payload.content_name });
      }
      if (px.metaCapiEndpoint) {
        fetch(px.metaCapiEndpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event_name: eventName, event_id: eventId, value: payload.value, currency: 'MAD', content_name: payload.content_name, test_event_code: px.metaCapiTestCode || undefined, source_url: window.location.href })
        }).catch(() => {});
      }
    } catch (e) {}

    // Persist telemetry log for CRM Pixels console
    try {
      const log = JSON.parse(localStorage.getItem(PUBLIC_SITE_PIXEL_LOG_KEY) || '[]');
      log.unshift(payload);
      localStorage.setItem(PUBLIC_SITE_PIXEL_LOG_KEY, JSON.stringify(log.slice(0, 120)));
      if (_bc) _bc.postMessage({ type: 'PIXEL_EVENT', eventId });
    } catch (e) {}
    return eventId;
  }
};

/* ==========================================================================
   CLOUD ADAPTER, ANTI-SPAM & BIDIRECTIONAL LEAD SUBMITTER
   ========================================================================== */
const TravelinoCloudAdapter = {
  checkRateLimit() {
    try {
      const now = Date.now();
      const arr = (JSON.parse(localStorage.getItem(SITE_RATE_KEY) || '[]') || []).filter(t => now - t < 60000);
      if (arr.length >= 5) return false;
      arr.push(now);
      localStorage.setItem(SITE_RATE_KEY, JSON.stringify(arr));
      return true;
    } catch (e) { return true; }
  },
  async pushLead(lead) {
    const queue = JSON.parse(localStorage.getItem(PUBLIC_SITE_LEADS_KEY) || '[]') || [];
    queue.push(lead);
    localStorage.setItem(PUBLIC_SITE_LEADS_KEY, JSON.stringify(queue));
    if (_bc) _bc.postMessage({ type: lead.leadKind === 'b2b_option' ? 'B2B_OPTION_CREATED' : (lead.leadKind === 'waitlist' ? 'WAITLIST_CREATED' : 'LEAD_CREATED'), id: lead.id });
    const wh = siteData.siteConfig?.webhookUrl || '';
    if (wh) {
      fetch(wh, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) }).catch(() => {});
    }
    const sbUrl = siteData.siteConfig?.supabaseUrl || '';
    const sbKey = siteData.siteConfig?.supabaseAnonKey || '';
    if (sbUrl && sbKey) {
      fetch(sbUrl.replace(/\/$/, '') + '/rest/v1/public_leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: sbKey, Authorization: 'Bearer ' + sbKey },
        body: JSON.stringify(lead)
      }).catch(() => {});
    }
  }
};

function pushLeadToCrm(data, formEl = null) {
  if (formEl) {
    const hp = formEl.querySelector('input[name="website_url_hp"]');
    if (hp && hp.value.trim() !== '') return false; // silent anti-spam bot drop
  }
  if (!TravelinoCloudAdapter.checkRateLimit()) {
    showSiteToast('Trop de demandes en peu de temps. Merci de patienter 1 minute.');
    return false;
  }
  const eventId = TravelinoPixelEngine.track(data.wireReceipt || data.paymentMethod === 'cmi_acompte' ? 'Purchase' : (data.leadKind === 'contact' ? 'Contact' : 'Lead'), {
    value: data.budgetEstime || 0,
    content_name: data.offer || data.serviceType || 'Demande Travelino',
    content_category: data.serviceType || 'Voyage'
  });
  const payload = {
    id: 'WEB-' + Date.now(),
    date: new Date().toLocaleString('fr-FR'),
    imported: false,
    leadKind: data.leadKind || 'reservation',
    eventId,
    attribution: TravelinoPixelEngine.getAttribution(),
    ...data
  };
  TravelinoCloudAdapter.pushLead(payload);
  showSiteToast(data.successMsg || 'Demande transmise au CRM Agence Travelino ! Un conseiller vous rappelle rapidement.');
  return payload;
}

/* ==========================================================================
   LOAD SYNCED CRM DATA & MERGE FLAGSHIP OFFERS (100% REAL)
   ========================================================================== */
function loadSyncedData() {
  try {
    const raw = localStorage.getItem(PUBLIC_SITE_SYNC_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        siteData = {
          ...siteData,
          ...parsed,
          reviews: (Array.isArray(parsed.reviews) && parsed.reviews.length ? parsed.reviews : FALLBACK_REVIEWS_5).filter(r => Number(r.rating ?? 5) === 5),
          stories: Array.isArray(parsed.stories) && parsed.stories.length ? parsed.stories : FALLBACK_STORIES,
          blogPosts: Array.isArray(parsed.blogPosts) && parsed.blogPosts.length ? parsed.blogPosts : FALLBACK_BLOG,
          visas: Array.isArray(parsed.visas) && parsed.visas.length ? parsed.visas : FALLBACK_VISAS,
          servicesCatalog: parsed.servicesCatalog || FALLBACK_SERVICES
        };
      }
    }
  } catch (e) {}
  // Ensure cleanLabel exists on every visa
  siteData.visas = (siteData.visas || []).map(v => ({
    ...v,
    cleanLabel: v.cleanLabel || String(v.autoName || v.type || '').replace(new RegExp('^\\[?' + String(v.country || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\]?\\s*(?:\\([A-Z]{2,4}\\))?\\s*[-—:·|]?\\s*', 'i'), '').replace(/^\([A-Z]{2,4}\)\s*[-—:·|]?\s*/i, '').trim()
  }));
}

function getAllPublicOffers() {
  const map = new Map();
  FLAGSHIP_OFFERS.forEach(o => map.set(o.slug, { ...o }));
  // Merge live CRM packs (updating prices/dispo/J-9 or exposing newly published CRM packs!)
  (siteData.packs || []).forEach(cp => {
    if (!cp || !cp.name) return;
    const slug = cp.slug || '';
    const existing = map.get(slug);
    if (existing) {
      if (cp.priceNum > 0 && !existing.lockFlagshipPrice) existing.crmLivePrice = cp.priceNum;
      if (Array.isArray(cp.includedResolved) && cp.includedResolved.length) existing.included = cp.includedResolved;
      if (Array.isArray(cp.excursions) && cp.excursions.length) existing.crmExcursions = cp.excursions;
      existing.b2bOpen = cp.b2bOpen !== false;
      existing.b2bCommValue = Number(cp.b2bCommValue) || existing.b2bComm || 300;
      existing.reelEnabled = cp.reelEnabled !== false;
    } else if (!slug.includes('istanbul-jan') && !slug.includes('dubai-jan') && !slug.includes('omra-jan') && !slug.includes('tunisie-jan') && !slug.includes('nord-rif')) {
      const catLow = String(cp.cat || '').toLowerCase();
      const fg = catLow.includes('omra') ? 'Omra' : (catLow.includes('nation') ? 'National (Maroc)' : (cp.dest === 'DXB' ? 'Dubaï' : (cp.dest === 'TUN' ? 'Tunisie' : (cp.dest === 'KUL' || cp.dest === 'KLB' ? 'Asie' : 'Turquie'))));
      map.set(slug, {
        slug,
        name: cp.name,
        cat: fg,
        filterGroup: fg,
        dest: cp.dest || 'INT',
        displayMode: cp.displayMode || 'date-tabs',
        airline: cp.departures?.[0]?.airline || 'Vol confirmé',
        departCity: 'Casablanca',
        routeAR: `CMN - ${cp.dest || 'INT'} - CMN`,
        baggage: '23 kg + 10 kg cabine',
        durationLabel: `${cp.durationNights || 7} Nuits`,
        badgeTop: String(fg).toUpperCase(),
        img: String(cp.siteImage || './assets/site/places/istanbul2.webp').replace(/\.jpg$/i, '.webp'),
        poster: './assets/site/real/ist_poster.webp',
        priceFrom: Number(cp.priceNum) || 0,
        oldPrice: 0,
        summary: `${cp.durationNights || 7} Nuits · Offre publiée en direct depuis le CRM Travelino`,
        included: cp.includedResolved || [],
        addons: (cp.excursions || []).slice(0, 4).map((ex, i) => ({ id: 'ex-' + cp.id + '-' + i, label: ex.name, price: Number(ex.price) || 0 })),
        b2bComm: Number(cp.b2bCommValue) || 300,
        dates: (cp.departures || []).map((d, i) => ({
          id: 'cd-' + i, depart: d.depart, retour: d.retour || '', label: d.depart.slice(3), season: d.depart.slice(3),
          status: d.statut || 'Disponible', seatsLeft: Number(d.seatsLeft) || 10,
          hotels: (cp.hotels || []).map(h => ({
            name: h.name, cityBadge: h.city || fg, stars: h.stars || '4★', meal: h.mealShort || 'PDJ',
            distanceMeters: h.distanceHaramMeters || 0, walkMinutes: h.walkMinutes || 0, metroInfo: h.metroInfo || '',
            single: h.single || 0, double: h.double || cp.priceNum || 0, triple: h.triple || h.double || 0,
            quad: h.quad || 0, quint: h.quint || 0, enf511: h.enf4_11 || 0, enf24: h.enf2_4 || 0, bebe: h.bebe || 0
          }))
        }))
      });
    }
  });
  return Array.from(map.values());
}

function getOfferBySlug(slug) {
  const all = getAllPublicOffers();
  if (!slug) return all[0];
  return all.find(o => o.slug === slug) || all.find(o => o.dest.toLowerCase() === String(slug).toLowerCase()) || all[0];
}

function resolveTemplateVars(lines, vars) {
  return (lines || []).map(ln => String(ln || '')
    .replace(/\{\{VILLE_DEPART\}\}/g, vars.departCity || 'Casablanca')
    .replace(/\{\{ROUTE_AR\}\}/g, vars.routeAR || 'CMN - IST - CMN')
    .replace(/\{\{COMPAGNIE\}\}/g, vars.airline || 'Royal Air Maroc')
    .replace(/\{\{BAGAGES\}\}/g, vars.baggage || '23 kg + 10 kg')
  );
}

/* ==========================================================================
   OFFICIAL TRAVELINO ROOMING & FAMILY CALCULATION ENGINE
   - Mandatory Family Rule: 2 Adults + 1 Enf(5-11) + 1 Enf(2-4)
     => "1 Chambre Double + Lit Supplémentaire + Lit Bébé" (each child billed at normal rate)
   - Minimum 2 full Adult rates per multi-bed room (1 Adult + Child promotes 1st child)
   - Omra Optimizer: Quintuple -> Quadruple -> Triple -> Double -> Single
   ========================================================================== */
function computeTravelinoOfficialRooming(comp, prices, opts = {}) {
  const adl = Math.max(0, Number(comp.adults) || 0);
  const c511 = Math.max(0, Number(comp.enf511) || 0);
  const c24 = Math.max(0, Number(comp.enf24) || 0);
  const bb = Math.max(0, Number(comp.bebes) || 0);
  const isOmra = Boolean(opts.isOmra);
  const baseDouble = Number(prices.double || prices.quad || prices.triple || prices.single) || 0;
  const rSingle = Number(prices.single) || Math.round(baseDouble * 1.28);
  const rDouble = baseDouble;
  const rTriple = Number(prices.triple) || baseDouble;
  const rQuad = Number(prices.quad) || 0;
  const rQuint = Number(prices.quint) || 0;
  const rE511 = Number(prices.enf511) > 0 ? Number(prices.enf511) : Math.round(baseDouble * 0.85);
  const rE24 = Number(prices.enf24) > 0 ? Number(prices.enf24) : Math.round(baseDouble * 0.65);
  const rBb = Number(prices.bebe) || 0;

  const lines = [];
  let recommendation = '';
  let total = 0;

  if (isOmra && (rQuad > 0 || rQuint > 0)) {
    const bedsNeeded = adl + c511 + c24;
    let rem = bedsNeeded;
    const roomParts = [];
    if (rQuint > 0 && rem >= 5) {
      const n = Math.floor(rem / 5); rem -= n * 5;
      roomParts.push(`${n}× Quintuple`);
      lines.push({ label: `${n * 5} lit(s) en Quintuple`, amount: n * 5 * rQuint });
      total += n * 5 * rQuint;
    }
    if (rQuad > 0 && rem >= 4) {
      const n = Math.floor(rem / 4); rem -= n * 4;
      roomParts.push(`${n}× Quadruple`);
      lines.push({ label: `${n * 4} lit(s) en Quadruple`, amount: n * 4 * rQuad });
      total += n * 4 * rQuad;
    }
    if (rem === 3) {
      roomParts.push('1× Triple');
      lines.push({ label: '3 lit(s) en Triple', amount: 3 * rTriple });
      total += 3 * rTriple; rem = 0;
    } else if (rem === 2) {
      roomParts.push('1× Double');
      lines.push({ label: '2 lit(s) en Double', amount: 2 * rDouble });
      total += 2 * rDouble; rem = 0;
    } else if (rem === 1) {
      roomParts.push('1× Single');
      lines.push({ label: '1 lit en Single', amount: rSingle });
      total += rSingle; rem = 0;
    }
    if (bb > 0) {
      lines.push({ label: `${bb}× Bébé (< 2 ans, sans lit)`, amount: bb * rBb });
      total += bb * rBb;
    }
    recommendation = roomParts.length ? `Optimisation Omra : ${roomParts.join(' + ')}` : 'Sélectionnez au moins 1 pèlerin';
    return { recommendation, lines, total, totalPax: adl + c511 + c24 + bb, adl, c511, c24, bb, ruleCode: 'omra_opt' };
  }

  // Exact Travelino Family Rule: 2 Adultes + 1 Enfant (5-11) + 1 Enfant (2-4)
  if (adl === 2 && c511 === 1 && c24 === 1) {
    recommendation = '1 Chambre Double + Lit Supplémentaire + Lit Bébé';
    lines.push({ label: '2 × Adulte (Chambre Double)', amount: 2 * rDouble });
    lines.push({ label: '1 × Enfant 5–11 ans (Lit Supplémentaire)', amount: rE511 });
    lines.push({ label: '1 × Enfant 2–4 ans (Lit Bébé)', amount: rE24 });
    total = (2 * rDouble) + rE511 + rE24;
    if (bb > 0) { lines.push({ label: `${bb} × Bébé (< 2 ans)`, amount: bb * rBb }); total += bb * rBb; }
    return { recommendation, lines, total, totalPax: adl + c511 + c24 + bb, adl, c511, c24, bb, ruleCode: 'family_2a_1e511_1e24' };
  }

  // Single Adult alone
  if (adl === 1 && c511 === 0 && c24 === 0) {
    recommendation = '1 Chambre Single (1 Adulte)';
    lines.push({ label: '1 × Adulte (Single)', amount: rSingle });
    total = rSingle;
    if (bb > 0) { lines.push({ label: `${bb} × Bébé (< 2 ans)`, amount: bb * rBb }); total += bb * rBb; }
    return { recommendation, lines, total, totalPax: adl + bb, adl, c511, c24, bb, ruleCode: 'single' };
  }

  // Minimum 2 full Adult rates when 1 Adult shares with child(ren)
  let bAdl = adl, bC511 = c511, bC24 = c24, promoted = false;
  if (adl === 1 && (c511 + c24) >= 1) {
    bAdl = 2; promoted = true;
    if (bC511 > 0) bC511 -= 1; else bC24 -= 1;
  }

  if (bAdl >= 3 && bC511 === 0 && bC24 === 0) {
    recommendation = bAdl === 3 ? '1 Chambre Triple (3 Adultes)' : `${Math.ceil(bAdl / 2)} Chambre(s) Multi-lits`;
    const rate = bAdl === 3 ? rTriple : rDouble;
    lines.push({ label: `${bAdl} × Adulte (${bAdl === 3 ? 'Triple' : 'Base Double'})`, amount: bAdl * rate });
    total = bAdl * rate;
  } else {
    const dblBase = bAdl >= 3 ? rTriple : rDouble;
    if (bAdl > 0) {
      lines.push({ label: promoted ? `1 × Adulte + 1 enf. (2e lit Adulte plein)` : `${bAdl} × Adulte (${bAdl === 3 ? 'Triple' : 'Double'})`, amount: bAdl * dblBase });
      total += bAdl * dblBase;
    }
    if (bC511 > 0) { lines.push({ label: `${bC511} × Enfant 5–11 ans (3e lit+)`, amount: bC511 * rE511 }); total += bC511 * rE511; }
    if (bC24 > 0) { lines.push({ label: `${bC24} × Enfant 2–4 ans`, amount: bC24 * rE24 }); total += bC24 * rE24; }
    const extras = [];
    if (bC511 > 0) extras.push(`${bC511} Lit(s) Supplémentaire(s)`);
    if (bC24 > 0) extras.push(`${bC24} Lit(s) Enfant / Bébé`);
    recommendation = `1 Chambre ${bAdl >= 3 ? 'Triple' : 'Double'}${extras.length ? ' + ' + extras.join(' + ') : ''}${promoted ? ' (Min. 2 tarifs Adulte)' : ''}`;
  }

  if (bb > 0) {
    lines.push({ label: `${bb} × Bébé (< 2 ans, sans lit)`, amount: bb * rBb });
    total += bb * rBb;
  }
  return { recommendation, lines, total, totalPax: adl + c511 + c24 + bb, adl, c511, c24, bb, ruleCode: promoted ? 'min_2_adults' : 'standard' };
}

/* ==========================================================================
   GLOBAL 5-STAR REVIEWS CAROUSEL (MANDATORY BEFORE FOOTER ON EVERY PAGE)
   ========================================================================== */
function getFiveStarReviews() {
  const src = (siteData.reviews && siteData.reviews.length) ? siteData.reviews : FALLBACK_REVIEWS_5;
  return src.filter(r => r && Number(r.rating ?? 5) === 5);
}

function getCarouselPerView() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function updateReviewsCarouselPos() {
  const track = document.getElementById('globalReviewsTrack');
  if (!track) return;
  const rvs = getFiveStarReviews();
  const pv = getCarouselPerView();
  const maxIdx = Math.max(0, rvs.length - pv);
  if (_reviewSlideIdx > maxIdx) _reviewSlideIdx = 0;
  if (_reviewSlideIdx < 0) _reviewSlideIdx = maxIdx;
  const pct = (100 / pv) * _reviewSlideIdx;
  track.style.transform = `translate3d(-${pct}%, 0, 0)`;
  document.querySelectorAll('#globalReviewsDots .carousel-dot').forEach((d, i) => d.classList.toggle('active', i === _reviewSlideIdx));
}

function stepReviewsCarousel(dir) {
  const rvs = getFiveStarReviews();
  const maxIdx = Math.max(0, rvs.length - getCarouselPerView());
  _reviewSlideIdx = _reviewSlideIdx + dir;
  if (_reviewSlideIdx > maxIdx) _reviewSlideIdx = 0;
  if (_reviewSlideIdx < 0) _reviewSlideIdx = maxIdx;
  updateReviewsCarouselPos();
}

function renderGlobalFiveStarCarouselHtml() {
  const rvs = getFiveStarReviews();
  const st = siteData.stats || { rating: '4.9 / 5', reviewCount: '242' };
  const dotsCount = Math.max(1, rvs.length - 2);
  return `
    <section class="reviews-band" id="globalReviewsBand" onmouseenter="_reviewPaused=true" onmouseleave="_reviewPaused=false" aria-label="Avis Google 5 étoiles">
      <div class="container">
        <div class="section-head" style="margin-bottom:10px">
          <div>
            <div class="eyebrow">AVIS GOOGLE POSITIFS · 5★ UNIQUEMENT</div>
            <h2 class="section-title">Ce que disent nos voyageurs 5 étoiles</h2>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap">
            <span class="reviews-summary-pill">
              <strong class="oswald-num" style="font-size:16px; color:var(--blue-900)">${esc(st.rating || '4.9/5')}</strong>
              <span class="stars-blue">★★★★★</span>
              <span>${esc(st.reviewCount || '242')} avis · Agadir &amp; Casa</span>
            </span>
            <div class="carousel-controls">
              <button type="button" class="carousel-arrow" onclick="stepReviewsCarousel(-1)" aria-label="Avis précédent">‹</button>
              <button type="button" class="carousel-arrow" onclick="stepReviewsCarousel(1)" aria-label="Avis suivant">›</button>
            </div>
          </div>
        </div>
        <div class="reviews-viewport">
          <div class="reviews-track" id="globalReviewsTrack">
            ${rvs.map(rv => `
              <div class="review-slide">
                <article class="review-card">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px">
                    <span class="stars-blue">★★★★★ <strong style="color:var(--blue-900); font-size:11px">5.0</strong></span>
                    <span class="badge-ice">Google Vérifié</span>
                  </div>
                  <p style="font-size:13px; color:var(--muted); flex:1; line-height:1.55">« ${esc(rv.text)} »</p>
                  <div style="display:flex; align-items:center; gap:10px; padding-top:8px; border-top:1px solid var(--ice-100)">
                    <div class="avatar-blue">${esc(rv.initials || 'TR')}</div>
                    <div style="min-width:0">
                      <strong style="font-size:13px; color:var(--blue-900); display:block">${esc(rv.name)}</strong>
                      <div style="font-size:11px; color:var(--subtle)">${esc(rv.trip || '')}${rv.branch ? ' · ' + esc(rv.branch) : ''}${rv.date ? ' · ' + esc(rv.date) : ''}</div>
                    </div>
                  </div>
                </article>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="carousel-dots" id="globalReviewsDots">
          ${Array.from({ length: dotsCount }).map((_, i) => `<button type="button" class="carousel-dot ${i===0?'active':''}" onclick="_reviewSlideIdx=${i}; updateReviewsCarouselPos()" aria-label="Slide ${i+1}"></button>`).join('')}
        </div>
        <div style="text-align:center; font-size:11.5px; color:var(--subtle); margin-top:8px">Affichage automatique filtré sur les avis Google 5/5 étoiles · Défilement continu</div>
      </div>
    </section>`;
}

/* ==========================================================================
   SEO / SCHEMA.ORG JSON-LD INJECTOR
   ========================================================================== */
function injectSchemaOrgJsonLd(extraNodes = []) {
  const existing = document.getElementById('travelinoSchemaJsonLd');
  if (existing) existing.remove();
  const baseAgency = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'Agence Travelino',
    url: 'https://travelino.site',
    email: TRAVELINO_EMAIL_CONTACT,
    telephone: '+212661905496',
    logo: 'https://agencetravelino.github.io/travelino-crm/assets/site/logo-travelino.webp',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: String(siteData.stats?.reviewCount || '242') },
    address: [
      { '@type': 'PostalAddress', streetAddress: 'Rue El Maader, Imm Lkheir, 2e étage, Bur. 13, Cité Salam', addressLocality: 'Agadir', addressCountry: 'MA' },
      { '@type': 'PostalAddress', streetAddress: "96 Bd Anfa, Rés. Printemps d'Anfa, 9e étage, Bur. 93", addressLocality: 'Casablanca', addressCountry: 'MA' }
    ]
  };
  const sc = document.createElement('script');
  sc.type = 'application/ld+json';
  sc.id = 'travelinoSchemaJsonLd';
  sc.textContent = JSON.stringify(extraNodes.length ? [baseAgency, ...extraNodes] : baseAgency);
  document.head.appendChild(sc);
}

/* ==========================================================================
   SHARED CHROME (TOP BAR + 7-LINK HEADER + GLOBAL 5★ CAROUSEL + FOOTER + WA)
   ========================================================================== */
function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem(SITE_LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
}

function toggleGlobalReelsPref() {
  _reelsEnabled = !_reelsEnabled;
  localStorage.setItem(SITE_REEL_PREF_KEY, _reelsEnabled ? '1' : '0');
  const btn = document.getElementById('topReelToggleBtn');
  if (btn) {
    btn.classList.toggle('off', !_reelsEnabled);
    btn.textContent = _reelsEnabled ? 'Reel : Activé' : 'Reel : Masqué';
  }
  if (typeof window._onReelPrefChange === 'function') window._onReelPrefChange(_reelsEnabled);
}

function mountSiteChrome(activePage) {
  _activePage = activePage;
  loadSyncedData();
  TravelinoPixelEngine.captureAttribution();
  TravelinoPixelEngine.initPixels();

  const navItems = [
    { key: 'home', href: './site.html', i18n: 'nav_home', lbl: 'Accueil' },
    { key: 'voyages', href: './voyages.html', i18n: 'nav_voyages', lbl: 'Nos Voyages' },
    { key: 'services', href: './services.html', i18n: 'nav_services', lbl: 'Services' },
    { key: 'stories', href: './stories.html', i18n: 'nav_stories', lbl: 'Nos Stories', live: true },
    { key: 'blog', href: './blog.html', i18n: 'nav_blog', lbl: 'Notre Blog' },
    { key: 'agences', href: './agences.html', i18n: 'nav_agences', lbl: 'Nos Agences' },
    { key: 'contact', href: './contact.html', i18n: 'nav_contact', lbl: 'Contactez-nous' }
  ];
  const linksHtml = navItems.map(n => `<a href="${n.href}" class="${n.key===activePage?'active':''}">${n.live ? '<span class="blue-live-dot"></span>' : ''}<span data-i18n="${n.i18n}">${n.lbl}</span></a>`).join('');

  const topEl = document.getElementById('siteChromeTop');
  if (topEl) {
    topEl.innerHTML = `
      <div class="utility-bar">
        <div class="container utility-inner">
          <div class="utility-group">
            <strong style="color:#FFFFFF; white-space:nowrap">Agadir &amp; Casablanca</strong>
            ${TRAVELINO_PHONES.map((ph, idx) => `<a class="utility-wa-link ${idx >= 2 ? 'utility-wa-extra' : ''}" href="https://wa.me/${ph.raw}" target="_blank" rel="noopener" onclick="TravelinoPixelEngine.track('Contact',{content_name:'WhatsApp ${ph.label}'})">${ph.label}</a>`).join('')}
            <a class="utility-wa-link utility-wa-extra" href="tel:+212528225398">Fixe ${TRAVELINO_FIXE_AGADIR}</a>
            <a class="utility-wa-link utility-wa-extra" href="mailto:${TRAVELINO_EMAIL_B2B}">B2B : ${TRAVELINO_EMAIL_B2B}</a>
          </div>
          <div class="utility-group">
            <a class="utility-wa-link" href="./suivi.html">Suivi dossier</a>
            <a class="utility-wa-link" href="./b2b.html">Espace B2B</a>
            <button type="button" id="topReelToggleBtn" class="utility-pill-btn ${_reelsEnabled?'':'off'}" onclick="toggleGlobalReelsPref()">${_reelsEnabled ? 'Reel : Activé' : 'Reel : Masqué'}</button>
            <div class="lang-group">
              <button type="button" class="lang-btn" data-lang="fr" onclick="setLang('fr')">FR</button>
              <button type="button" class="lang-btn" data-lang="ar" onclick="setLang('ar')">AR</button>
              <button type="button" class="lang-btn" data-lang="en" onclick="setLang('en')">EN</button>
            </div>
          </div>
        </div>
      </div>
      <header class="site-header">
        <div class="container nav-inner">
          <a href="./site.html" class="brand" aria-label="Agence Travelino">
            <img src="./assets/site/logo-travelino.webp" onerror="this.src='./assets/site/logo-travelino.png'" alt="Agence Travelino" width="142" height="44" />
          </a>
          <nav class="nav-links" aria-label="Navigation principale">${linksHtml}</nav>
          <div class="nav-actions">
            <a href="./voyages.html?offre=istanbul-ram" class="btn btn-primary btn-sm btn-pill" data-i18n="cta_top">Offre Istanbul</a>
            <button type="button" class="mobile-toggle" onclick="document.getElementById('mobileDrawer').classList.toggle('open')" aria-label="Ouvrir le menu">≡</button>
          </div>
        </div>
        <div class="mobile-drawer" id="mobileDrawer">
          ${linksHtml}
          <div style="display:flex; gap:8px; padding-top:8px; border-top:1px solid var(--ice-line)">
            <a href="./suivi.html" class="btn btn-ghost btn-sm" style="flex:1">Suivi dossier</a>
            <a href="./b2b.html" class="btn btn-navy btn-sm" style="flex:1">Espace B2B</a>
          </div>
        </div>
      </header>`;
  }

  const botEl = document.getElementById('siteChromeBottom');
  if (botEl) {
    botEl.innerHTML = `
      ${renderGlobalFiveStarCarouselHtml()}
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px">
                <img src="./assets/site/logo-travelino.webp" onerror="this.src='./assets/site/logo-travelino.png'" alt="Travelino" style="height:42px; background:#FFFFFF; padding:4px 8px; border-radius:10px" />
              </div>
              <p style="font-size:13px; line-height:1.55">Agence de voyages au Maroc spécialisée dans les séjours organisés (Turquie, Dubaï, Omra, Tunisie, Asie, Maroc), billetterie, visas express et voyages sur-mesure.</p>
            </div>
            <div>
              <div class="footer-title">Navigation</div>
              <ul class="footer-links">
                ${navItems.map(n => `<li><a href="${n.href}">${n.lbl}</a></li>`).join('')}
                <li><a href="./suivi.html">Suivi de mon dossier</a></li>
                <li><a href="./b2b.html">Espace B2B / Partenaires</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-title">Nos 5 WhatsApp</div>
              <ul class="footer-links">
                ${TRAVELINO_PHONES.map(ph => `<li><a href="https://wa.me/${ph.raw}" target="_blank" rel="noopener" onclick="TravelinoPixelEngine.track('Contact',{content_name:'Footer WA ${ph.label}'})">+212 ${ph.label.slice(1)} · ${ph.branch}</a></li>`).join('')}
                <li><a href="tel:+212528225398">Fixe Agadir : ${TRAVELINO_FIXE_AGADIR}</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-title">Nos 2 Agences</div>
              <ul class="footer-links" style="font-size:12.5px">
                <li><strong style="color:#FFFFFF">Agadir (Siège) :</strong> Rue El Maader, Imm Lkheir, 2e étage, Bur. 13, Cité Salam</li>
                <li><strong style="color:#FFFFFF">Casablanca :</strong> 96 Bd Anfa, Rés. Printemps d'Anfa, 9e étage, Bur. 93</li>
                <li><a href="mailto:${TRAVELINO_EMAIL_CONTACT}">${TRAVELINO_EMAIL_CONTACT}</a></li>
                <li><a href="mailto:${TRAVELINO_EMAIL_B2B}">B2B : ${TRAVELINO_EMAIL_B2B}</a></li>
                <li style="font-size:11.5px; color:var(--blue-300)">RC 59811 · IF 65971133 · ICE 003502262000055</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 Agence Travelino · Agadir &amp; Casablanca · Tous droits réservés</span>
            <a href="./index.html" style="color:var(--blue-300); font-weight:700">Accès CRM Équipe →</a>
          </div>
        </div>
      </footer>
      <button type="button" class="wa-fab" onclick="document.getElementById('waHubPanel').classList.toggle('open')" aria-label="Contacter sur WhatsApp">WA</button>
      <div class="wa-panel" id="waHubPanel">
        <div style="font-family:var(--font-heading); font-size:16px; color:var(--blue-900); text-transform:uppercase">Nos 5 conseillers WhatsApp</div>
        <div style="font-size:11.5px; color:var(--subtle); margin-bottom:6px">Réponse rapide Agadir &amp; Casablanca</div>
        ${TRAVELINO_PHONES.map(ph => `<a class="wa-link" href="https://wa.me/${ph.raw}" target="_blank" rel="noopener" onclick="TravelinoPixelEngine.track('Contact',{content_name:'FAB WA ${ph.label}'})"><span>${ph.label}</span><span class="badge-ice">${ph.branch}</span></a>`).join('')}
      </div>
      <div class="modal-backdrop" id="siteModal" onclick="if(event.target===this) closeSiteModal()">
        <div class="modal-box">
          <div class="modal-head">
            <h3 id="siteModalTitle" style="font-size:19px; color:var(--blue-900)">Agence Travelino</h3>
            <button type="button" class="close-btn" onclick="closeSiteModal()" aria-label="Fermer">×</button>
          </div>
          <div class="modal-body" id="siteModalBody"></div>
        </div>
      </div>
      <div class="toast" id="siteToast"></div>`;
  }

  setLang(currentLang);
  injectSchemaOrgJsonLd();
  TravelinoPixelEngine.track('PageView', { content_name: document.title, content_category: activePage });

  clearInterval(_reviewTimer);
  _reviewTimer = setInterval(() => {
    if (!_reviewPaused) stepReviewsCarousel(1);
  }, 4600);
  window.addEventListener('resize', updateReviewsCarouselPos);
  updateReviewsCarouselPos();
}

function openSiteModal(title, bodyHtml) {
  const m = document.getElementById('siteModal');
  if (!m) return;
  document.getElementById('siteModalTitle').textContent = title || 'Agence Travelino';
  document.getElementById('siteModalBody').innerHTML = bodyHtml || '';
  m.classList.add('open');
}

function closeSiteModal() {
  const m = document.getElementById('siteModal');
  if (m) m.classList.remove('open');
}

/* Shared Cards & Interactive Viewers */
function renderOfferCardHtml(o) {
  const price = o.crmLivePrice || o.priceFrom || 0;
  return `
    <article class="pack-card anim-fade-up">
      <div class="pack-media blue-photo-wrap" onclick="window.location.href='./voyages.html?offre=${encodeURIComponent(o.slug)}'">
        <img src="${esc(o.img)}" alt="${esc(o.name)}" loading="lazy" width="480" height="300" />
        <div class="pack-badges">
          <span class="badge-white">${esc(o.cat)}</span>
          <span class="badge-blue">${esc(o.durationLabel)}</span>
        </div>
      </div>
      <div class="pack-body">
        <div class="pack-title">${esc(o.name)}</div>
        <p class="pack-desc">${esc(o.summary)}</p>
        <div class="pack-foot">
          <div>
            <div class="pack-price-lbl">À partir de</div>
            <div class="pack-price-wrap">
              <span class="pack-price">${price ? fmtDH(price) : 'DEVIS'}</span>
              ${o.oldPrice ? `<span class="pack-price-old">${fmtDH(o.oldPrice)}</span>` : ''}
            </div>
          </div>
          <a href="./voyages.html?offre=${encodeURIComponent(o.slug)}" class="btn btn-primary btn-sm btn-pill">Hôtels &amp; Tarifs</a>
        </div>
      </div>
    </article>`;
}

function openStoryViewer(idx) {
  const list = siteData.stories || FALLBACK_STORIES;
  const st = list[idx];
  if (!st) return;
  TravelinoPixelEngine.track('ViewContent', { content_name: st.title, content_category: 'Story Reel', content_id: st.id });
  openSiteModal(st.title, `
    <div style="display:grid; place-items:center">
      <div class="reel-card" style="max-width:340px; width:100%">
        <img class="reel-card-media" src="${esc(st.posterWebp)}" alt="${esc(st.title)}" loading="lazy" />
        <div class="reel-card-overlay">
          <div>
            <div class="reel-progress"><div class="reel-progress-bar"></div></div>
            <div style="display:flex; justify-content:space-between; align-items:center">
              <span class="badge-blue">${esc(st.dest)} · ${st.durationSec}s</span>
              <span class="badge-white">REEL 9:16</span>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px">
            <h3 style="color:#FFFFFF; font-size:20px; white-space:normal">${esc(st.title)}</h3>
            <p style="font-size:12.5px; color:#E6F2FF">${esc(st.highlights || '')}</p>
            <div style="display:flex; gap:8px">
              <a href="./voyages.html?offre=${encodeURIComponent(st.packSlug || 'istanbul-ram')}" class="btn btn-primary btn-sm" style="flex:1">Voir l’offre</a>
              <a href="https://wa.me/212661905496?text=${encodeURIComponent('Salam Travelino, je suis intéressé par : ' + st.title)}" target="_blank" rel="noopener" class="btn btn-glass btn-sm">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </div>`);
}

function openBlogReader(idx) {
  const posts = siteData.blogPosts || FALLBACK_BLOG;
  const bp = posts[idx];
  if (!bp) return;
  TravelinoPixelEngine.track('ViewContent', { content_name: bp.title, content_category: 'Blog', content_id: bp.id });
  openSiteModal(bp.tag || 'Guide Travelino', `
    <article style="display:flex; flex-direction:column; gap:14px">
      <div class="blue-photo-wrap" style="height:260px; border-radius:16px">
        <img src="${esc(bp.img)}" alt="${esc(bp.title)}" loading="lazy" />
      </div>
      <div style="display:flex; gap:8px; align-items:center">
        <span class="badge-blue">${esc(bp.tag)}</span>
        <span class="badge-ice">${bp.readMin || 4} min de lecture</span>
      </div>
      <h2 class="heading-wrap-safe" style="font-size:24px; color:var(--blue-900)">${esc(bp.title)}</h2>
      <p style="font-size:14.5px; color:var(--muted); line-height:1.75">${esc(bp.content || bp.summary)}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; padding-top:8px">
        <a href="./${bp.relatedSlug === 'services' ? 'services.html' : 'voyages.html?offre=' + encodeURIComponent(bp.relatedSlug || 'istanbul-ram')}" class="btn btn-primary btn-sm">Voir l’offre associée</a>
        <a href="https://wa.me/212661905496" target="_blank" rel="noopener" class="btn btn-navy btn-sm">Poser une question WhatsApp</a>
      </div>
    </article>`);
}

function openVisaLeadModal(visaId) {
  const v = (siteData.visas || []).find(x => x.id === visaId);
  if (!v) return;
  TravelinoPixelEngine.track('InitiateCheckout', { value: v.b2c || 0, content_name: v.cleanLabel, content_category: 'Visa B2C', content_id: v.id });
  openSiteModal(`Demande Visa — ${v.country}`, `
    <form onsubmit="event.preventDefault(); const pax=Number(document.getElementById('vzPax').value)||1; const res=pushLeadToCrm({ leadKind:'visa', name:document.getElementById('vzName').value.trim(), phone:document.getElementById('vzPhone').value.trim(), serviceType:'Visa B2C', sourcePage:'services.html', offer:'${esc(v.cleanLabel)}', depart:document.getElementById('vzDate').value, pax, adults:pax, budgetEstime:${Number(v.b2c)||0}*pax, note:document.getElementById('vzNote').value.trim() }, this); if(res) closeSiteModal();" style="display:grid; grid-template-columns:1fr 1fr; gap:12px">
      <input class="hp-field" type="text" name="website_url_hp" tabindex="-1" autocomplete="off" />
      <div style="grid-column:1/-1; padding:12px 14px; border-radius:12px; background:var(--ice-50); border:1px solid var(--ice-line)">
        <span class="badge-ice">${esc(v.country)}</span>
        <div style="font-weight:700; color:var(--blue-900); margin-top:4px">${esc(v.cleanLabel)}</div>
        <div style="font-size:12px; color:var(--muted); margin-top:3px">Délai : ${esc(v.delay)} · Tarif : <strong class="oswald-num">${v.b2c ? fmtDH(v.b2c) : 'Devis'}</strong></div>
      </div>
      <div class="field"><label>Nom complet *</label><input id="vzName" required /></div>
      <div class="field"><label>Téléphone / WhatsApp *</label><input id="vzPhone" required placeholder="+212 6..." /></div>
      <div class="field"><label>Date souhaitée</label><input id="vzDate" type="date" /></div>
      <div class="field"><label>Nombre de voyageurs</label><input id="vzPax" type="number" min="1" value="1" /></div>
      <div class="field" style="grid-column:1/-1"><label>Remarques</label><textarea id="vzNote" rows="2"></textarea></div>
      <div style="grid-column:1/-1"><button type="submit" class="btn btn-primary btn-lg" style="width:100%">Envoyer ma demande de Visa</button></div>
    </form>`);
}
