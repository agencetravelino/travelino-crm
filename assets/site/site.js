/* Shared Travelino Public Site Engine (Multi-Page, CRM-Synced, FR/AR/EN) */
const PUBLIC_SITE_SYNC_KEY = 'travelino_public_site_sync_v1';
const PUBLIC_SITE_LEADS_KEY = 'travelino_site_leads_queue_v1';
const SITE_LANG_KEY = 'travelino_site_lang_v1';

const FALLBACK_DATA = {
  syncedLabel: 'Catalogue officiel',
  stats: { travelers: '2 999+', trips: '208+', rating: '4.9 / 5', cities: '2 VILLES' },
  heroSlides: [
    { label: 'Istanbul RAM', img: './assets/site/hero_istanbul.jpg', eyebrow: 'TURQUIE · BEST-SELLER', title: 'Istanbul — 8 Jours / 7 Nuits avec Royal Air Maroc', sub: 'Vol direct Casablanca, bagages complets, excursions incluses et hôtels 3★ & 4★.', price: '8 090 DH', meta: 'par personne · Départs confirmés' },
    { label: 'Dubaï RAM', img: './assets/site/hero_dubai.jpg', eyebrow: 'ÉMIRATS · VISA INCLUS', title: 'Dubaï — Luxe, Marina & Safari Désert BBQ', sub: 'Vols directs, visa Émirats inclus, City Tour et hébergements sélectionnés.', price: '10 900 DH', meta: 'par personne · Visa inclus' },
    { label: 'Omra 1448H', img: './assets/site/hero_omra.jpg', eyebrow: 'OMRA CHAÂBANE & RAMADAN', title: 'Omra 1448H — Départs directs Casablanca', sub: 'Saudia, Flynas et Royal Air Maroc · Hôtels proches des deux Lieux Saints.', price: '14 500 DH', meta: 'par personne · Accompagnement complet' },
    { label: 'Tunisie Sousse', img: './assets/site/hero_tunisie.jpg', eyebrow: 'TUNISIE · DEMI-PENSION', title: 'Tunisie Sousse — 8 Jours / 7 Nuits avec Nouvelair', sub: 'Départ Rabat-Salé, demi-pension incluse et hôtels en bord de mer.', price: '6 890 DH', meta: 'par personne · Vols A/R inclus' },
    { label: 'National Maroc', img: './assets/site/hero_merzouga.jpg', eyebrow: 'CIRCUITS NATIONAUX MAROC', title: 'Nord, Rif & Merzouga — Multi-départs Maroc', sub: 'Ramassage Agadir, Inzgane, Massira, Marrakech, Casa, Rabat, Fès & Meknès.', price: '1 150 DH', meta: 'par personne · CIN uniquement' }
  ],
  reviews: [
    { initials: 'AC', name: 'Amine Chraibi', branch: 'Agence Agadir', trip: 'Omra + Dubaï', text: 'Le combiné Omra + Dubaï était tout simplement parfait. Transferts ponctuels et accompagnement chaleureux.' },
    { initials: 'NB', name: 'Nadia Berrada', branch: 'Agence Casablanca', trip: 'Tunisie Sousse', text: 'Super vacances en famille à Sousse ! Le calcul tarif famille était très clair dès la réservation.' },
    { initials: 'OI', name: 'Omar Idrissi', branch: 'Agence Agadir', trip: 'Omra + Istanbul', text: 'Deux destinations en un seul voyage sans stress. Équipe professionnelle, honnête et transparente.' },
    { initials: 'FM', name: 'Fatima Zahra M.', branch: 'Agence Agadir', trip: 'Istanbul RAM', text: 'Troisième voyage avec Travelino et toujours la même qualité de service et de suivi.' }
  ],
  blogPosts: [
    { id: 'BLG-1', tag: 'Guide Turquie', img: './assets/site/hero_istanbul.jpg', title: 'Première fois à Istanbul : 5 quartiers incontournables & budget', summary: 'Sultanahmet, Balat, Taksim, Ortaköy et Kadıköy : optimiser vos 7 nuits et vos excursions.' },
    { id: 'BLG-2', tag: 'Omra 1448H', img: './assets/site/hero_omra.jpg', title: 'Préparer sa Omra sereinement : visa Nusuk & choix hôtels', summary: 'Documents, bagages, distance du Haram et conseils pratiques pour le départ de Casablanca.' },
    { id: 'BLG-3', tag: 'Dubaï Express', img: './assets/site/hero_dubai.jpg', title: 'Visa Émirats & Safari Désert : guide pratique 2027', summary: 'Délais 48-72h, garanties et activités idéales pour couples et familles.' },
    { id: 'BLG-4', tag: 'Maroc National', img: './assets/site/hero_merzouga.jpg', title: 'Merzouga & Nord Maroc : choisir son groupe de départ', summary: 'Ramassages multi-villes (Agadir, Marrakech, Casa, Rabat, Fès) avec CIN uniquement.' }
  ],
  packs: [
    { id: 1, name: 'ISTANBUL JAN 2027 07N - ROYAL AIR MAROC', cat: 'Packs Internationaux', dest: 'IST', durationNights: 7, priceNum: 8090, promo: 'Best-Seller', departures: [{ depart: '10/01/2027', retour: '17/01/2027', nights: 7 }], hotels: [{ name: 'GRAND ONS HOTEL', stars: '3*', mealShort: 'PDJ', mealFull: 'Petit-déj.', single: 9950, double: 8090, triple: 7890, enf4_11: 6990, enf2_4: 5690, bebe: 1000 }], excursions: [{ name: 'Sapanca & Maşukiye', price: 300 }, { name: 'Îles des Princes', price: 350 }], excursionForfaits: [], itinerary: [] },
    { id: 9, name: 'DUBAI JAN 2027 07N - ROYAL AIR MAROC', cat: 'Packs Internationaux', dest: 'DXB', durationNights: 7, priceNum: 10900, promo: 'Visa Inclus', departures: [{ depart: '10/01/2027', retour: '17/01/2027', nights: 7 }], hotels: [{ name: 'WESCOTT HOTEL', stars: '3*', mealShort: 'PDJ', mealFull: 'Petit-déj.', single: 13500, double: 10900, triple: 10500, enf4_11: 8900, enf2_4: 6900, bebe: 1500 }], excursions: [{ name: 'Dinner Cruise Marina', price: 900 }], excursionForfaits: [], itinerary: [] },
    { id: 15, name: 'TUNISIE JAN 2027 07N - NOUVELAIR', cat: 'Packs Internationaux', dest: 'TUN', durationNights: 7, priceNum: 6890, promo: 'Demi-pension', departures: [{ depart: '24/01/2027', retour: '31/01/2027', nights: 7 }], hotels: [{ name: 'HOTEL MARABOUT SOUSSE', stars: '3*', mealShort: 'DP', mealFull: 'Demi-pension', single: 8600, double: 6890, triple: 6690, enf4_11: 5200, enf2_4: 3900, bebe: 900 }], excursions: [], excursionForfaits: [], itinerary: [] },
    { id: 12, name: 'OMRA JAN 2027 14N - SAUDIA', cat: 'Packs Omra / Hajj', dest: 'OMR', durationNights: 14, priceNum: 14500, promo: 'Garanti', departures: [{ depart: '04/01/2027', retour: '18/01/2027', nights: 14 }], hotels: [{ name: 'EMAAR TAIBA + EMAAR AL DIWAN', stars: '4*', mealShort: 'LS', mealFull: 'Logement seul', single: 0, double: 16900, triple: 15900, quad: 14500, enf4_11: 12500, enf2_4: 9900, bebe: 3500 }], excursions: [], excursionForfaits: [], itinerary: [] },
    { id: 901, name: 'NORD & RIF 2026 04N — TANGER, CHEFCHAOUEN & TÉTOUAN', cat: 'Packs Nationaux', dest: 'NRD', durationNights: 4, priceNum: 1700, promo: 'National', departures: [{ depart: '19/07/2026', retour: '24/07/2026', nights: 4 }], hotels: [], nationalGroups: [{ id: 'NG-901-1', name: 'Départ Sud (Inzgane + Massira + Marrakech)', mode: 'Autocar 51 pl.', seatsLeft: 20, pickupCities: ['Agadir — Inzgane', 'Agadir — Massira', 'Marrakech — Gare'], priceDouble: 1700, priceSingle: 2300, priceChild: 1250 }], excursions: [], excursionForfaits: [], itinerary: [] },
    { id: 902, name: 'WEEK-END MERZOUGA, ERFOUD & RISSANI 02N', cat: 'Packs Nationaux', dest: 'MRZ', durationNights: 2, priceNum: 1150, promo: 'Sahara', departures: [{ depart: '22/01/2027', retour: '24/01/2027', nights: 2 }], hotels: [], nationalGroups: [{ id: 'NG-902-1', name: 'Départ Axe (Casa + Rabat)', mode: 'Autocar 51 pl.', seatsLeft: 18, pickupCities: ['Casablanca — Casa Voyageurs', 'Rabat — Ville'], priceDouble: 1150, priceSingle: 1550, priceChild: 890 }], excursions: [], excursionForfaits: [], itinerary: [] }
  ],
  visas: [
    { id: 'UAE-30J-GAR-AD', dest: 'UAE', country: 'EMIRATS ARABES UNIS', autoName: 'EMIRATS ARABES UNIS (UAE) — Tourisme 30 Jours Adulte (Avec garantie) · 30 Jours · Simple entrée', b2c: 1500, delay: '24h - 48h', centre: 'En ligne (Portail Officiel)', docs: ['Passeport (> 6 mois)', 'Photo fond blanc', "Billet d'avion A/R", "Réservation d'hôtel"] },
    { id: 'KSA-OMR-NUSUK', dest: 'KSA', country: 'ARABIE SAOUDITE', autoName: 'ARABIE SAOUDITE (KSA) — Visa Omra avec Hôtel Confirmé (Nusuk) · 90 Jours · Simple entrée', b2c: 2600, delay: '24h', centre: 'Plateforme Nusuk', docs: ['Copie claire passeport', 'Billets A/R', 'Réservation hôtel confirmée'] },
    { id: 'EGY-KD-CAI', dest: 'EGY', country: 'EGYPTE', autoName: 'EGYPTE (EGY) — Khitab Daman (Le Caire - Individuel) · 30 Jours · Simple entrée', b2c: 900, delay: '24h', centre: 'Ambassade / Consulat', docs: ['Passeport (> 6 mois)', 'Photo fond blanc'] }
  ],
  tracking: []
};

