/* Shared Travelino Public Site Engine (Multi-Page, CRM-Synced, FR/AR/EN) */
const PUBLIC_SITE_SYNC_KEY = 'travelino_public_site_sync_v1';
const PUBLIC_SITE_LEADS_KEY = 'travelino_site_leads_queue_v1';
const SITE_LANG_KEY = 'travelino_site_lang_v1';

const FALLBACK_DATA = {
  syncedLabel: 'Catalogue officiel',
  stats: { travelers: '2 999+', trips: '208+', rating: '4.9 / 5', cities: '2 VILLES' },
  heroSlides: [
    { label: 'Istanbul RAM', img: './assets/site/places/istanbul2.jpg', poster: './assets/site/real/ist_poster.jpg', eyebrow: 'TURQUIE · BEST-SELLER', title: 'Istanbul — 8 Jours / 7 Nuits avec Royal Air Maroc', sub: 'Vol direct Casablanca, bagages complets, excursions incluses et hôtels 3★ & 4★.', price: '8 090 DH', meta: 'par personne · Départs confirmés' },
    { label: 'Dubaï RAM', img: './assets/site/places/dubai.jpg', poster: './assets/site/real/dxb_poster.jpg', eyebrow: 'ÉMIRATS · VISA INCLUS', title: 'Dubaï — Luxe, Marina & Safari Désert BBQ', sub: 'Vols directs, visa Émirats inclus, City Tour et hébergements sélectionnés.', price: '10 900 DH', meta: 'par personne · Visa inclus' },
    { label: 'Omra 1448H', img: './assets/site/hero_omra.jpg', poster: './assets/site/real/omr_poster.jpg', eyebrow: 'OMRA CHAÂBANE & RAMADAN', title: 'Omra 1448H — Départs directs Casablanca', sub: 'Saudia, Flynas et Royal Air Maroc · Hôtels proches des deux Lieux Saints.', price: '14 500 DH', meta: 'par personne · Accompagnement complet' },
    { label: 'Tunisie Sousse', img: './assets/site/hero_tunisie.jpg', poster: './assets/site/real/tun_poster.jpg', eyebrow: 'TUNISIE · DEMI-PENSION', title: 'Tunisie Sousse — 8 Jours / 7 Nuits avec Nouvelair', sub: 'Départ Rabat-Salé, demi-pension incluse et hôtels en bord de mer.', price: '6 890 DH', meta: 'par personne · Vols A/R inclus' },
    { label: 'National Maroc', img: './assets/site/places/merzouga.jpg', poster: './assets/site/real/mrz_poster.jpg', eyebrow: 'CIRCUITS NATIONAUX MAROC', title: 'Nord, Rif & Merzouga — Multi-départs Maroc', sub: 'Ramassage Agadir, Inzgane, Massira, Marrakech, Casa, Rabat, Fès & Meknès.', price: '1 150 DH', meta: 'par personne · CIN uniquement' }
  ],
  reviews: [
    { initials: 'AC', name: 'Amine Chraibi', branch: 'Agence Agadir', trip: 'Omra + Dubaï', text: 'Le combiné Omra + Dubaï était tout simplement parfait. Transferts ponctuels et accompagnement chaleureux.' },
    { initials: 'NB', name: 'Nadia Berrada', branch: 'Agence Casablanca', trip: 'Tunisie Sousse', text: 'Super vacances en famille à Sousse ! Le calcul tarif famille était très clair dès la réservation.' },
    { initials: 'OI', name: 'Omar Idrissi', branch: 'Agence Agadir', trip: 'Omra + Istanbul', text: 'Deux destinations en un seul voyage sans stress. Équipe professionnelle, honnête et transparente.' },
    { initials: 'FM', name: 'Fatima Zahra M.', branch: 'Agence Agadir', trip: 'Istanbul RAM', text: 'Troisième voyage avec Travelino et toujours la même qualité de service et de suivi.' }
  ],
  blogPosts: [
    { id: 'BLG-1', tag: 'Guide Turquie', img: './assets/site/places/istanbul2.jpg', title: 'Première fois à Istanbul : 5 quartiers incontournables & budget', summary: 'Sultanahmet, Balat, Taksim, Ortaköy et Kadıköy : optimiser vos 7 nuits et vos excursions.' },
    { id: 'BLG-2', tag: 'Omra 1448H', img: './assets/site/hero_omra.jpg', title: 'Préparer sa Omra sereinement : visa Nusuk & choix hôtels', summary: 'Documents, bagages, distance du Haram et conseils pratiques pour le départ de Casablanca.' },
    { id: 'BLG-3', tag: 'Dubaï Express', img: './assets/site/places/dubai.jpg', title: 'Visa Émirats & Safari Désert : guide pratique 2027', summary: 'Délais 48-72h, garanties et activités idéales pour couples et familles.' },
    { id: 'BLG-4', tag: 'Maroc National', img: './assets/site/places/merzouga.jpg', title: 'Merzouga & Nord Maroc : choisir son groupe de départ', summary: 'Ramassages multi-villes (Agadir, Marrakech, Casa, Rabat, Fès) avec CIN uniquement.' }
  ],
  packs: [
    { id: 1, name: 'ISTANBUL JAN 2027 07N - ROYAL AIR MAROC', cat: 'Packs Internationaux', dest: 'IST', poster: './assets/site/real/ist_poster.jpg', durationNights: 7, priceNum: 8090, promo: 'Best-Seller', departures: [{ depart: '10/01/2027', retour: '17/01/2027', nights: 7 }], hotels: [{ name: 'GRAND ONS HOTEL', stars: '3*', mealShort: 'PDJ', mealFull: 'Petit-déj.', single: 9950, double: 8090, triple: 7890, enf4_11: 6990, enf2_4: 5690, bebe: 1000 }], excursions: [{ name: 'Sapanca & Maşukiye', price: 300 }, { name: 'Îles des Princes', price: 350 }], excursionForfaits: [], itinerary: [] },
    { id: 9, name: 'DUBAI JAN 2027 07N - ROYAL AIR MAROC', cat: 'Packs Internationaux', dest: 'DXB', poster: './assets/site/real/dxb_poster.jpg', durationNights: 7, priceNum: 10900, promo: 'Visa Inclus', departures: [{ depart: '10/01/2027', retour: '17/01/2027', nights: 7 }], hotels: [{ name: 'WESCOTT HOTEL', stars: '3*', mealShort: 'PDJ', mealFull: 'Petit-déj.', single: 13500, double: 10900, triple: 10500, enf4_11: 8900, enf2_4: 6900, bebe: 1500 }], excursions: [{ name: 'Dinner Cruise Marina', price: 900 }], excursionForfaits: [], itinerary: [] },
    { id: 15, name: 'TUNISIE JAN 2027 07N - NOUVELAIR', cat: 'Packs Internationaux', dest: 'TUN', poster: './assets/site/real/tun_poster.jpg', durationNights: 7, priceNum: 6890, promo: 'Demi-pension', departures: [{ depart: '24/01/2027', retour: '31/01/2027', nights: 7 }], hotels: [{ name: 'HOTEL MARABOUT SOUSSE', stars: '3*', mealShort: 'DP', mealFull: 'Demi-pension', single: 8600, double: 6890, triple: 6690, enf4_11: 5200, enf2_4: 3900, bebe: 900 }], excursions: [], excursionForfaits: [], itinerary: [] },
    { id: 12, name: 'OMRA JAN 2027 14N - SAUDIA', cat: 'Packs Omra / Hajj', dest: 'OMR', poster: './assets/site/real/omr_poster.jpg', durationNights: 14, priceNum: 14500, promo: 'Garanti', departures: [{ depart: '04/01/2027', retour: '18/01/2027', nights: 14 }], hotels: [{ name: 'EMAAR TAIBA + EMAAR AL DIWAN', stars: '4*', mealShort: 'LS', mealFull: 'Logement seul', single: 0, double: 16900, triple: 15900, quad: 14500, enf4_11: 12500, enf2_4: 9900, bebe: 3500 }], excursions: [], excursionForfaits: [], itinerary: [] },
    { id: 901, name: 'NORD & RIF 2026 04N — TANGER, CHEFCHAOUEN & TÉTOUAN', cat: 'Packs Nationaux', dest: 'NRD', poster: './assets/site/real/nat_poster.jpg', durationNights: 4, priceNum: 1700, promo: 'National', departures: [{ depart: '19/07/2026', retour: '24/07/2026', nights: 4 }], hotels: [], nationalGroups: [{ id: 'NG-901-1', name: 'Départ Sud (Inzgane + Massira + Marrakech)', mode: 'Autocar 51 pl.', seatsLeft: 20, pickupCities: ['Agadir — Inzgane', 'Agadir — Massira', 'Marrakech — Gare'], priceDouble: 1700, priceSingle: 2300, priceChild: 1250 }], excursions: [], excursionForfaits: [], itinerary: [] },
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
  const s = String(p.siteImage || '');
  if (s && s.includes('/places/')) return s.startsWith('./') ? s : ('./' + s);
  const t = ((p.cat || '') + ' ' + (p.dest || '') + ' ' + (p.name || '')).toUpperCase();
  if (t.includes('BALI') || t.includes('KLB')) return './assets/site/places/bali.jpg';
  if (t.includes('KUL') || t.includes('MALAISIE') || t.includes('THAI') || t.includes('ASIE')) return './assets/site/places/malaysia.jpg';
  if (t.includes('DXB') || t.includes('DUBAI')) return './assets/site/places/dubai.jpg';
  if (t.includes('EGY') || t.includes('CAIRE') || t.includes('SHARM')) return './assets/site/places/egypt.jpg';
  if (t.includes('MRZ') || t.includes('MERZOUGA') || t.includes('SAHARA')) return './assets/site/places/merzouga.jpg';
  if (t.includes('DAK') || t.includes('DAKHLA')) return './assets/site/places/dakhla.jpg';
  if (t.includes('IFR') || t.includes('IFRANE')) return './assets/site/places/ifrane.jpg';
  if (t.includes('NATIONAUX') || t.includes('NRD') || t.includes('MAROC') || t.includes('CHEFCHAOUEN') || t.includes('SAIDIA')) return './assets/site/places/nord.jpg';
  if (t.includes('OMR') || t.includes('OMRA') || t.includes('HAJJ')) return './assets/site/hero_omra.jpg';
  if (t.includes('TUN') || t.includes('SOUSSE') || t.includes('HAMMAMET')) return './assets/site/hero_tunisie.jpg';
  return './assets/site/places/istanbul2.jpg';
}

function openPosterLightbox(src, title) {
  currentShareUrl = '';
  const sh = document.getElementById('siteModalShareBtn');
  if (sh) sh.style.display = 'none';
  openSiteModal(title || 'Affiche officielle Travelino', `
    <div style="display:flex; flex-direction:column; align-items:center; gap:14px">
      <img src="${esc(src)}" alt="${esc(title || 'Affiche Travelino')}" style="max-height:76vh; width:auto; border-radius:16px; box-shadow:var(--shadow-lg)" />
      <a href="${esc(src)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Ouvrir en grand format</a>
    </div>`);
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

function getDestBoardKey(p) {
  const t = ((p.dest || '') + ' ' + (p.name || '')).toUpperCase();
  if (t.includes('IST')) return 'IST';
  if (t.includes('DXB') || t.includes('DUBAI')) return 'DXB';
  if (t.includes('TUN') || t.includes('SOUSSE')) return 'TUN';
  if (t.includes('OMR') || t.includes('OMRA')) return 'OMR';
  if (t.includes('NRD') || t.includes('NORD') || t.includes('RIF')) return 'NRD';
  return '';
}

function goPackBoard(destKey, packId) {
  if (destKey && typeof TARIFF_MATRICES !== 'undefined' && TARIFF_MATRICES[destKey]) {
    if (_activePage === 'voyages' && typeof setDestView === 'function' && typeof setViewMode === 'function') {
      setViewMode('table');
      setDestView(destKey);
      document.getElementById('board-' + destKey)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.location.href = './voyages.html?dest=' + encodeURIComponent(destKey);
    return;
  }
  openPackSimulator(packId);
}

function renderPackCardHtml(p) {
  const dep0 = p.departures?.[0]?.depart || '';
  const catShort = p.cat === 'Packs Nationaux' ? 'National · Maroc' : (p.cat === 'Packs Omra / Hajj' ? 'Omra' : p.dest);
  const infoTags = [];
  if (p.hotels?.length) infoTags.push(`${p.hotels.length} hôtel(s) · ${p.hotels[0].mealShort || 'PDJ'}`);
  if (p.nationalGroups?.length) infoTags.push(`${p.nationalGroups.length} départ(s) bus`);
  if (dep0) infoTags.push(dep0);
  const idArg = JSON.stringify(p.id).replace(/"/g, '&quot;');
  const destKey = getDestBoardKey(p);
  const openJs = `goPackBoard('${destKey}', ${idArg})`;
  const btnLbl = destKey ? (currentLang === 'ar' ? 'الجدول والأثمنة' : (currentLang === 'en' ? 'Rates Table' : 'Voir tarifs & dates')) : I18N[currentLang].btn_prog;
  return `
    <article class="pack-card" data-pack-id="${esc(p.id)}">
      <div class="pack-media" onclick="${openJs}" title="Voir le tableau des tarifs et réserver">
        <img src="${esc(pickPackImage(p))}" alt="${esc(p.name)}" />
        <div class="pack-badges"><span class="badge-white">${esc(catShort)}</span><span class="badge-cyan">${p.durationNights || 7} nuits</span></div>
        ${p.promo ? `<span class="badge-promo">${esc(p.promo)}</span>` : ''}
      </div>
      <div class="pack-body">
        <h3 class="pack-title" style="cursor:pointer" onclick="${openJs}">${esc(p.name)}</h3>
        <div class="pack-tags">${infoTags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="pack-foot">
          <div><div class="pack-price-lbl">${I18N[currentLang].from}</div><div class="pack-price">${p.priceNum ? fmtDH(p.priceNum) : 'Sur devis'}</div></div>
          <button type="button" class="btn btn-primary btn-sm" onclick="${openJs}">${btnLbl}</button>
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
        <img src="${esc(pickPackImage(p))}" alt="${esc(p.name)}" onclick="openPosterLightbox('${esc(pickPackImage(p))}', '${esc(p.name)}')" style="width:100%; max-height:320px; object-fit:contain; background:#0F2444; border-radius:15px; cursor:pointer" />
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
  openSiteModal(bp.tag, `<div style="display:flex; flex-direction:column; gap:14px"><img src="${esc(bp.img)}" style="width:100%; max-height:420px; object-fit:contain; background:#0F2444; border-radius:16px" /><h2 style="color:var(--navy)">${esc(bp.title)}</h2><p style="color:var(--muted); font-size:14.5px; line-height:1.7">${esc(bp.summary)}</p><div style="display:flex; gap:10px; flex-wrap:wrap"><a href="./voyages.html" class="btn btn-primary">Voir nos voyages</a><a href="./visas.html" class="btn btn-navy">Catalogue Visas</a><a href="https://wa.me/212661905496" target="_blank" rel="noopener" class="btn btn-wa">Question WhatsApp</a></div></div>`);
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

/* =====================================================================
   INTERACTIVE TARIFF TABLES (REAL TRAVELINO DRIVE DATA)
   - IST: Hotel switcher -> Dates × Room types
   - DXB / TUN / EGY / KUL: Date switcher -> Hotels × Room types
   - OMR: Per-Date grouped blocks -> Hotel pack combos & prices
   - NRD / MRZ: Date switcher -> Departure Bus Groups × Room types
   ===================================================================== */
const TARIFF_MATRICES = {
  IST: {
    mode: 'date_first',
    packId: 1,
    dest: 'IST', poster: './assets/site/real/ist_poster.jpg',
    title: 'Istanbul — 8 Jours / 7 Nuits (Royal Air Maroc)',
    subtitle: 'Vol direct Casablanca · Bagages 56 kg (2×23kg + 10kg) · 3 jours de visites incluses',
    img: './assets/site/places/istanbul2.jpg',
    cat: 'Packs Internationaux',
    airline: 'Royal Air Maroc (AT)',
    note: 'Cliquez sur n’importe quel prix pour pré-remplir votre demande ou ouvrir le simulateur famille.',
    hotels: [
      { id: 'ons', name: 'GRAND ONS HOTEL', stars: '3*', meal: 'PDJ', singleAdd: 1860, tripleDiff: -200, enf411Diff: -1100, enf24: 5690, bebe: 1000 },
      { id: 'asiyan', name: 'GRAND ASIYAN HOTEL', stars: '4*', meal: 'PDJ', singleAdd: 2000, tripleDiff: -200, enf411Diff: -1240, enf24: 5790, bebe: 1000 },
      { id: 'hamit', name: 'HAMIT HOTEL', stars: '3*', meal: 'PDJ', singleAdd: 1900, tripleDiff: -200, enf411Diff: -1100, enf24: 5590, bebe: 1000 }
    ],
    dates: [
      { depart: '10/01/2027', retour: '17/01/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '16/01/2027', retour: '23/01/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '22/01/2027', retour: '29/01/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '23/01/2027', retour: '30/01/2027', nights: 7, status: 'Alternative', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '30/01/2027', retour: '06/02/2027', nights: 7, status: 'Dernières places', prices: { ons: 8390, asiyan: 8790, hamit: 8290 } },
      { depart: '14/03/2027', retour: '21/03/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '19/03/2027', retour: '26/03/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '04/04/2027', retour: '11/04/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '11/04/2027', retour: '18/04/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '18/04/2027', retour: '25/04/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '25/04/2027', retour: '02/05/2027', nights: 7, status: 'Recommandé', prices: { ons: 8090, asiyan: 8490, hamit: 7990 } },
      { depart: '01/05/2027', retour: '08/05/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '21/05/2027', retour: '28/05/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '30/05/2027', retour: '06/06/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '06/06/2027', retour: '13/06/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } },
      { depart: '13/06/2027', retour: '20/06/2027', nights: 7, status: 'Recommandé', prices: { ons: 8590, asiyan: 8990, hamit: 8490 } }
    ]
  },
  DXB: {
    mode: 'hotel_first',
    packId: 9,
    dest: 'DXB', poster: './assets/site/real/dxb_poster.jpg',
    title: 'Dubaï — 8 Jours / 7 Nuits (Royal Air Maroc · Visa Inclus)',
    subtitle: 'Vol direct AT246 Casablanca · Visa touristique Émirats + City Tour + Safari Désert BBQ inclus',
    img: './assets/site/places/dubai.jpg',
    cat: 'Packs Internationaux',
    airline: 'Royal Air Maroc (AT246)',
    note: 'Changez la date ci-dessus pour comparer les tarifs selon les périodes (dont AEEDC & Arab Health).',
    dates: [
      { id: 'd1', depart: '10/01/2027', retour: '17/01/2027', label: 'Janvier Standard', hotels: [
        { name: 'Wescott Hotel', stars: '3*', meal: 'PDJ', double: 10900, triple: 10900, single: 13900, enf411: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Golden Tulip Media City', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Citymax Business Bay', stars: '4*', meal: 'PDJ', double: 12800, triple: 12800, single: 16500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Ramada Barsha Heights', stars: '4*', meal: 'PDJ', double: 12900, triple: 12900, single: 17500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', stars: '5*', meal: 'PDJ', double: 13500, triple: 13500, single: 17900, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', stars: '5*', meal: 'PDJ', double: 13900, triple: 13900, single: 18500, enf411: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd2', depart: '17/01/2027', retour: '24/01/2027', label: 'Salon AEEDC', hotels: [
        { name: 'Wescott Hotel', stars: '3*', meal: 'PDJ', double: 10900, triple: 10900, single: 13900, enf411: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Golden Tulip Media City', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Citymax Business Bay', stars: '4*', meal: 'PDJ', double: 12800, triple: 12800, single: 16500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Ramada Barsha Heights', stars: '4*', meal: 'PDJ', double: 12900, triple: 12900, single: 17500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', stars: '5*', meal: 'PDJ', double: 13500, triple: 13500, single: 17900, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', stars: '5*', meal: 'PDJ', double: 16300, triple: 15500, single: 23400, enf411: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd3', depart: '24/01/2027', retour: '31/01/2027', label: 'Salon Arab Health', hotels: [
        { name: 'Wescott Hotel', stars: '3*', meal: 'PDJ', double: 12400, triple: 12400, single: 16500, enf411: 9800, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', stars: '4*', meal: 'PDJ', double: 13300, triple: 13300, single: 17900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Citymax Business Bay', stars: '4*', meal: 'PDJ', double: 13900, triple: 13900, single: 19500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Golden Tulip Media City', stars: '4*', meal: 'PDJ', double: 14700, triple: 14500, single: 20700, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'Ramada Barsha Heights', stars: '4*', meal: 'PDJ', double: 14700, triple: 14500, single: 20700, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', stars: '5*', meal: 'PDJ', double: 14900, triple: 14900, single: 20500, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', stars: '5*', meal: 'PDJ', double: 16900, triple: 16900, single: 24900, enf411: 10900, enf24: 6900, bebe: 2700 }
      ]},
      { id: 'd4', depart: '31/01/2027', retour: '07/02/2027', label: 'Fin Janvier', hotels: [
        { name: 'Wescott Hotel', stars: '3*', meal: 'PDJ', double: 10900, triple: 10900, single: 13900, enf411: 9700, enf24: 6900, bebe: 2700 },
        { name: 'Signature 1 Tecom', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Golden Tulip Media City', stars: '4*', meal: 'PDJ', double: 12500, triple: 12500, single: 15900, enf411: 10200, enf24: 6900, bebe: 2700 },
        { name: 'Citymax Business Bay', stars: '4*', meal: 'PDJ', double: 12800, triple: 12800, single: 16500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Ramada Barsha Heights', stars: '4*', meal: 'PDJ', double: 12900, triple: 12900, single: 17500, enf411: 10500, enf24: 6900, bebe: 2700 },
        { name: 'Elite Byblos', stars: '5*', meal: 'PDJ', double: 13500, triple: 13500, single: 17900, enf411: 10900, enf24: 6900, bebe: 2700 },
        { name: 'The Tower Plaza', stars: '5*', meal: 'PDJ', double: 13900, triple: 13900, single: 18500, enf411: 10900, enf24: 6900, bebe: 2700 }
      ]}
    ]
  },
  TUN: {
    mode: 'hotel_first',
    packId: 15,
    dest: 'TUN', poster: './assets/site/real/tun_poster.jpg',
    title: 'Tunisie Sousse — 8 Jours / 7 Nuits (Nouvelair)',
    subtitle: 'Départ Rabat-Salé · Bagages 33 kg (25kg + 8kg) · Formule Demi-pension (DP)',
    img: './assets/site/hero_tunisie.jpg',
    cat: 'Packs Internationaux',
    airline: 'Nouvelair (BJ)',
    note: 'Hôtels en bord de mer à Sousse. Sélectionnez une date pour voir les tarifs exacts par chambre.',
    dates: [
      { id: 't1', depart: '24/01/2027', retour: '31/01/2027', label: 'Départ Confirmé', hotels: [
        { name: 'Marabout Sousse', stars: '3*', meal: 'DP', double: 6300, triple: 5900, single: 7900, enf411: 4900, enf24: 3900, bebe: 900 },
        { name: 'El Ksar Resort & Thalasso', stars: '4*', meal: 'DP', double: 7300, triple: 5900, single: 8900, enf411: 5900, enf24: 3900, bebe: 900 },
        { name: 'Sentido Bellevue Park', stars: '5*', meal: 'DP', double: 8500, triple: 7900, single: 9900, enf411: 6500, enf24: 4900, bebe: 900 }
      ]}
    ]
  },
  OMR: {
    mode: 'omra_packs',
    packId: 12,
    dest: 'OMR', poster: './assets/site/real/omr_poster.jpg',
    title: 'Omra 1448H — Programmes par date & formules hôtels',
    subtitle: 'Rajab & Chaâbane 2027 · Billet A/R + Visa + Bus climatisé + Encadrement + Mazarates inclus',
    img: './assets/site/hero_omra.jpg',
    cat: 'Packs Omra / Hajj',
    airline: 'Saudia / Flynas / RAM / RJ',
    note: 'Chaque date affiche ses propres packs hôtels (Médine + Mecque) et tarifs exacts selon la chambre.',
    dates: [
      {
        depart: '31/12/2026', retour: '14/01/2027', season: 'Omra Rajab', nights: '14 Nuits', split: '4N Médine · 9N Mecque', airline: 'Flynas (Direct JED)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Emaar Taiba + Emaar Al Diwan', meal: 'LS', quint: 0, quad: 15300, triple: 16300, double: 18300 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Grand', meal: 'PDJ', quint: 0, quad: 16700, triple: 18900, double: 23000 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Worth El Tharawat + Shohada / Sheraton', meal: 'PDJ', quint: 0, quad: 23300, triple: 26500, double: 30500 }
        ]
      },
      {
        depart: '04/01/2027', retour: '18/01/2027', season: 'Omra Chaâbane', nights: '14 Nuits', split: '5N Médine · 9N Mecque', airline: 'Saudia (via JED)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Emaar Taiba + Emaar Al Diwan', meal: 'LS', quint: 0, quad: 15900, triple: 17000, double: 19000 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Grand', meal: 'PDJ', quint: 0, quad: 17500, triple: 19900, double: 24800 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Worth El Tharawat + Shohada / Sheraton', meal: 'PDJ', quint: 0, quad: 24500, triple: 27800, double: 32000 }
        ]
      },
      {
        depart: '07/01/2027', retour: '21/01/2027', season: 'Omra Chaâbane', nights: '14 Nuits', split: '4N Médine · 9N Mecque', airline: 'Flynas (Direct JED)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Abraj Al Kiswa', meal: 'LS', quint: 14200, quad: 14600, triple: 15500, double: 16900 },
          { tier: 'Éco+', tierCls: 'tier-eco', hotels: 'Emaar Al Diwan', meal: 'LS', quint: 0, quad: 15000, triple: 16800, double: 18900 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Khalil', meal: 'PDJ', quint: 0, quad: 16900, triple: 18500, double: 20900 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Emaar Royal + Shohada', meal: 'PDJ', quint: 0, quad: 23900, triple: 26900, double: 29900 }
        ]
      },
      {
        depart: '08/01/2027', retour: '21/01/2027', season: 'Omra Chaâbane', nights: '13 Nuits', split: '4N Médine · 9N Mecque', airline: 'Royal Air Maroc (Direct MED)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Emaar Al Diwan', meal: 'LS', quint: 16700, quad: 17300, triple: 18300, double: 20300 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Grand', meal: 'PDJ', quint: 0, quad: 18900, triple: 20700, double: 25200 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Emaar Royal + Shohada / Sheraton', meal: 'PDJ', quint: 0, quad: 25600, triple: 28900, double: 32900 }
        ]
      },
      {
        depart: '12/01/2027', retour: '26/01/2027', season: 'Omra Chaâbane', nights: '14 Nuits', split: '4N Médine · 10N Mecque', airline: 'Saudia (via JED)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Emaar Taiba + Emaar Al Diwan', meal: 'LS', quint: 0, quad: 15800, triple: 16700, double: 17800 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Grand', meal: 'PDJ', quint: 0, quad: 17400, triple: 19300, double: 23800 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Worth El Tharawat + Shohada / Sheraton', meal: 'PDJ', quint: 0, quad: 24000, triple: 27400, double: 31800 }
        ]
      },
      {
        depart: '13/01/2027', retour: '27/01/2027', season: 'Omra Chaâbane', nights: '14 Nuits', split: '4N Médine · 10N Mecque', airline: 'Royal Jordanian (via AMM)',
        packs: [
          { tier: 'Éco', tierCls: 'tier-eco', hotels: 'Abraj Al Kiswa', meal: 'LS', quint: 13900, quad: 14500, triple: 15300, double: 16700 },
          { tier: 'Confort', tierCls: 'tier-moy', hotels: 'Emaar Manar + Emaar Grand', meal: 'PDJ', quint: 0, quad: 16900, triple: 18700, double: 23400 },
          { tier: 'Luxe', tierCls: 'tier-vip', hotels: 'Emaar Royal + Shohada / Sheraton', meal: 'PDJ', quint: 0, quad: 23600, triple: 26800, double: 31300 }
        ]
      }
    ]
  },
  NRD: {
    mode: 'national_groups',
    packId: 901,
    dest: 'NRD', poster: './assets/site/real/nat_poster.jpg',
    title: 'Nord & Rif — Tanger, Chefchaouen & Tétouan (04 Nuits)',
    subtitle: 'Autocar Grand Tourisme 51 pl. · CIN uniquement · Ramassage multi-villes',
    img: './assets/site/places/nord.jpg',
    cat: 'Packs Nationaux',
    airline: 'Autocar Grand Tourisme',
    note: 'Sélectionnez une date puis votre ville/groupe de ramassage pour pré-réserver.',
    dates: [
      { id: 'n1', depart: '19/07/2026', retour: '24/07/2026', label: 'Été · Juillet' },
      { id: 'n2', depart: '09/08/2026', retour: '14/08/2026', label: 'Été · Août' },
      { id: 'n3', depart: '08/09/2026', retour: '13/09/2026', label: 'Septembre' },
      { id: 'n4', depart: '19/10/2026', retour: '24/10/2026', label: 'Octobre' }
    ],
    groups: [
      { name: 'Départ Sud', pickups: 'Agadir (Inzgane / Massira) · Marrakech', mode: 'Autocar 51 pl.', seatsLeft: 18, single: 2300, double: 1700, child: 1250 },
      { name: 'Départ Axe', pickups: 'Casablanca (Casa Voyageurs) · Rabat Ville', mode: 'Autocar 51 pl.', seatsLeft: 22, single: 2450, double: 1850, child: 1350 }
    ]
  }
};

const _matrixState = { IST_hotel: 0, DXB_date: 0, TUN_date: 0, NRD_date: 0 };

function setMatrixSwitch(key, idx) {
  _matrixState[key] = idx;
  if (typeof window._renderTariffBoardsNow === 'function') window._renderTariffBoardsNow();
}

function renderPriceCell(val, onclickJs, isBest) {
  if (!val || Number(val) <= 0) return `<td><span class="price-btn muted-cell">—</span></td>`;
  return `<td><button type="button" class="price-btn ${isBest?'best':''}" onclick="${onclickJs}">${fmtDH(val)}</button></td>`;
}

function _mxCallJs(destKey, dateLabel, hotelLabel, clickedRoom, priceObj) {
  const payload = JSON.stringify({ destKey, dateLabel, hotelLabel, clickedRoom, prices: priceObj }).replace(/"/g, '&quot;');
  return `openMatrixReserveModal(${payload})`;
}

function renderTariffBoardHtml(destKey) {
  const m = TARIFF_MATRICES[destKey];
  if (!m) return '';
  if (m.mode === 'date_first') {
    const hIdx = Math.min(_matrixState[destKey + '_hotel'] || 0, m.hotels.length - 1);
    const h = m.hotels[hIdx];
    const minDbl = Math.min(...m.dates.map(d => d.prices[h.id] || 9e9));
    const switcher = m.hotels.map((hx, i) => {
      const pMin = Math.min(...m.dates.map(d => d.prices[hx.id] || 9e9));
      return `<button type="button" class="switch-tab ${i===hIdx?'active':''}" onclick="setMatrixSwitch('${destKey}_hotel', ${i})">${esc(hx.name)} ${esc(hx.stars)} <small>${esc(hx.meal)} · dès ${fmtDH(pMin)}</small></button>`;
    }).join('');
    const rows = m.dates.map(d => {
      const dbl = d.prices[h.id] || 0;
      const sgl = dbl + h.singleAdd;
      const trp = dbl + h.tripleDiff;
      const e411 = dbl + h.enf411Diff;
      const stCls = d.status === 'Recommandé' ? 'st-ok' : 'st-warn';
      const pr = { single: sgl, double: dbl, triple: trp, quad: 0, quint: 0, enf411: e411, enf24: h.enf24, bebe: h.bebe };
      const call = (rt) => _mxCallJs(destKey, `${d.depart} → ${d.retour}`, `${h.name} ${h.stars} (${h.meal})`, rt, pr);
      return `<tr>
        <td><div>${esc(d.depart)} → ${esc(d.retour)}</div><div style="font-size:11px; color:var(--subtle); font-weight:600">${d.nights} nuits · <span class="status-dot-tag ${stCls}">${esc(d.status)}</span></div></td>
        ${renderPriceCell(sgl, call('SINGLE'), false)}
        ${renderPriceCell(dbl, call('DOUBLE'), dbl === minDbl)}
        ${renderPriceCell(trp, call('TRIPLE'), false)}
        ${renderPriceCell(e411, call('DOUBLE'), false)}
        ${renderPriceCell(h.enf24, call('DOUBLE'), false)}
        ${renderPriceCell(h.bebe, call('DOUBLE'), false)}
        <td><button type="button" class="btn btn-primary btn-sm" onclick="${call('DOUBLE')}">Réserver</button></td>
      </tr>`;
    }).join('');
    return `
      <section class="tariff-card" id="board-${destKey}">
        <div class="tariff-card-head">
          <div class="tariff-card-title">
            <img class="tariff-thumb" src="${esc(m.img)}" alt="${esc(m.title)}" title="Photo destination (Travelino - Places)" onclick="openPosterLightbox('${esc(m.poster || m.img)}', '${esc(m.title)}')" />
            <div><h2>${esc(m.title)}</h2><div class="tariff-meta"><span>${esc(m.subtitle)}</span></div></div>
          </div>
          <span class="badge-cyan">Hôtel sélectionné : ${esc(h.name)} ${esc(h.stars)}</span>
        </div>
        <div class="switcher-bar"><span class="switcher-label">Choisir l’hôtel :</span>${switcher}</div>
        <div class="tariff-table-wrap">
          <table class="tariff-table">
            <thead><tr><th>Date Départ → Retour</th><th>SINGLE</th><th>DOUBLE</th><th>TRIPLE</th><th>ENF 4-11</th><th>ENF 2-4</th><th>BÉBÉ</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="tariff-note-bar"><span>${esc(m.note)}</span><strong>Meilleur tarif ${esc(h.name)} : ${fmtDH(minDbl)}</strong></div>
      </section>`;
  }

  if (m.mode === 'hotel_first') {
    const dIdx = Math.min(_matrixState[destKey + '_date'] || 0, m.dates.length - 1);
    const dt = m.dates[dIdx];
    const minDbl = Math.min(...dt.hotels.map(h => h.double || 9e9));
    const switcher = m.dates.map((dx, i) => `<button type="button" class="switch-tab ${i===dIdx?'active':''}" onclick="setMatrixSwitch('${destKey}_date', ${i})">${esc(dx.depart)} → ${esc(dx.retour)} <small>${esc(dx.label || '')}</small></button>`).join('');
    const rows = dt.hotels.map(h => {
      const pr = { single: h.single || 0, double: h.double || 0, triple: h.triple || 0, quad: 0, quint: 0, enf411: h.enf411 || 0, enf24: h.enf24 || 0, bebe: h.bebe || 0 };
      const call = (rt) => _mxCallJs(destKey, `${dt.depart} → ${dt.retour}`, `${h.name} ${h.stars} (${h.meal})`, rt, pr);
      return `<tr>
        <td><div>${esc(h.name)} <span style="color:#F59E0B">${esc(h.stars)}</span> <span class="meal-badge">${esc(h.meal)}</span></div></td>
        ${renderPriceCell(h.single, call('SINGLE'), false)}
        ${renderPriceCell(h.double, call('DOUBLE'), h.double === minDbl)}
        ${renderPriceCell(h.triple, call('TRIPLE'), false)}
        ${renderPriceCell(h.enf411, call('DOUBLE'), false)}
        ${renderPriceCell(h.enf24, call('DOUBLE'), false)}
        ${renderPriceCell(h.bebe, call('DOUBLE'), false)}
        <td><button type="button" class="btn btn-primary btn-sm" onclick="${call('DOUBLE')}">Réserver</button></td>
      </tr>`;
    }).join('');
    return `
      <section class="tariff-card" id="board-${destKey}">
        <div class="tariff-card-head">
          <div class="tariff-card-title">
            <img class="tariff-thumb" src="${esc(m.img)}" alt="${esc(m.title)}" title="Photo destination (Travelino - Places)" onclick="openPosterLightbox('${esc(m.poster || m.img)}', '${esc(m.title)}')" />
            <div><h2>${esc(m.title)}</h2><div class="tariff-meta"><span>${esc(m.subtitle)}</span></div></div>
          </div>
          <span class="badge-cyan">${esc(dt.depart)} → ${esc(dt.retour)}</span>
        </div>
        <div class="switcher-bar"><span class="switcher-label">Choisir la date :</span>${switcher}</div>
        <div class="tariff-table-wrap">
          <table class="tariff-table">
            <thead><tr><th>Hôtel &amp; Régime</th><th>SINGLE</th><th>DOUBLE</th><th>TRIPLE</th><th>ENF 4-11</th><th>ENF 2-4</th><th>BÉBÉ</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="tariff-note-bar"><span>${esc(m.note)}</span><strong>Dès ${fmtDH(minDbl)} / pers. en Double</strong></div>
      </section>`;
  }

  if (m.mode === 'omra_packs') {
    const blocks = m.dates.map(dt => {
      const rows = dt.packs.map(pk => {
        const pr = { single: 0, double: pk.double || 0, triple: pk.triple || 0, quad: pk.quad || 0, quint: pk.quint || 0, enf411: 0, enf24: 0, bebe: 3500 };
        const call = (rt) => _mxCallJs(destKey, `${dt.depart} → ${dt.retour} (${dt.airline})`, `${pk.tier} — ${pk.hotels} (${pk.meal})`, rt, pr);
        return `<tr>
          <td><span class="tier-badge ${pk.tierCls}">${esc(pk.tier)}</span> ${esc(pk.hotels)} <span class="meal-badge">${esc(pk.meal)}</span></td>
          ${renderPriceCell(pk.quint, call('QUINTUPLE'), false)}
          ${renderPriceCell(pk.quad, call('QUAD'), true)}
          ${renderPriceCell(pk.triple, call('TRIPLE'), false)}
          ${renderPriceCell(pk.double, call('DOUBLE'), false)}
          <td><button type="button" class="btn btn-primary btn-sm" onclick="${call('QUAD')}">Réserver</button></td>
        </tr>`;
      }).join('');
      return `
        <div class="omra-date-block">
          <div class="omra-date-head">
            <div><strong>${esc(dt.season)} — ${esc(dt.depart)} → ${esc(dt.retour)}</strong></div>
            <div class="omra-date-pills">
              <span class="omra-pill">${esc(dt.nights)}</span>
              <span class="omra-pill">${esc(dt.split)}</span>
              <span class="omra-pill">${esc(dt.airline)}</span>
            </div>
          </div>
          <div class="tariff-table-wrap">
            <table class="tariff-table" style="min-width:640px">
              <thead><tr><th>Formule &amp; Hôtels (Médine + Mecque)</th><th>QUINT</th><th>QUAD</th><th>TRIPLE</th><th>DOUBLE</th><th>Action</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>`;
    }).join('');
    return `
      <section class="tariff-card" id="board-${destKey}">
        <div class="tariff-card-head">
          <div class="tariff-card-title">
            <img class="tariff-thumb" src="${esc(m.img)}" alt="${esc(m.title)}" title="Photo destination (Travelino - Places)" onclick="openPosterLightbox('${esc(m.poster || m.img)}', '${esc(m.title)}')" />
            <div><h2>${esc(m.title)}</h2><div class="tariff-meta"><span>${esc(m.subtitle)}</span></div></div>
          </div>
          <span class="badge-cyan">${m.dates.length} dates confirmées</span>
        </div>
        <div class="omra-dates-list">${blocks}</div>
        <div class="tariff-note-bar"><span>${esc(m.note)}</span><strong>LS = Logement Seul · PDJ = Petit-Déjeuner</strong></div>
      </section>`;
  }

  if (m.mode === 'national_groups') {
    const dIdx = Math.min(_matrixState[destKey + '_date'] || 0, m.dates.length - 1);
    const dt = m.dates[dIdx];
    const switcher = m.dates.map((dx, i) => `<button type="button" class="switch-tab ${i===dIdx?'active':''}" onclick="setMatrixSwitch('${destKey}_date', ${i})">${esc(dx.depart)} → ${esc(dx.retour)} <small>${esc(dx.label || '')}</small></button>`).join('');
    const rows = m.groups.map(g => {
      const pr = { single: g.single || 0, double: g.double || 0, triple: 0, quad: 0, quint: 0, enf411: g.child || 0, enf24: Math.round((g.child || 0) * 0.6), bebe: 0 };
      const call = (rt) => _mxCallJs(destKey, `${dt.depart} → ${dt.retour}`, `${g.name} (${g.pickups})`, rt, pr);
      return `<tr>
        <td><div>${esc(g.name)}</div><div style="font-size:11.5px; color:var(--muted); font-weight:600">${esc(g.pickups)}</div></td>
        <td><span class="tag">${esc(g.mode)}</span> <span class="status-dot-tag st-ok">${g.seatsLeft} pl.</span></td>
        ${renderPriceCell(g.single, call('SINGLE'), false)}
        ${renderPriceCell(g.double, call('DOUBLE'), true)}
        ${renderPriceCell(g.child, call('DOUBLE'), false)}
        <td><button type="button" class="btn btn-primary btn-sm" onclick="${call('DOUBLE')}">Réserver</button></td>
      </tr>`;
    }).join('');
    return `
      <section class="tariff-card" id="board-${destKey}">
        <div class="tariff-card-head">
          <div class="tariff-card-title">
            <img class="tariff-thumb" src="${esc(m.img)}" alt="${esc(m.title)}" title="Photo destination (Travelino - Places)" onclick="openPosterLightbox('${esc(m.poster || m.img)}', '${esc(m.title)}')" />
            <div><h2>${esc(m.title)}</h2><div class="tariff-meta"><span>${esc(m.subtitle)}</span></div></div>
          </div>
          <span class="badge-cyan">${esc(dt.depart)} → ${esc(dt.retour)}</span>
        </div>
        <div class="switcher-bar"><span class="switcher-label">Choisir la date :</span>${switcher}</div>
        <div class="tariff-table-wrap">
          <table class="tariff-table">
            <thead><tr><th>Groupe &amp; Ramassage</th><th>Transport</th><th>SINGLE</th><th>DOUBLE</th><th>ENFANT</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="tariff-note-bar"><span>${esc(m.note)}</span><strong>CIN uniquement · Multi-départs Maroc</strong></div>
      </section>`;
  }
  return '';
}

function getAvailableRoomTypes(prices) {
  const out = [];
  if (prices.single > 0) out.push('SINGLE');
  if (prices.double > 0) out.push('DOUBLE');
  if (prices.triple > 0) out.push('TRIPLE');
  if (prices.quad > 0) out.push('QUAD');
  if (prices.quint > 0) out.push('QUINTUPLE');
  return out.length ? out : ['DOUBLE'];
}

function defaultAdultsForRoom(rt) {
  if (rt === 'SINGLE') return 1;
  if (rt === 'TRIPLE') return 3;
  if (rt === 'QUAD') return 4;
  if (rt === 'QUINTUPLE') return 5;
  return 2;
}

function computeRoomBreakdown(rm, prices) {
  const rt = rm.type;
  const adl = Math.max(0, Number(rm.adults) || 0);
  const c411 = Math.max(0, Number(rm.enf411) || 0);
  const c24 = Math.max(0, Number(rm.enf24) || 0);
  const bb = Math.max(0, Number(rm.bebes) || 0);
  const adultRate =
    rt === 'SINGLE' ? (prices.single || prices.double) :
    rt === 'TRIPLE' ? (prices.triple || prices.double) :
    rt === 'QUAD' ? (prices.quad || prices.double) :
    rt === 'QUINTUPLE' ? (prices.quint || prices.quad || prices.double) :
    (prices.double || prices.single);
  const c411Rate = prices.enf411 > 0 ? prices.enf411 : adultRate;
  const c24Rate = prices.enf24 > 0 ? prices.enf24 : adultRate;
  const bbRate = Number(prices.bebe) || 0;

  let billedAdl = adl;
  let billedC411 = c411;
  let billedC24 = c24;
  let promoted = 0;
  let note = '';
  const lines = [];

  if (rt === 'SINGLE') {
    if (adl > 1 || c411 > 0 || c24 > 0) {
      note = 'Chambre SINGLE = 1 adulte seul. Passez en DOUBLE ou TRIPLE pour plusieurs lits.';
    }
    if (billedAdl > 0) lines.push({ label: `${billedAdl} × Adulte (SINGLE)`, amount: billedAdl * adultRate });
    if (billedC411 > 0) lines.push({ label: `${billedC411} × Enfant 4-11 ans`, amount: billedC411 * c411Rate });
    if (billedC24 > 0) lines.push({ label: `${billedC24} × Enfant 2-4 ans`, amount: billedC24 * c24Rate });
  } else if (rt === 'DOUBLE' || rt === 'TRIPLE') {
    // Strict Travelino room rule: minimum 2 adult bases when sharing with children
    if (adl === 1 && (c411 + c24) >= 1) {
      billedAdl = 2;
      promoted = 1;
      if (billedC411 > 0) billedC411 -= 1;
      else billedC24 -= 1;
      note = `Règle ${rt} : 1er enfant facturé au tarif Adulte pour compléter le 2e lit.`;
    } else if (rt === 'DOUBLE' && adl === 1 && c411 === 0 && c24 === 0 && prices.single > 0) {
      lines.push({ label: `1 × Adulte (tarif SINGLE appliqué — chambre seule)`, amount: prices.single });
      note = '1 adulte seul en chambre DOUBLE : tarif SINGLE appliqué.';
      billedAdl = 0;
    }
    if (billedAdl > 0) {
      const lbl = promoted
        ? `${adl} × Adulte + ${promoted} enf. (2e lit Adulte)`
        : `${billedAdl} × Adulte (${rt})`;
      lines.push({ label: lbl, amount: billedAdl * adultRate });
    }
    if (billedC411 > 0) {
      lines.push({ label: `${billedC411} × Enfant 4-11 ans${prices.enf411 > 0 ? '' : ' (tarif lit)'}`, amount: billedC411 * c411Rate });
    }
    if (billedC24 > 0) {
      lines.push({ label: `${billedC24} × Enfant 2-4 ans${prices.enf24 > 0 ? '' : ' (tarif lit)'}`, amount: billedC24 * c24Rate });
    }
  } else {
    // QUAD / QUINTUPLE (Omra — per-bed tariff)
    if (billedAdl > 0) lines.push({ label: `${billedAdl} × Adulte (${rt})`, amount: billedAdl * adultRate });
    if (billedC411 > 0) lines.push({ label: `${billedC411} × Enfant 4-11 ans (lit ${rt})`, amount: billedC411 * c411Rate });
    if (billedC24 > 0) lines.push({ label: `${billedC24} × Enfant 2-4 ans (lit ${rt})`, amount: billedC24 * c24Rate });
  }

  if (bb > 0) lines.push({ label: `${bb} × Bébé (0-2 ans, sans lit)`, amount: bb * bbRate });
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, subtotal, note, promoted, totalPax: adl + c411 + c24 + bb, adl, c411, c24, bb };
}

function openMatrixReserveModal(cfg) {
  const m = TARIFF_MATRICES[cfg.destKey];
  if (!m) return;
  const avail = getAvailableRoomTypes(cfg.prices);
  const startType = avail.includes(cfg.clickedRoom) ? cfg.clickedRoom : avail[0];
  const baseUrl = window.location.origin + window.location.pathname.replace(/[^/]*$/, 'voyages.html');
  currentShareUrl = `${baseUrl}?dest=${encodeURIComponent(cfg.destKey)}`;
  document.getElementById('siteModalShareBtn').style.display = 'inline-flex';
  window._mxReq = {
    destKey: cfg.destKey,
    title: m.title,
    dateLabel: cfg.dateLabel,
    hotelLabel: cfg.hotelLabel,
    prices: cfg.prices,
    availTypes: avail,
    rooms: [{ type: startType, adults: defaultAdultsForRoom(startType), enf411: 0, enf24: 0, bebes: 0 }]
  };
  renderMatrixReserveModal();
}

function mxAddRoom() {
  const r = window._mxReq;
  const def = r.availTypes.includes('DOUBLE') ? 'DOUBLE' : r.availTypes[0];
  r.rooms.push({ type: def, adults: defaultAdultsForRoom(def), enf411: 0, enf24: 0, bebes: 0 });
  renderMatrixReserveModal();
}

function mxRemoveRoom(idx) {
  const r = window._mxReq;
  if (r.rooms.length <= 1) return;
  r.rooms.splice(idx, 1);
  renderMatrixReserveModal();
}

function mxUpdateRoom(idx, field, val) {
  const rm = window._mxReq.rooms[idx];
  if (!rm) return;
  if (field === 'type') {
    rm.type = val;
    if (val === 'SINGLE' && rm.adults > 1) rm.adults = 1;
  } else {
    rm[field] = Math.max(field === 'adults' ? 1 : 0, Number(val) || 0);
  }
  renderMatrixReserveModal();
}

function computeMatrixTotals() {
  const r = window._mxReq;
  const details = r.rooms.map(rm => computeRoomBreakdown(rm, r.prices));
  const grandTotal = details.reduce((s, d) => s + d.subtotal, 0);
  const totalAdl = details.reduce((s, d) => s + d.adl, 0);
  const totalEnf = details.reduce((s, d) => s + d.c411 + d.c24, 0);
  const totalBb = details.reduce((s, d) => s + d.bb, 0);
  const totalPax = totalAdl + totalEnf + totalBb;
  return { details, grandTotal, totalAdl, totalEnf, totalBb, totalPax };
}

function renderMatrixReserveModal() {
  const r = window._mxReq;
  const tot = computeMatrixTotals();
  const hasChildRates = (r.prices.enf411 > 0 || r.prices.enf24 > 0);
  const roomsHtml = r.rooms.map((rm, idx) => {
    const bd = tot.details[idx];
    return `
      <div class="mx-room-card">
        <div class="mx-room-head">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
            <strong style="font-size:13px; color:var(--navy)">Chambre ${idx + 1}</strong>
            <select style="padding:5px 9px; border-radius:8px; border:1px solid var(--line); font-weight:700; font-size:12px; background:#fff" onchange="mxUpdateRoom(${idx}, 'type', this.value)">
              ${r.availTypes.map(t => `<option value="${t}" ${rm.type===t?'selected':''}>${t}</option>`).join('')}
            </select>
          </div>
          <div style="display:flex; align-items:center; gap:8px">
            <strong style="font-size:13px; color:var(--navy)">${fmtDH(bd.subtotal)}</strong>
            ${r.rooms.length > 1 ? `<button type="button" class="mx-rm-del" onclick="mxRemoveRoom(${idx})">Supprimer</button>` : ''}
          </div>
        </div>
        <div class="mx-room-grid">
          <div class="field"><label>Adultes (12+)</label><input type="number" min="1" max="6" value="${rm.adults}" onchange="mxUpdateRoom(${idx}, 'adults', this.value)" /></div>
          <div class="field"><label>Enf. 4-11</label><input type="number" min="0" max="4" value="${rm.enf411}" onchange="mxUpdateRoom(${idx}, 'enf411', this.value)" /></div>
          <div class="field"><label>Enf. 2-4</label><input type="number" min="0" max="4" value="${rm.enf24}" onchange="mxUpdateRoom(${idx}, 'enf24', this.value)" /></div>
          <div class="field"><label>Bébés 0-2</label><input type="number" min="0" max="2" value="${rm.bebes}" onchange="mxUpdateRoom(${idx}, 'bebes', this.value)" /></div>
        </div>
        ${bd.note ? `<div class="mx-promo-badge">${esc(bd.note)}</div>` : ''}
      </div>`;
  }).join('');

  const breakdownHtml = tot.details.map((bd, idx) => `
    <div style="margin-bottom:6px">
      <div class="mx-rm-sub"><span>Chambre ${idx + 1} — ${esc(r.rooms[idx].type)}</span><span>${fmtDH(bd.subtotal)}</span></div>
      ${bd.lines.map(l => `<div class="mx-line"><span>${esc(l.label)}</span><strong>${fmtDH(l.amount)}</strong></div>`).join('')}
    </div>`).join('');

  const waLines = tot.details.map((bd, idx) => `Ch${idx+1} (${r.rooms[idx].type}): ` + bd.lines.map(l => `${l.label} = ${fmtDH(l.amount)}`).join(' + ') + ` => ${fmtDH(bd.subtotal)}`).join('\n');
  const waTxt = encodeURIComponent(`Salam Agence Travelino, je souhaite réserver :\n${r.title}\nDate : ${r.dateLabel}\nHôtel/Formule : ${r.hotelLabel}\n${waLines}\nTOTAL ESTIMÉ (${tot.totalPax} pax) : ${fmtDH(tot.grandTotal)}`);

  openSiteModal(`Réserver — ${r.title}`, `
    <div class="sim-grid">
      <div style="display:flex; flex-direction:column; gap:12px">
        <div style="padding:12px 14px; border-radius:12px; background:#EEF6FC; border:1px solid #BAE6FD">
          <div style="font-size:11px; font-weight:800; color:var(--cyan-dark); text-transform:uppercase">${esc(r.dateLabel)}</div>
          <div style="font-size:15px; font-weight:800; color:var(--navy); margin-top:2px">${esc(r.hotelLabel)}</div>
          <div style="font-size:11.5px; color:var(--muted); margin-top:3px">
            ${r.prices.single ? 'SGL: <strong>'+fmtDH(r.prices.single)+'</strong> · ' : ''}
            ${r.prices.double ? 'DBL: <strong>'+fmtDH(r.prices.double)+'</strong> · ' : ''}
            ${r.prices.triple ? 'TRP: <strong>'+fmtDH(r.prices.triple)+'</strong> · ' : ''}
            ${r.prices.quad ? 'QUAD: <strong>'+fmtDH(r.prices.quad)+'</strong> · ' : ''}
            ${hasChildRates ? 'Enf 4-11: <strong>'+fmtDH(r.prices.enf411)+'</strong>' : 'Tarifs par lit'}
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center">
          <strong style="font-size:13px; color:var(--navy)">Composition des chambres (${r.rooms.length})</strong>
          <button type="button" class="btn btn-ghost btn-sm" onclick="mxAddRoom()">+ Ajouter une chambre</button>
        </div>
        ${roomsHtml}
      </div>

      <div style="display:flex; flex-direction:column; gap:12px">
        <div class="mx-summary-box">
          <div style="font-size:10.5px; font-weight:800; text-transform:uppercase; color:#94A3B8">Récapitulatif détaillé (${tot.totalAdl} adl · ${tot.totalEnf} enf · ${tot.totalBb} bb)</div>
          ${breakdownHtml}
          <div class="mx-total-row">
            <span style="font-size:12px; font-weight:800; text-transform:uppercase; color:#CBD5E1">Total estimé</span>
            <span class="mx-total-val">${fmtDH(tot.grandTotal)}</span>
          </div>
        </div>

        <form onsubmit="submitMatrixLead(event)" style="display:grid; grid-template-columns:1fr 1fr; gap:9px">
          <div class="field"><label>Nom complet *</label><input id="mxName" required /></div>
          <div class="field"><label>Téléphone / WhatsApp *</label><input id="mxPhone" required placeholder="+212 6..." /></div>
          <div class="field" style="grid-column:1/-1"><label>Email (optionnel)</label><input id="mxEmail" type="email" /></div>
          <div class="field" style="grid-column:1/-1"><label>Remarques</label><textarea id="mxNote" rows="2"></textarea></div>
          <div style="grid-column:1/-1; display:flex; gap:8px; flex-wrap:wrap">
            <button type="submit" class="btn btn-primary" style="flex:1">Confirmer (${fmtDH(tot.grandTotal)})</button>
            <a class="btn btn-wa" href="https://wa.me/212661905496?text=${waTxt}" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </form>
      </div>
    </div>`);
}

function submitMatrixLead(e) {
  e.preventDefault();
  const r = window._mxReq;
  const tot = computeMatrixTotals();
  const roomsSummary = tot.details.map((bd, idx) => `Ch${idx+1} ${r.rooms[idx].type} (${bd.adl}A/${bd.c411+bd.c24}E/${bd.bb}B): ${fmtDH(bd.subtotal)}`).join(' | ');
  pushLeadToCrm({
    name: document.getElementById('mxName').value.trim(),
    phone: document.getElementById('mxPhone').value.trim(),
    email: document.getElementById('mxEmail').value.trim(),
    serviceType: r.destKey === 'NRD' ? 'Pack National' : 'Pack Voyage',
    sourcePage: 'voyages.html / Tableau Tarifs',
    offer: r.title,
    depart: r.dateLabel,
    hotel: r.hotelLabel,
    pax: tot.totalPax,
    adults: tot.totalAdl,
    enf411: tot.details.reduce((s, d) => s + d.c411, 0),
    enf24: tot.details.reduce((s, d) => s + d.c24, 0),
    bebes: tot.totalBb,
    budgetEstime: tot.grandTotal,
    note: `${roomsSummary} · Total: ${fmtDH(tot.grandTotal)} · ${document.getElementById('mxNote').value.trim()}`
  });
  closeSiteModal();
}
