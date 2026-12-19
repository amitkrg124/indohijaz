export const BRAND_LOGOS = {
  /** Enhanced horizontal lockup (metallic gold + sky arch) — primary navbar logo */
  horizontal: '/assets/aistudio/IndoHijaz_Hajj___Umrah_Travel_Logo__2__7960970d.png',
  /** Flat forest-green horizontal lockup */
  horizontalFlat: '/assets/aistudio/IndoHijaz_Hajj___Umrah_Travel_Logo_ff38c825.png',
  /** Stacked vertical emblem lockup — ideal for footer, leadership & contact cards */
  emblem: '/assets/aistudio/IndoHijaz_Pilgrimage_Travel_Emblem_8512a0f3.png',
  /** Rounded emerald-and-gold square IH icon — favicon, app icon, CTA seal & fallback */
  icon: '/assets/aistudio/IndoHijaz_Islamic_Travel_Icon_7f67d464.png',
} as const;

export const SITE_CONFIG = {
  companyName: 'IndoHijaz Pvt. Ltd.',
  shortName: 'IndoHijaz',
  tagline: 'Hajj & Umrah Pilgrimage Travel Services',
  logoUrl: BRAND_LOGOS.horizontal,
  founderName: 'Anil Kumar',
  founderTitle: 'Founder & Director',
  phones: [
    {display: '+91 98683 80240', raw: '+919868380240', whatsapp: '919868380240'},
    {display: '+91 70119 59250', raw: '+917011959250', whatsapp: '917011959250'},
  ],
  primaryWhatsapp: '919868380240',
  email: 'indohijaz7@gmail.com',
  addressLine1: '13, DDA Flats, Mata Sundari Road',
  addressLine2: 'Near Farsh Wali Masjid, New Delhi – 110002, India',
  fullAddress:
    '13, DDA Flats, Mata Sundari Road, Near Farsh Wali Masjid, New Delhi – 110002, India',
  city: 'New Delhi, India',
} as const;

export const MEDIA_ASSETS = {
  heroKaaba: '/src/assets/images/hero_kaaba_makkah_1797661354971.jpg',
  madinahGreenDome: '/src/assets/images/madinah_green_dome_1797661358788.jpg',
  haramArches: '/src/assets/images/haram_interior_arches_1797661359363.jpg',
  jabalAlNoor: '/src/assets/images/jabal_al_noor_makkah_1797661358740.jpg',
  hospitalitySuite: '/src/assets/images/makkah_hospitality_suite_1797661359611.jpg',
  courtyardWalk: '/src/assets/images/pilgrims_courtyard_walk_1797661358791.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.primaryWhatsapp}?text=${encoded}`;
}

export function buildPackageWhatsAppUrl(packageName: string, category: 'Umrah' | 'Hajj'): string {
  return buildWhatsAppUrl(
    `Assalamu Alaikum IndoHijaz Team,\n\nI would like to enquire about the ${packageName} (${category}).\nPlease share the latest schedule, accommodation options, documentation requirements, and package tariff.\n\nThank you.`
  );
}

export function buildEnquiryWhatsAppUrl(details: {
  fullName: string;
  phone: string;
  email?: string;
  interestedIn: string;
  travellers: string;
  preferredMonth: string;
  message?: string;
  packageName?: string;
}): string {
  const lines = [
    'Assalamu Alaikum IndoHijaz Team,',
    '',
    `New enquiry from: ${details.fullName}`,
    `Mobile: ${details.phone}`,
  ];
  if (details.email) {
    lines.push(`Email: ${details.email}`);
  }
  lines.push(`Interested In: ${details.interestedIn}`);
  if (details.packageName) {
    lines.push(`Package: ${details.packageName}`);
  }
  lines.push(`Number of Travellers: ${details.travellers || 'To be confirmed'}`);
  lines.push(`Preferred Travel Month: ${details.preferredMonth || 'Flexible'}`);
  if (details.message) {
    lines.push(`Message: ${details.message}`);
  }
  lines.push('', 'Please get in touch with suitable options and next steps.');
  return buildWhatsAppUrl(lines.join('\n'));
}

export function updateDocumentMeta(title: string, description: string): void {
  document.title = title;
  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) {
    descTag.setAttribute('content', description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', description);
  }
}

export function navigateTo(path: string): void {
  const clean = path.startsWith('/') ? path : `/${path}`;
  window.location.hash = `#${clean}`;
  window.scrollTo({top: 0, behavior: 'smooth'});
}