const I18N = {
  fr: {
    nav_home: 'Accueil', nav_packs: 'Voyages', nav_visas: 'Visas', nav_fit: 'Sur-Mesure', nav_track: 'Suivi & B2B', nav_blog: 'Guides', nav_contact: 'Contact',
    cta_quote: 'Demander un Devis', hero_cta1: 'Voir les voyages', hero_cta2: 'Catalogue Visas', nav_track_cta: 'Suivre mon dossier',
    from: 'À partir de', srch_dest: 'Destination / mot-clé', srch_cat: 'Catégorie', srch_budget: 'Budget max (DH)', srch_btn: 'Rechercher',
    f_all: 'Tous', f_intl: 'International', f_omra: 'Omra', f_nat: 'National Maroc',
    st1: 'Voyageurs accompagnés', st2: 'Voyages organisés', st3: 'Avis Google vérifiés', st4: 'Agadir & Casablanca',
    btn_prog: 'Programme & Tarifer', btn_visa: 'Demander ce Visa', btn_see_all: 'Voir tout →',
    ft_desc: 'Agence de voyages au Maroc : voyages organisés, Omra 1448H, circuits nationaux, sur-mesure et visas express.',
    ft_nav: 'Navigation', ft_legal: 'Informations Légales', ft_crm: 'Accès Espace CRM Équipe',
    lbl_name: 'Nom complet *', lbl_phone: 'Téléphone / WhatsApp *', lbl_dest: 'Destination *', lbl_pax: 'Voyageurs',
    lbl_dep: 'Départ souhaité', lbl_budget: 'Budget (DH)', lbl_svcs: 'Services', lbl_note: 'Précisions',
    fit_send: 'Envoyer ma demande', trk_ref: 'Réf. Dossier *', trk_tel: '4 derniers chiffres tél. *', trk_btn: 'Consulter mon dossier',
    b2b_ag: 'Nom de l’agence *', b2b_city: 'Ville *', b2b_role: 'Collaboration', b2b_send: 'Envoyer la demande B2B'
  },
  ar: {
    nav_home: 'الرئيسية', nav_packs: 'الرحلات', nav_visas: 'التأشيرات', nav_fit: 'حسب الطلب', nav_track: 'تتبع و B2B', nav_blog: 'دلائل السفر', nav_contact: 'اتصل بنا',
    cta_quote: 'اطلب عرض ثمن', hero_cta1: 'تصفح الرحلات', hero_cta2: 'أنواع التأشيرات', nav_track_cta: 'تتبع ملفي',
    from: 'ابتداءً من', srch_dest: 'الوجهة / كلمة البحث', srch_cat: 'الفئة', srch_budget: 'أقصى ميزانية (درهم)', srch_btn: 'بحث',
    f_all: 'الكل', f_intl: 'دولي', f_omra: 'العمرة', f_nat: 'داخلي المغرب',
    st1: 'مسافر رافقناهم', st2: 'رحلة منظمة', st3: 'تقييمات جوجل', st4: 'أكادير والدار البيضاء',
    btn_prog: 'البرنامج والثمن', btn_visa: 'طلب التأشيرة', btn_see_all: 'عرض الكل ←',
    ft_desc: 'وكالة أسفار بالمغرب متخصصة في الرحلات المنظمة والعمرة والسياحة الداخلية والتأشيرات السريعة.',
    ft_nav: 'صفحات الموقع', ft_legal: 'معلومات قانونية', ft_crm: 'دخول نظام CRM الفريق',
    lbl_name: 'الاسم الكامل *', lbl_phone: 'الهاتف / واتساب *', lbl_dest: 'الوجهة *', lbl_pax: 'عدد المسافرين',
    lbl_dep: 'تاريخ الذهاب', lbl_budget: 'الميزانية (درهم)', lbl_svcs: 'الخدمات المطلوبة', lbl_note: 'تفاصيل إضافية',
    fit_send: 'إرسال الطلب', trk_ref: 'رقم الملف *', trk_tel: 'آخر 4 أرقام *', trk_btn: 'البحث عن ملفي',
    b2b_ag: 'اسم الوكالة *', b2b_city: 'المدينة *', b2b_role: 'نوع الشراكة', b2b_send: 'إرسال طلب الشراكة'
  },
  en: {
    nav_home: 'Home', nav_packs: 'Tours', nav_visas: 'Visas', nav_fit: 'Tailor-Made', nav_track: 'Track & B2B', nav_blog: 'Guides', nav_contact: 'Contact',
    cta_quote: 'Request a Quote', hero_cta1: 'Explore Tours', hero_cta2: 'Visa Catalog', nav_track_cta: 'Track Booking',
    from: 'From', srch_dest: 'Destination / keyword', srch_cat: 'Category', srch_budget: 'Max budget (MAD)', srch_btn: 'Search',
    f_all: 'All', f_intl: 'International', f_omra: 'Umrah', f_nat: 'Morocco Domestic',
    st1: 'Travelers Assisted', st2: 'Organized Trips', st3: 'Google Reviews', st4: 'Agadir & Casablanca',
    btn_prog: 'Details & Pricing', btn_visa: 'Request Visa', btn_see_all: 'View all →',
    ft_desc: 'Moroccan travel agency specializing in organized tours, Umrah 1448H, domestic Morocco circuits, and express visas.',
    ft_nav: 'Pages', ft_legal: 'Legal Information', ft_crm: 'Team CRM Portal',
    lbl_name: 'Full Name *', lbl_phone: 'Phone / WhatsApp *', lbl_dest: 'Destination *', lbl_pax: 'Travelers',
    lbl_dep: 'Preferred Departure', lbl_budget: 'Budget (MAD)', lbl_svcs: 'Services', lbl_note: 'Details',
    fit_send: 'Submit Request', trk_ref: 'Booking Ref. *', trk_tel: 'Last 4 phone digits *', trk_btn: 'Check Status',
    b2b_ag: 'Agency Name *', b2b_city: 'City *', b2b_role: 'Partnership Type', b2b_send: 'Send B2B Application'
  }
};

let siteData = FALLBACK_DATA;
let currentLang = localStorage.getItem(SITE_LANG_KEY) || 'fr';
if (!I18N[currentLang]) currentLang = 'fr';
let simState = null;
let currentShareUrl = '';
let _activePage = 'home';

function fmtDH(n) { return (Math.round(Number(n) || 0)).toLocaleString('fr-FR') + ' DH'; }
function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function showSiteToast(msg) {
  const el = document.getElementById('siteToast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

function pickPackImage(p) {
  if (p.siteImage) return p.siteImage.startsWith('./') ? p.siteImage : ('./' + p.siteImage);
  const t = ((p.cat || '') + ' ' + (p.dest || '') + ' ' + (p.name || '')).toUpperCase();
  if (t.includes('OMR') || t.includes('OMRA') || t.includes('HAJJ')) return './assets/site/hero_omra.jpg';
  if (t.includes('DXB') || t.includes('DUBAI')) return './assets/site/hero_dubai.jpg';
  if (t.includes('TUN') || t.includes('SOUSSE') || t.includes('HAMMAMET')) return './assets/site/hero_tunisie.jpg';
  if (t.includes('KLB') || t.includes('KUL') || t.includes('MALAISIE') || t.includes('BALI') || t.includes('THAI') || t.includes('ASIE')) return './assets/site/hero_asie.jpg';
  if (t.includes('EGY') || t.includes('CAIRE') || t.includes('SHARM')) return './assets/site/hero_egypte.jpg';
  if (t.includes('MRZ') || t.includes('MERZOUGA') || t.includes('SAHARA') || t.includes('DAK')) return './assets/site/hero_merzouga.jpg';
  if (t.includes('NATIONAUX') || t.includes('NRD') || t.includes('MAROC') || t.includes('CHEFCHAOUEN')) return './assets/site/hero_maroc.jpg';
  return './assets/site/hero_istanbul.jpg';
}

function loadSyncedData() {
  try {
    const raw = localStorage.getItem(PUBLIC_SITE_SYNC_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.packs) && parsed.packs.length) {
        siteData = { ...FALLBACK_DATA, ...parsed };
        const stEl = document.getElementById('syncStatusText');
        if (stEl) stEl.textContent = 'Sync Live · ' + (parsed.syncedLabel || 'CRM');
        return;
      }
    }
  } catch (e) {}
  siteData = FALLBACK_DATA;
  const stEl = document.getElementById('syncStatusText');
  if (stEl) stEl.textContent = 'Catalogue prêt';
}

function mountSiteChrome(activePage) {
  _activePage = activePage;
  const navItems = [
    { key: 'home', href: './site.html', i18n: 'nav_home', lbl: 'Accueil' },
    { key: 'voyages', href: './voyages.html', i18n: 'nav_packs', lbl: 'Voyages' },
    { key: 'visas', href: './visas.html', i18n: 'nav_visas', lbl: 'Visas' },
    { key: 'sur-mesure', href: './sur-mesure.html', i18n: 'nav_fit', lbl: 'Sur-Mesure' },
    { key: 'suivi', href: './suivi.html', i18n: 'nav_track', lbl: 'Suivi & B2B' },
    { key: 'guides', href: './guides.html', i18n: 'nav_blog', lbl: 'Guides' },
    { key: 'contact', href: './contact.html', i18n: 'nav_contact', lbl: 'Contact' },
  ];
  const linksHtml = navItems.map(n => `<a href="${n.href}" class="${n.key===activePage?'active':''}" data-i18n="${n.i18n}">${n.lbl}</a>`).join('');

  const topHtml = `
    <div class="utility-bar">
      <div class="container utility-inner">
        <div class="utility-group">
          <strong>Agadir &amp; Casablanca</strong>
          <span>0661 90 54 96 · 0600 90 01 01</span>
          <span>b2b@travelino.ma</span>
        </div>
        <div class="utility-group">
          <span class="utility-pill"><span class="sync-dot"></span> <span id="syncStatusText">Sync CRM</span></span>
          <div class="lang-group">
            <button type="button" class="lang-btn" data-lang="fr" onclick="setLang('fr')">FR</button>
            <button type="button" class="lang-btn" data-lang="ar" onclick="setLang('ar')">العربية</button>
            <button type="button" class="lang-btn" data-lang="en" onclick="setLang('en')">EN</button>
          </div>
        </div>
      </div>
    </div>
    <header class="site-header">
      <div class="container nav-inner">
        <a href="./site.html" class="brand"><span class="brand-mark">TL</span><span>Travelino</span></a>
        <nav class="nav-links" aria-label="Navigation principale">${linksHtml}</nav>
        <div class="nav-actions">
          <a href="./sur-mesure.html" class="btn btn-primary btn-sm" data-i18n="cta_quote">Demander un Devis</a>
          <button type="button" class="mobile-toggle" onclick="document.getElementById('mobileDrawer').classList.toggle('open')" aria-label="Menu">☰</button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobileDrawer">${linksHtml}</div>
    </header>`;

  const botHtml = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="brand-mark" style="background:#fff;color:var(--navy)">TL</span><strong style="color:#fff;font-size:19px">Travelino</strong></div>
            <p style="font-size:12.5px" data-i18n="ft_desc">Agence de voyages au Maroc : voyages organisés, Omra 1448H, circuits nationaux, sur-mesure et visas express.</p>
          </div>
          <div>
            <div class="footer-title" data-i18n="ft_nav">Navigation</div>
            <ul class="footer-links">${navItems.slice(1).map(n => `<li><a href="${n.href}" data-i18n="${n.i18n}">${n.lbl}</a></li>`).join('')}</ul>
          </div>
          <div>
            <div class="footer-title">WhatsApp</div>
            <ul class="footer-links">
              <li><a href="https://wa.me/212661905496" target="_blank" rel="noopener">+212 661 90 54 96</a></li>
              <li><a href="https://wa.me/212661537678" target="_blank" rel="noopener">+212 661 53 76 78</a></li>
              <li><a href="https://wa.me/212661433585" target="_blank" rel="noopener">+212 661 43 35 85</a></li>
              <li><a href="https://wa.me/212600900101" target="_blank" rel="noopener">+212 600 90 01 01</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-title" data-i18n="ft_legal">Informations Légales</div>
            <ul class="footer-links" style="font-size:12px">
              <li>STE AGENCE TRAVELINO S.A.R.L</li>
              <li>RC : 59811 · IF : 65971133</li>
              <li>ICE : 003502262000055</li>
              <li>contact@travelino.ma</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Agence Travelino · Agadir &amp; Casablanca</span>
          <a href="./index.html" style="opacity:0.8; font-weight:700; text-decoration:underline;" data-i18n="ft_crm">Accès Espace CRM Équipe</a>
        </div>
      </div>
    </footer>
    <div class="modal-backdrop" id="siteModal" onclick="if(event.target===this) closeSiteModal()">
      <div class="modal-box">
        <div class="modal-head">
          <strong id="siteModalTitle" style="color:var(--navy); font-size:15.5px">Détails</strong>
          <div style="display:flex; gap:8px; align-items:center">
            <button type="button" id="siteModalShareBtn" class="btn btn-ghost btn-sm" style="display:none" onclick="copyShareLink()">Copier le lien</button>
            <button type="button" class="close-btn" onclick="closeSiteModal()" aria-label="Fermer">×</button>
          </div>
        </div>
        <div class="modal-body" id="siteModalBody"></div>
      </div>
    </div>
    <div class="wa-panel" id="waPanel">
      <strong style="font-size:13px; color:var(--navy)">WhatsApp Travelino</strong>
      <a class="wa-link" href="https://wa.me/212661905496" target="_blank" rel="noopener"><span>Agadir — Ligne 1</span><span>0661 90 54 96</span></a>
      <a class="wa-link" href="https://wa.me/212661537678" target="_blank" rel="noopener"><span>Agadir — Ligne 2</span><span>0661 53 76 78</span></a>
      <a class="wa-link" href="https://wa.me/212661433585" target="_blank" rel="noopener"><span>Casablanca</span><span>0661 43 35 85</span></a>
      <a class="wa-link" href="https://wa.me/212600900101" target="_blank" rel="noopener"><span>B2B &amp; Direction</span><span>0600 90 01 01</span></a>
    </div>
    <button type="button" class="wa-fab" onclick="document.getElementById('waPanel').classList.toggle('open')" title="WhatsApp">WA</button>
    <div class="toast" id="siteToast"></div>`;

  const topMount = document.getElementById('siteChromeTop');
  const botMount = document.getElementById('siteChromeBottom');
  if (topMount) topMount.innerHTML = topHtml;
  if (botMount) botMount.innerHTML = botHtml;

  loadSyncedData();
  setLang(currentLang, true);
  window.addEventListener('storage', (e) => {
    if (e.key === PUBLIC_SITE_SYNC_KEY) {
      loadSyncedData();
      if (typeof window._onSiteDataRefresh === 'function') window._onSiteDataRefresh();
    }
  });
}

function setLang(lang, silent) {
  currentLang = I18N[lang] ? lang : 'fr';
  localStorage.setItem(SITE_LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === currentLang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
  });
  if (!silent && typeof window._onSiteDataRefresh === 'function') window._onSiteDataRefresh();
}

function renderPackCardHtml(p) {
  const dep0 = p.departures?.[0]?.depart || '';
  const catShort = p.cat === 'Packs Nationaux' ? 'National · Maroc' : (p.cat === 'Packs Omra / Hajj' ? 'Omra' : p.dest);
  const infoTags = [];
  if (p.hotels?.length) infoTags.push(`${p.hotels.length} hôtel(s) · ${p.hotels[0].mealShort || 'PDJ'}`);
  if (p.nationalGroups?.length) infoTags.push(`${p.nationalGroups.length} départ(s) bus`);
  if (dep0) infoTags.push(dep0);
  const idArg = JSON.stringify(p.id).replace(/"/g, '&quot;');
  return `
    <article class="pack-card" data-pack-id="${esc(p.id)}">
      <div class="pack-media">
        <img src="${esc(pickPackImage(p))}" alt="${esc(p.name)}" />
        <div class="pack-badges"><span class="badge-white">${esc(catShort)}</span><span class="badge-cyan">${p.durationNights || 7} nuits</span></div>
        ${p.promo ? `<span class="badge-promo">${esc(p.promo)}</span>` : ''}
      </div>
      <div class="pack-body">
        <h3 class="pack-title">${esc(p.name)}</h3>
        <div class="pack-tags">${infoTags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="pack-foot">
          <div><div class="pack-price-lbl">${I18N[currentLang].from}</div><div class="pack-price">${p.priceNum ? fmtDH(p.priceNum) : 'Sur devis'}</div></div>
          <button type="button" class="btn btn-primary btn-sm" onclick="openPackSimulator(${idArg})">${I18N[currentLang].btn_prog}</button>
        </div>
      </div>
    </article>`;
}

function renderVisaCardHtml(v) {
  return `
    <article class="visa-card" data-visa-id="${esc(v.id)}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px"><span class="visa-country">${esc(v.country)}</span><span class="tag">${esc(v.delay || '3-5j')}</span></div>
      <div class="visa-name">${esc(v.autoName || v.type)}</div>
      <div style="font-size:11.5px; color:var(--subtle)">Centre : ${esc(v.centre || 'En ligne')}</div>
      <ul class="visa-docs">${(v.docs || []).slice(0, 4).map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      <div style="margin-top:auto; padding-top:11px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <strong style="font-size:17px; color:var(--navy)">${v.b2c ? fmtDH(v.b2c) : 'Sur devis'}</strong>
        <button type="button" class="btn btn-navy btn-sm" onclick="openVisaModal('${esc(v.id)}')">${I18N[currentLang].btn_visa}</button>
      </div>
    </article>`;
}

function openSiteModal(title, html) {
  document.getElementById('siteModalTitle').textContent = title;
  document.getElementById('siteModalBody').innerHTML = html;
  document.getElementById('siteModal').classList.add('open');
}
function closeSiteModal() { document.getElementById('siteModal')?.classList.remove('open'); }
function copyShareLink() {
  if (!currentShareUrl) return;
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(currentShareUrl).then(() => showSiteToast('Lien direct copié !')).catch(() => showSiteToast(currentShareUrl));
  else showSiteToast(currentShareUrl);
}

function pushLeadToCrm(lead) {
  let queue = [];
  try { queue = JSON.parse(localStorage.getItem(PUBLIC_SITE_LEADS_KEY) || '[]'); } catch(e) {}
  if (!Array.isArray(queue)) queue = [];
  const now = new Date();
  const dt = `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const record = { id: 'WEB-' + Date.now().toString().slice(-6), date: dt, imported: false, ...lead };
  queue.unshift(record);
  localStorage.setItem(PUBLIC_SITE_LEADS_KEY, JSON.stringify(queue));
  const wh = siteData?.siteConfig?.webhookUrl;
  if (wh && /^https?:\/\//i.test(wh)) {
    try { fetch(wh, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) }).catch(() => {}); } catch (e) {}
  }
  showSiteToast('Demande transmise avec succès à Agence Travelino !');
}

function openPackSimulator(packId) {
  const p = (siteData.packs || []).find(x => String(x.id) === String(packId));
  if (!p) return;
  const baseUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, 'voyages.html');
  currentShareUrl = `${baseUrl}?pack=${encodeURIComponent(p.id)}`;
  document.getElementById('siteModalShareBtn').style.display = 'inline-flex';
  simState = {
    pack: p, depart: p.departures?.[0]?.depart || '', hotelIdx: 0, roomType: 'DOUBLE',
    groupIdx: 0, pickup: p.nationalGroups?.[0]?.pickupCities?.[0] || '',
    adults: 2, enf411: 0, enf24: 0, bebes: 0, excs: [], forfaits: []
  };
  renderPackSimulator();
}

function computeSimDetails() {
  const s = simState; const p = s.pack;
  let ad = p.priceNum || 0, c1 = Math.round(ad * 0.75), c2 = Math.round(ad * 0.45), bb = 0;
  if (p.hotels && p.hotels[s.hotelIdx]) {
    const h = p.hotels[s.hotelIdx];
    if (s.roomType === 'SINGLE' && h.single > 0) ad = h.single;
    else if (s.roomType === 'TRIPLE' && h.triple > 0) ad = h.triple;
    else if (s.roomType === 'QUAD' && h.quad > 0) ad = h.quad;
    else ad = h.double || h.single || ad;
    c1 = h.enf4_11 || Math.round(ad * 0.75);
    c2 = h.enf2_4 || Math.round(ad * 0.45);
    bb = h.bebe || 0;
  } else if (p.nationalGroups && p.nationalGroups[s.groupIdx]) {
    const g = p.nationalGroups[s.groupIdx];
    ad = (s.roomType === 'SINGLE' && g.priceSingle > 0) ? g.priceSingle : (g.priceDouble || ad);
    c1 = g.priceChild || Math.round(ad * 0.75);
    c2 = Math.round(c1 * 0.6); bb = 0;
  }
  let billedAdults = s.adults, billedC1 = s.enf411, billedC2 = s.enf24, promotedNote = '';
  if (s.roomType === 'DOUBLE' && s.adults === 1 && (s.enf411 > 0 || s.enf24 > 0)) {
    billedAdults = 2;
    if (s.enf411 > 0) billedC1 -= 1; else billedC2 -= 1;
    promotedNote = currentLang === 'ar'
      ? 'قاعدة الغرفة الثنائية: الطفل الأول يحسب بتعريفة البالغ لإكمال السرير الثاني.'
      : 'Règle chambre DOUBLE : 1er enfant au tarif adulte pour compléter le 2e lit.';
  }
  const payingPax = s.adults + s.enf411;
  const excSum = s.excs.reduce((a, ei) => a + (Number(p.excursions?.[ei]?.price) || 0), 0) * payingPax;
  const ffSum = s.forfaits.reduce((a, fi) => a + (Number(p.excursionForfaits?.[fi]?.price) || 0), 0) * payingPax;
  const total = (billedAdults * ad) + (billedC1 * c1) + (billedC2 * c2) + (s.bebes * bb) + excSum + ffSum;
  return { total, ad, promotedNote, payingPax };
}

function renderPackSimulator() {
  const s = simState; const p = s.pack;
  const d = computeSimDetails();
  const chosenLbl = p.hotels?.[s.hotelIdx]?.name || p.nationalGroups?.[s.groupIdx]?.name || p.name;
  const waTxt = encodeURIComponent(`Salam Agence Travelino, je souhaite réserver : ${p.name} (${s.depart}), ${chosenLbl}, Chambre ${s.roomType}, ${s.adults} adl + ${s.enf411} enf. Estimation : ${fmtDH(d.total)}.`);
  openSiteModal(p.name, `
    <div class="sim-grid">
      <div style="display:flex; flex-direction:column; gap:14px">
        <img src="${esc(pickPackImage(p))}" alt="${esc(p.name)}" style="width:100%; height:180px; object-fit:cover; border-radius:15px" />
        ${p.departures?.length ? `<div class="field"><label>Date de départ</label><select onchange="simState.depart=this.value; renderPackSimulator()">${p.departures.map(dp => `<option value="${esc(dp.depart)}" ${s.depart===dp.depart?'selected':''}>${esc(dp.depart)} → ${esc(dp.retour || '')} (${dp.nights} nuits)</option>`).join('')}</select></div>` : ''}
        <div class="field">
          <label>Type de chambre</label>
          <div class="check-pills">${['SINGLE','DOUBLE','TRIPLE','QUAD'].map(rt => `<button type="button" class="chip ${s.roomType===rt?'active':''}" onclick="simState.roomType='${rt}'; renderPackSimulator()">${rt}</button>`).join('')}</div>
        </div>
        ${p.hotels?.length ? `<div><strong style="font-size:12px; color:var(--navy); display:block; margin-bottom:6px">Hôtel</strong>${p.hotels.map((h, i) => `<div class="hotel-opt ${s.hotelIdx===i?'active':''}" onclick="simState.hotelIdx=${i}; renderPackSimulator()"><div><strong>${esc(h.name)} ${esc(h.stars)}</strong><div style="font-size:11px; color:var(--muted)">Régime : ${esc(h.mealShort)} (${esc(h.mealFull)})</div></div><strong style="color:var(--navy)">${fmtDH(h.double)}</strong></div>`).join('')}</div>` : ''}
        ${p.nationalGroups?.length ? `<div><strong style="font-size:12px; color:var(--navy); display:block; margin-bottom:6px">Groupe de départ</strong>${p.nationalGroups.map((g, i) => `<div class="hotel-opt ${s.groupIdx===i?'active':''}" onclick="simState.groupIdx=${i}; simState.pickup='${esc(g.pickupCities?.[0]||'')}' ; renderPackSimulator()"><div><strong>${esc(g.name)}</strong><div style="font-size:11px; color:var(--muted)">${esc(g.mode)} · ${g.seatsLeft} pl.</div></div><strong style="color:var(--navy)">${fmtDH(g.priceDouble)}</strong></div>`).join('')}${p.nationalGroups[s.groupIdx]?.pickupCities?.length ? `<div class="field"><label>Point de ramassage</label><select onchange="simState.pickup=this.value">${p.nationalGroups[s.groupIdx].pickupCities.map(pt => `<option ${s.pickup===pt?'selected':''}>${esc(pt)}</option>`).join('')}</select></div>` : ''}</div>` : ''}
        ${p.excursionForfaits?.length ? `<div><strong style="font-size:12px; color:var(--navy); display:block; margin-bottom:6px">Forfaits Excursions</strong><div class="check-pills">${p.excursionForfaits.map((ff, i) => `<label class="check-pill"><input type="checkbox" ${s.forfaits.includes(i)?'checked':''} onchange="if(this.checked){simState.forfaits.push(${i});}else{simState.forfaits=simState.forfaits.filter(x=>x!==${i});} renderPackSimulator()" /> ${esc(ff.title)} (+${fmtDH(ff.price)})</label>`).join('')}</div></div>` : ''}
        ${p.excursions?.length ? `<div><strong style="font-size:12px; color:var(--navy); display:block; margin-bottom:6px">Excursions optionnelles</strong><div class="check-pills">${p.excursions.map((ex, i) => `<label class="check-pill"><input type="checkbox" ${s.excs.includes(i)?'checked':''} onchange="if(this.checked){simState.excs.push(${i});}else{simState.excs=simState.excs.filter(x=>x!==${i});} renderPackSimulator()" /> ${esc(ex.name)} (+${fmtDH(ex.price)})</label>`).join('')}</div></div>` : ''}
        ${p.itinerary?.length ? `<div><strong style="font-size:12px; color:var(--navy); display:block; margin-bottom:6px">${currentLang==='ar'?'البرنامج اليومي':'Programme'}</strong>${p.itinerary.map(it => `<div class="itin-day"><strong style="font-size:12px; color:var(--navy)">${esc(it.day)} — ${esc(currentLang==='ar' && it.titleAr ? it.titleAr : it.title)}</strong><div style="font-size:12px; color:var(--muted)">${esc(currentLang==='ar' && it.descAr ? it.descAr : it.desc)}</div></div>`).join('')}</div>` : ''}
      </div>
      <div>
        <div class="total-box">
          <div style="font-size:10.5px; text-transform:uppercase; color:#CBD5E1">Estimation totale (${s.adults + s.enf411 + s.enf24 + s.bebes} pax · ${s.roomType})</div>
          <div class="total-val">${fmtDH(d.total)}</div>
          <div style="font-size:11.5px; color:#E2E8F0; margin-top:3px">${esc(chosenLbl)}</div>
        </div>
        ${d.promotedNote ? `<div class="rule-note">${esc(d.promotedNote)}</div>` : ''}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px">
          <div class="field"><label>Adultes</label><input type="number" min="1" value="${s.adults}" onchange="simState.adults=Math.max(1,Number(this.value)||1); renderPackSimulator()" /></div>
          <div class="field"><label>Enfants 4-11</label><input type="number" min="0" value="${s.enf411}" onchange="simState.enf411=Math.max(0,Number(this.value)||0); renderPackSimulator()" /></div>
          <div class="field"><label>Enfants 2-4</label><input type="number" min="0" value="${s.enf24}" onchange="simState.enf24=Math.max(0,Number(this.value)||0); renderPackSimulator()" /></div>
          <div class="field"><label>Bébés 0-2</label><input type="number" min="0" value="${s.bebes}" onchange="simState.bebes=Math.max(0,Number(this.value)||0); renderPackSimulator()" /></div>
        </div>
        <form onsubmit="submitPackLead(event)" style="display:flex; flex-direction:column; gap:9px; padding-top:11px; border-top:1px solid var(--line)">
          <strong style="font-size:13px; color:var(--navy)">Pré-réserver / Devis</strong>
          <div class="field"><label>Nom complet *</label><input id="simName" required /></div>
          <div class="field"><label>Téléphone / WhatsApp *</label><input id="simPhone" required placeholder="+212 6..." /></div>
          <div class="field"><label>Email</label><input id="simEmail" type="email" /></div>
          <button type="submit" class="btn btn-primary">Confirmer ma demande</button>
          <a class="btn btn-wa" href="https://wa.me/212661905496?text=${waTxt}" target="_blank" rel="noopener">WhatsApp Direct</a>
        </form>
      </div>
    </div>`);
}

function submitPackLead(e) {
  e.preventDefault();
  const s = simState; const p = s.pack; const d = computeSimDetails();
  pushLeadToCrm({
    name: document.getElementById('simName').value.trim(), phone: document.getElementById('simPhone').value.trim(),
    email: document.getElementById('simEmail').value.trim(),
    serviceType: p.cat === 'Packs Nationaux' ? 'Pack National' : 'Pack Voyage',
    sourcePage: `${_activePage}.html / Simulateur`, offer: p.name, depart: s.depart,
    hotel: p.hotels?.[s.hotelIdx]?.name || p.nationalGroups?.[s.groupIdx]?.name || '',
    adults: s.adults, enf411: s.enf411, enf24: s.enf24, bebes: s.bebes,
    pax: s.adults + s.enf411 + s.enf24 + s.bebes, budgetEstime: d.total,
    note: `Simulateur Site (${s.roomType}) ${s.pickup ? '· Ramassage: ' + s.pickup : ''} · Estimation: ${fmtDH(d.total)}`
  });
  closeSiteModal();
}

function openVisaModal(visaId) {
  const v = (siteData.visas || []).find(x => x.id === visaId); if (!v) return;
  const baseUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, 'visas.html');
  currentShareUrl = `${baseUrl}?visa=${encodeURIComponent(v.id)}`;
  document.getElementById('siteModalShareBtn').style.display = 'inline-flex';
  openSiteModal(`Demande de Visa — ${v.country}`, `
    <form onsubmit="submitVisaLead(event, '${esc(v.id)}')" style="display:flex; flex-direction:column; gap:11px">
      <div style="padding:12px; border-radius:12px; background:#F0F9FF; border:1px solid #BAE6FD;">
        <strong style="color:var(--navy)">${esc(v.autoName || v.type)}</strong>
        <div style="font-size:12px; color:var(--muted); margin-top:3px">Délai : ${esc(v.delay)} · Tarif : <strong>${fmtDH(v.b2c)}</strong></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px">
        <div class="field"><label>Nom complet *</label><input id="vzName" required /></div>
        <div class="field"><label>Téléphone / WhatsApp *</label><input id="vzPhone" required placeholder="+212 6..." /></div>
        <div class="field"><label>Nombre de demandeurs</label><input id="vzPax" type="number" min="1" value="1" /></div>
        <div class="field"><label>Date de voyage</label><input id="vzDate" type="date" /></div>
      </div>
      <div class="field"><label>Joindre passeport / photo (optionnel — nom enregistré pour suivi)</label><input id="vzFile" type="file" accept="image/*,.pdf" /></div>
      <div class="field"><label>Remarques</label><textarea id="vzNote" rows="2"></textarea></div>
      <button type="submit" class="btn btn-primary">Envoyer ma demande de visa</button>
    </form>`);
}

function submitVisaLead(e, visaId) {
  e.preventDefault();
  const v = (siteData.visas || []).find(x => x.id === visaId);
  const pax = Number(document.getElementById('vzPax').value) || 1;
  const fileEl = document.getElementById('vzFile');
  const fileName = fileEl?.files?.[0]?.name || '';
  pushLeadToCrm({
    name: document.getElementById('vzName').value.trim(), phone: document.getElementById('vzPhone').value.trim(),
    serviceType: 'Visa', sourcePage: `${_activePage}.html / Visas`, offer: v ? (v.autoName || v.type) : visaId,
    depart: document.getElementById('vzDate').value || '', pax, adults: pax,
    budgetEstime: (Number(v?.b2c) || 0) * pax,
    note: `${fileName ? 'Pièce jointe: ' + fileName + ' · ' : ''}${document.getElementById('vzNote').value.trim()}`
  });
  closeSiteModal();
}

function openBlogModal(idx) {
  const posts = siteData.blogPosts?.length ? siteData.blogPosts : FALLBACK_DATA.blogPosts;
  const bp = posts[idx]; if (!bp) return;
  currentShareUrl = ''; document.getElementById('siteModalShareBtn').style.display = 'none';
  openSiteModal(bp.tag, `<div style="display:flex; flex-direction:column; gap:14px"><img src="${esc(bp.img)}" style="width:100%; height:240px; object-fit:cover; border-radius:16px" /><h2 style="color:var(--navy)">${esc(bp.title)}</h2><p style="color:var(--muted); font-size:14.5px; line-height:1.7">${esc(bp.summary)}</p><div style="display:flex; gap:10px; flex-wrap:wrap"><a href="./voyages.html" class="btn btn-primary">Voir nos voyages</a><a href="./visas.html" class="btn btn-navy">Catalogue Visas</a><a href="https://wa.me/212661905496" target="_blank" rel="noopener" class="btn btn-wa">Question WhatsApp</a></div></div>`);
}

function submitFitLead(e) {
  e.preventDefault();
  const svcs = Array.from(document.querySelectorAll('input[name="fitSvc"]:checked')).map(x => x.value).join(', ');
  const pax = Number(document.getElementById('fitPax').value) || 1;
  pushLeadToCrm({
    name: document.getElementById('fitName').value.trim(), phone: document.getElementById('fitPhone').value.trim(),
    serviceType: 'Sur-Mesure (FIT)', sourcePage: 'sur-mesure.html',
    offer: 'Sur-Mesure — ' + document.getElementById('fitDest').value.trim(),
    depart: document.getElementById('fitDepart').value || '', pax, adults: pax,
    budgetEstime: Number(document.getElementById('fitBudget').value) || 0,
    note: `Services: ${svcs} · ${document.getElementById('fitNote').value.trim()}`
  });
  e.target.reset();
}

function submitB2bLead(e) {
  e.preventDefault();
  const ag = document.getElementById('b2bAgency').value.trim();
  const ice = document.getElementById('b2bIce').value.trim();
  const city = document.getElementById('b2bCity').value.trim();
  const role = document.getElementById('b2bRole').value;
  pushLeadToCrm({
    name: ag.toUpperCase(), phone: document.getElementById('b2bPhone').value.trim(),
    email: document.getElementById('b2bEmail').value.trim(),
    serviceType: 'Partenaire B2B', sourcePage: 'suivi.html / B2B',
    offer: `Demande Partenaire (${role}) — ${city}`, pax: 1, adults: 1, budgetEstime: 0,
    note: `ICE: ${ice} · Ville: ${city} · Collaboration: ${role}`
  });
  e.target.reset();
}

function submitContactLead(e) {
  e.preventDefault();
  pushLeadToCrm({
    name: document.getElementById('cntName').value.trim(), phone: document.getElementById('cntPhone').value.trim(),
    serviceType: 'Contact', sourcePage: 'contact.html',
    offer: document.getElementById('cntAgency').value + ' — ' + document.getElementById('cntSubject').value.trim(),
    pax: 1, adults: 1, budgetEstime: 0,
    note: document.getElementById('cntMsg').value.trim()
  });
  e.target.reset();
}

function lookupReservation(e) {
  e.preventDefault();
  const ref = document.getElementById('trkRef').value.trim().toUpperCase();
  const last4 = document.getElementById('trkTel').value.replace(/[^0-9]/g, '').slice(-4);
  const list = siteData.tracking || [];
  const found = list.find(x => String(x.id || '').toUpperCase() === ref && (!x.phoneLast4 || x.phoneLast4 === last4));
  const out = document.getElementById('trkOutput');
  if (!found) {
    out.innerHTML = `<div class="track-result" style="background:#FFF1F2; border-color:#FECDD3; color:#9F1239"><strong>Dossier introuvable.</strong> Vérifiez votre référence et les 4 derniers chiffres du téléphone (ou contactez WhatsApp).</div>`;
    return;
  }
  out.innerHTML = `<div class="track-result">
    <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap"><strong style="color:var(--navy)">${esc(found.id)} · ${esc(found.clientMasked)}</strong><span class="badge-cyan">${esc(found.status)}</span></div>
    <div style="margin-top:6px; font-weight:700">${esc(found.pack)}</div>
    <div style="color:var(--muted); margin-top:4px">Départ : <strong>${esc(found.depart)}</strong> · ${found.pax} pax · Paiement : <strong>${esc(found.payLabel)}</strong> · Documents : <strong>${found.docsReady ? 'Prêts' : 'En préparation'}</strong></div>
  </div>`;
}
