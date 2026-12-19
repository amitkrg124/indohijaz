import {MEDIA_ASSETS} from './siteConfig';

export type PackageCategory = 'Umrah' | 'Hajj';

export interface PilgrimagePackage {
  slug: string;
  name: string;
  category: PackageCategory;
  tierLabel: string;
  shortDescription: string;
  fullOverview: string;
  image: string;
  gallery: {src: string; alt: string; caption: string}[];
  durationPlaceholder: string;
  accommodationPlaceholder: string;
  transportPlaceholder: string;
  departurePlaceholder: string;
  pricePlaceholder: string;
  suitableFor: string;
  highlights: string[];
  itineraryOutline: {step: string; title: string; detail: string}[];
  policyNotes: {title: string; content: string}[];
}

export const UMRAH_PACKAGES: PilgrimagePackage[] = [
  {
    slug: 'economy-umrah-package',
    name: 'Economy Umrah Package',
    category: 'Umrah',
    tierLabel: 'Economy',
    shortDescription:
      'Practical and thoughtfully organized Umrah arrangements designed for pilgrims seeking value-conscious travel with clear guidance.',
    fullOverview:
      'The Economy Umrah Package is structured for individuals and families wishing to perform Umrah comfortably within a sensible budget. Exact travel dates, hotel categories, meal preferences, and transport schedules are confirmed upon enquiry according to seasonal availability and official regulations.',
    image: MEDIA_ASSETS.haramArches,
    gallery: [
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Symmetrical white marble arches and courtyard colonnade',
        caption: 'Peaceful sanctuary colonnades reflecting classical architecture',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram and the Holy Kaaba in Makkah at dusk',
        caption: 'Masjid al-Haram courtyard in Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi and the Green Dome in Madinah',
        caption: 'Morning calm at Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble walkway with geometric lattice screen',
        caption: 'Shaded walkways and resting areas',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor desert mountain near Makkah',
        caption: 'Historic landscape near Makkah',
      },
    ],
    durationPlaceholder: 'To be confirmed on enquiry',
    accommodationPlaceholder: 'Shared / Economy category (shared on enquiry)',
    transportPlaceholder: 'Ground transfers coordinated (details on enquiry)',
    departurePlaceholder: 'New Delhi (subject to schedule)',
    pricePlaceholder: 'Shared on enquiry',
    suitableFor: 'First-time pilgrims, students, and budget-conscious families',
    highlights: [
      'Guided pre-departure briefing and checklist overview',
      'Documentation assistance as per current travel requirements',
      'Accommodation options in Makkah and Madinah confirmed before booking',
      'Local transfer coordination subject to finalized itinerary',
      'Direct phone and WhatsApp assistance from our New Delhi office',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Pre-Departure Preparation & Delhi Briefing',
        detail:
          'Confirmation of travel dates, document review, and practical guidance before departure from New Delhi (or agreed hub).',
      },
      {
        step: 'Stage 02',
        title: 'Arrival & Makkah Stay',
        detail:
          'Check-in to confirmed accommodation and time for Umrah rites with orientation guidance as scheduled.',
      },
      {
        step: 'Stage 03',
        title: 'Transfer to Madinah',
        detail:
          'Coordinated intercity transfer to Madinah for stay near Masjid an-Nabawi, based on confirmed package plan.',
      },
      {
        step: 'Stage 04',
        title: 'Return Journey to India',
        detail:
          'Departure transfer coordination and return flight schedule as confirmed on the issued itinerary.',
      },
    ],
    policyNotes: [
      {
        title: 'Pricing & Availability',
        content:
          'Package tariffs vary based on travel season, room sharing preference, hotel distance, and airline fares at the time of booking. Final quotes are shared in writing before confirmation.',
      },
      {
        title: 'Visas & Official Approvals',
        content:
          'Visa issuance, entry permissions, and health requirements are governed strictly by the competent authorities and are never guaranteed prior to official approval.',
      },
      {
        title: 'Cancellations & Changes',
        content:
          'Amendment and cancellation terms depend on airline, hotel, and local supplier conditions applicable to your confirmed itinerary. Full terms are shared prior to payment.',
      },
    ],
  },
  {
    slug: 'standard-umrah-package',
    name: 'Standard Umrah Package',
    category: 'Umrah',
    tierLabel: 'Standard',
    shortDescription:
      'Balanced comfort and attentive coordination across Makkah and Madinah, suited for couples, small families, and regular travellers.',
    fullOverview:
      'Our Standard Umrah Package focuses on balanced comfort, clear communication, and smooth day-to-day coordination. Every arrangement—including room configuration, transfer timing, and optional Ziyarat coordination—is discussed openly with you before confirmation.',
    image: MEDIA_ASSETS.madinahGreenDome,
    gallery: [
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi and the Green Dome in Madinah during morning light',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'The Holy Kaaba inside Masjid al-Haram at twilight',
        caption: 'The Holy Kaaba, Makkah',
      },
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Clean minimalist hotel room in warm ivory tones',
        caption: 'Representative understated room ambiance',
      },
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Classical mosque courtyard arches and marble floor',
        caption: 'Serene sanctuary architecture',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble corridor with sunlight shadows',
        caption: 'Tranquil courtyard walkway',
      },
    ],
    durationPlaceholder: 'To be confirmed on enquiry',
    accommodationPlaceholder: 'Standard category (details shared on enquiry)',
    transportPlaceholder: 'AC coach / shared transfers (confirmed on booking)',
    departurePlaceholder: 'New Delhi / requested city',
    pricePlaceholder: 'Shared on enquiry',
    suitableFor: 'Couples, families, and returning pilgrims',
    highlights: [
      'Balanced accommodation selection discussed transparently before booking',
      'End-to-end itinerary planning assistance from our New Delhi team',
      'Documentation checklist and submission guidance',
      'Optional Ziyarat visit coordination subject to local schedule',
      'Responsive support before departure and throughout the stay',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Consultation & Documentation Review',
        detail:
          'One-on-one discussion to confirm traveller count, preferred travel window, room preference, and passport readiness.',
      },
      {
        step: 'Stage 02',
        title: 'Makkah Stay & Umrah Guidance',
        detail:
          'Arrival transfer to Makkah accommodation with clear check-in assistance and time reserved for prayers and Umrah.',
      },
      {
        step: 'Stage 03',
        title: 'Madinah Stay & Courtyard Reflection',
        detail:
          'Coordinated travel to Madinah for stay close to Masjid an-Nabawi, with optional local heritage visits as scheduled.',
      },
      {
        step: 'Stage 04',
        title: 'Departure & Post-Trip Support',
        detail:
          'Organized airport transfer and return journey coordination back to India.',
      },
    ],
    policyNotes: [
      {
        title: 'Accommodation Disclaimer',
        content:
          'Hotel names, room categories, and walking distances are shared in your personalized proposal prior to confirmation and remain subject to real-time availability.',
      },
      {
        title: 'Flight & Baggage Information',
        content:
          'Flight carriers, routes, stopovers, and baggage allowances are determined by the selected fare at the time of ticket issuance.',
      },
      {
        title: 'Special Assistance',
        content:
          'If travellers require wheelchair assistance, ground-floor access, or dietary considerations, please notify our team during enquiry so suitable arrangements can be explored.',
      },
    ],
  },
  {
    slug: 'premium-umrah-package',
    name: 'Premium Umrah Package',
    category: 'Umrah',
    tierLabel: 'Premium',
    shortDescription:
      'Elevated hospitality preferences, flexible scheduling, and personalized coordination crafted for a peaceful, unhurried pilgrimage.',
    fullOverview:
      'Designed for pilgrims who prefer heightened comfort, convenient hotel proximity options, and bespoke itinerary attention. We tailor room preferences, private transfer requests, and departure windows according to your family’s needs and seasonal availability.',
    image: MEDIA_ASSETS.hospitalitySuite,
    gallery: [
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Minimalist luxury hotel suite prepared for pilgrimage travellers',
        caption: 'Calm, understated suite hospitality aesthetic',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram and the Holy Kaaba in Makkah at dusk',
        caption: 'Masjid al-Haram, Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi Green Dome in Madinah',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble promenade with latticework light',
        caption: 'Quiet sanctuary courtyard',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor mountain near Makkah at golden hour',
        caption: 'Historic hills surrounding Makkah',
      },
    ],
    durationPlaceholder: 'Custom / Confirmed on enquiry',
    accommodationPlaceholder: 'Upgraded category options (shared on enquiry)',
    transportPlaceholder: 'Private or upgraded transfer options',
    departurePlaceholder: 'Flexible departure dates on request',
    pricePlaceholder: 'Shared on enquiry',
    suitableFor: 'Senior citizens, families, and travellers seeking tailored comfort',
    highlights: [
      'Higher-comfort accommodation options quoted individually on request',
      'Private ground transfer coordination options in Makkah and Madinah',
      'Flexible travel date planning based on airline and room availability',
      'Priority communication channel with our New Delhi desk',
      'Dedicated coordination support for senior citizens and mobility needs',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Tailored Itinerary Design',
        detail:
          'Personal consultation to align travel dates, preferred proximity to the Haram, room layout, and pace of stay.',
      },
      {
        step: 'Stage 02',
        title: 'Makkah Stay',
        detail:
          'Private or coordinated transfer to your confirmed accommodation with unhurried scheduling for worship.',
      },
      {
        step: 'Stage 03',
        title: 'Madinah Stay',
        detail:
          'Comfort-focused transfer to Madinah with optional guided heritage sightseeing as agreed.',
      },
      {
        step: 'Stage 04',
        title: 'Smooth Return Arrangements',
        detail:
          'Confirmed return transfers and flight itinerary assistance back to India.',
      },
    ],
    policyNotes: [
      {
        title: 'Custom Quotations',
        content:
          'Premium arrangements are priced individually after understanding your dates, hotel preference, room occupancy, and airline class.',
      },
      {
        title: 'Availability Notice',
        content:
          'Proximity rooms and peak-season suites carry limited inventory and require early enquiry prior to final confirmation.',
      },
    ],
  },
  {
    slug: 'family-umrah-package',
    name: 'Family Umrah Package',
    category: 'Umrah',
    tierLabel: 'Family',
    shortDescription:
      'Coordinated rooming, comfortable pacing, and attentive assistance tailored for multi-generational families travelling together.',
    fullOverview:
      'Performing Umrah alongside parents, children, and extended family calls for thoughtful pacing and reliable room coordination. Our Family Umrah Package keeps the entire household organized together—from documentation reminders to room configurations and local transfers.',
    image: MEDIA_ASSETS.courtyardWalk,
    gallery: [
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Serene shaded marble promenade with soft afternoon light',
        caption: 'Peaceful spaces suited for unhurried family travel',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram courtyard at dusk',
        caption: 'Masjid al-Haram, Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi Green Dome',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Warm minimalist hotel suite interior',
        caption: 'Comfortable family room planning',
      },
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Grand mosque marble arches',
        caption: 'Quiet sanctuary colonnade',
      },
    ],
    durationPlaceholder: 'Flexible / Confirmed on enquiry',
    accommodationPlaceholder: 'Adjacent / family room options (on enquiry)',
    transportPlaceholder: 'Private vehicle or group transfer options',
    departurePlaceholder: 'School holidays & preferred family dates',
    pricePlaceholder: 'Shared on enquiry',
    suitableFor: 'Parents, children, couples, and multi-generational households',
    highlights: [
      'Family rooming requests coordinated carefully subject to hotel stock',
      'Senior- and child-friendly itinerary pacing discussions',
      'Consolidated documentation checklist for all family members',
      'Private family transfer options available on request',
      'Single point of contact in New Delhi for smooth communication',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Household Planning Call',
        detail:
          'Review travellers’ ages, mobility requirements, room sharing needs, and preferred school or work holiday dates.',
      },
      {
        step: 'Stage 02',
        title: 'Coordinated Makkah Stay',
        detail:
          'Checked-in together with clear guidance on timings and rest windows for elders and children.',
      },
      {
        step: 'Stage 03',
        title: 'Madinah Stay & Heritage Time',
        detail:
          'Calm stay in Madinah with flexible local transport options for family convenience.',
      },
      {
        step: 'Stage 04',
        title: 'Return Journey',
        detail:
          'Assisted airport transfer planning suitable for families travelling with luggage.',
      },
    ],
    policyNotes: [
      {
        title: 'Child & Senior Traveller Notes',
        content:
          'Please share ages of children and any mobility assistance needs during enquiry so airlines and hotels can be consulted appropriately.',
      },
      {
        title: 'Rooming Requests',
        content:
          'Connecting or adjacent rooms are requested with hotels upon booking and remain subject to final hotel allocation.',
      },
    ],
  },
  {
    slug: 'ramadan-umrah-package',
    name: 'Ramadan Umrah Package',
    category: 'Umrah',
    tierLabel: 'Ramadan',
    shortDescription:
      'Seasonal arrangements for pilgrims wishing to experience the blessed month of Ramadan in Makkah and Madinah.',
    fullOverview:
      'Ramadan is a deeply sought-after period for Umrah, and hotel, flight, and transport capacity fills earlier than usual. We advise early enquiry to review available dates across the first, middle, or final ten nights subject to prevailing regulations and seasonal pricing.',
    image: MEDIA_ASSETS.heroKaaba,
    gallery: [
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram and the Holy Kaaba at serene evening twilight',
        caption: 'Evening tranquility at Masjid al-Haram',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi in Madinah during early morning light',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Symmetrical marble colonnades and arches',
        caption: 'Grand courtyard colonnade',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor desert peak near Makkah',
        caption: 'Landscape near Makkah',
      },
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Calm hotel suite interior in warm ivory',
        caption: 'Restful seasonal accommodation style',
      },
    ],
    durationPlaceholder: 'Seasonal options (to be confirmed)',
    accommodationPlaceholder: 'Subject to Ramadan availability (on enquiry)',
    transportPlaceholder: 'Scheduled seasonal transfers (on enquiry)',
    departurePlaceholder: 'Early / Mid / Last Ashra options',
    pricePlaceholder: 'Shared on enquiry',
    suitableFor: 'Individuals and families planning seasonal Ramadan pilgrimage',
    highlights: [
      'Early planning guidance for peak Ramadan travel windows',
      'Options across early, middle, or late Ramadan subject to stock',
      'Transparent disclosure of seasonal meal and transfer arrangements',
      'Clear communication regarding official crowd and entry advisories',
      'Direct support from New Delhi before and during travel',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Early Date & Availability Check',
        detail:
          'Review preferred Ramadan ashra, traveller count, and live accommodation and flight options.',
      },
      {
        step: 'Stage 02',
        title: 'Documentation & Preparation',
        detail:
          'Complete passport and visa submission guidelines well ahead of peak seasonal timelines.',
      },
      {
        step: 'Stage 03',
        title: 'Makkah & Madinah Stay',
        detail:
          'Seasonal stay structured around prayer schedules, Suhoor/Iftar timing, and coordinated transfers.',
      },
      {
        step: 'Stage 04',
        title: 'Return Travel',
        detail:
          'Pre-planned airport transfer timing accounting for peak seasonal road movement.',
      },
    ],
    policyNotes: [
      {
        title: 'Peak Season Terms',
        content:
          'Ramadan arrangements typically carry stricter airline and hotel deposit, modification, and cancellation rules. All applicable terms are confirmed before booking.',
      },
      {
        title: 'No Guaranteed Availability',
        content:
          'Room categories, proximity, and travel dates remain subject to live inventory and official pilgrimage regulations.',
      },
    ],
  },
];

export const HAJJ_PACKAGES: PilgrimagePackage[] = [
  {
    slug: 'hajj-package',
    name: 'Hajj Package',
    category: 'Hajj',
    tierLabel: 'Enquiry Open',
    shortDescription:
      'General Hajj pilgrimage enquiry option for Indian travellers seeking information on documentation, schedules, and official procedures.',
    fullOverview:
      'Hajj arrangements, quotas, eligibility criteria, timelines, and booking permissions are strictly governed by the relevant official authorities and government regulations. Through this enquiry option, our team shares verified updates and assists you in understanding available options once officially confirmed.',
    image: MEDIA_ASSETS.heroKaaba,
    gallery: [
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'The Holy Kaaba inside Masjid al-Haram at twilight',
        caption: 'Masjid al-Haram and the Holy Kaaba, Makkah',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor desert mountain near Makkah',
        caption: 'Jabal al-Noor near Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi Green Dome, Madinah',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Classical mosque courtyard arches',
        caption: 'Architectural serenity of the sanctuaries',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble promenade',
        caption: 'Resting colonnades',
      },
    ],
    durationPlaceholder: 'Subject to official Hajj schedule',
    accommodationPlaceholder: 'Confirmed per official category & approval',
    transportPlaceholder: 'Arranged per official pilgrimage logistics',
    departurePlaceholder: 'New Delhi / designated embarkation point',
    pricePlaceholder: 'Shared upon official notification',
    suitableFor: 'Individuals, couples, and families planning Hajj',
    highlights: [
      'Preliminary registration of interest and consultation',
      'Information on standard eligibility and passport readiness',
      'Updates shared as official guidelines and timelines are announced',
      'Guidance regarding documentation organization',
      'Transparent disclaimer regarding official quota and regulatory approvals',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Expression of Interest',
        detail:
          'Connect with our New Delhi office to discuss your travel plans and understand current regulatory prerequisites.',
      },
      {
        step: 'Stage 02',
        title: 'Documentation Readiness',
        detail:
          'Check passport validity, identity records, and applicable health requirements as announced by authorities.',
      },
      {
        step: 'Stage 03',
        title: 'Official Schedule & Category Confirmation',
        detail:
          'Once applicable approvals and allocations are confirmed, final package details and schedules are shared in writing.',
      },
      {
        step: 'Stage 04',
        title: 'Pre-Departure Orientation',
        detail:
          'Practical travel briefing covering luggage, schedule, and coordination contacts prior to departure.',
      },
    ],
    policyNotes: [
      {
        title: 'Official Regulation Notice',
        content:
          'Hajj package arrangements, availability, eligibility, pricing, and booking permissions are strictly subject to prevailing official regulations, quotas, and government approvals. Submitting an enquiry does not constitute a confirmed Hajj booking.',
      },
    ],
  },
  {
    slug: 'economy-hajj-package',
    name: 'Economy Hajj Package',
    category: 'Hajj',
    tierLabel: 'Economy',
    shortDescription:
      'Value-oriented Hajj enquiry category focusing on essential pilgrimage arrangements subject to official regulations and availability.',
    fullOverview:
      'Designed for pilgrims registering interest in an economical Hajj arrangement. Final accommodation zones, meal schedules, ground transport, and exact duration are confirmed only upon official approval and allocation.',
    image: MEDIA_ASSETS.jabalAlNoor,
    gallery: [
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor desert terrain near Makkah',
        caption: 'Historic Makkah valley landscape',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram at dusk',
        caption: 'Masjid al-Haram, Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi in Madinah',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'White marble mosque arches',
        caption: 'Sanctuary arches',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble courtyard',
        caption: 'Shaded courtyard walkway',
      },
    ],
    durationPlaceholder: 'Subject to official schedule',
    accommodationPlaceholder: 'Economy category (subject to approval)',
    transportPlaceholder: 'Authorized Hajj group transport',
    departurePlaceholder: 'New Delhi / designated hub',
    pricePlaceholder: 'Shared upon official release',
    suitableFor: 'Pilgrims seeking essential, thoughtfully guided Hajj arrangements',
    highlights: [
      'Register interest early to receive verified package updates',
      'Clear explanation of essential inclusions vs. optional services',
      'Documentation checklist support for Indian passport holders',
      'Honest communication with zero hidden assumptions',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Register Enquiry',
        detail: 'Share preferred category, traveller count, and contact details with our team.',
      },
      {
        step: 'Stage 02',
        title: 'Eligibility & Document Check',
        detail: 'Review official requirements once published for the upcoming Hajj season.',
      },
      {
        step: 'Stage 03',
        title: 'Final Package Review',
        detail: 'Confirm approved accommodations, transfers, and departure dates before commitment.',
      },
    ],
    policyNotes: [
      {
        title: 'Regulatory Subjectivity',
        content:
          'All Hajj services, camp arrangements, and transport schedules remain strictly subject to official permissions, allocations, and regulatory approvals.',
      },
    ],
  },
  {
    slug: 'standard-hajj-package',
    name: 'Standard Hajj Package',
    category: 'Hajj',
    tierLabel: 'Standard',
    shortDescription:
      'Balanced comfort and attentive coordination for Hajj pilgrims, subject to applicable official approvals and seasonal release.',
    fullOverview:
      'An enquiry category for pilgrims looking for balanced comfort in hotel selections and organized support throughout the Hajj journey. Final details are communicated strictly in accordance with approved official guidelines.',
    image: MEDIA_ASSETS.haramArches,
    gallery: [
      {
        src: MEDIA_ASSETS.haramArches,
        alt: 'Grand mosque marble arches and sunlit courtyard',
        caption: 'Classical sanctuary courtyard',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'The Holy Kaaba in Makkah',
        caption: 'Masjid al-Haram, Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi in Madinah',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Minimalist serene hotel suite',
        caption: 'Representative understated stay atmosphere',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor mountain near Makkah',
        caption: 'Jabal al-Noor near Makkah',
      },
    ],
    durationPlaceholder: 'Subject to official schedule',
    accommodationPlaceholder: 'Standard category (confirmed on release)',
    transportPlaceholder: 'Authorized Hajj transport arrangements',
    departurePlaceholder: 'New Delhi / designated hub',
    pricePlaceholder: 'Shared upon official release',
    suitableFor: 'Couples and families planning organized Hajj travel',
    highlights: [
      'Early consultation with our New Delhi office',
      'Balanced accommodation options reviewed transparently',
      'Structured communication throughout preparation stages',
      'Clear regulatory disclosures before any payment or commitment',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Initial Consultation',
        detail: 'Discuss group size, family preferences, and timeline readiness.',
      },
      {
        step: 'Stage 02',
        title: 'Compliance & Documentation',
        detail: 'Prepare necessary records per current Indian and host-country requirements.',
      },
      {
        step: 'Stage 03',
        title: 'Confirmed Itinerary Briefing',
        detail: 'Review final approved schedule, rooming, and travel advisories.',
      },
    ],
    policyNotes: [
      {
        title: 'Important Notice',
        content:
          'IndoHijaz Pvt. Ltd. shares Hajj package pricing, duration, and accommodation specifics strictly after official regulations, quotas, and partner confirmations are issued.',
      },
    ],
  },
  {
    slug: 'premium-hajj-package',
    name: 'Premium Hajj Package',
    category: 'Hajj',
    tierLabel: 'Premium',
    shortDescription:
      'Higher-comfort Hajj enquiry category with attentive personal coordination, subject to official Hajj regulations and allocations.',
    fullOverview:
      'Intended for travellers and senior citizens enquiring about elevated comfort levels, shorter walking distances where officially available, and dedicated personal coordination. All arrangements depend entirely on official regulations and approvals.',
    image: MEDIA_ASSETS.hospitalitySuite,
    gallery: [
      {
        src: MEDIA_ASSETS.hospitalitySuite,
        alt: 'Minimalist luxury hotel suite in warm neutral tones',
        caption: 'Representative calm hospitality suite',
      },
      {
        src: MEDIA_ASSETS.heroKaaba,
        alt: 'Masjid al-Haram and the Holy Kaaba at dusk',
        caption: 'Masjid al-Haram, Makkah',
      },
      {
        src: MEDIA_ASSETS.madinahGreenDome,
        alt: 'Masjid an-Nabawi Green Dome',
        caption: 'Masjid an-Nabawi, Madinah',
      },
      {
        src: MEDIA_ASSETS.courtyardWalk,
        alt: 'Shaded marble promenade',
        caption: 'Tranquil courtyard walkway',
      },
      {
        src: MEDIA_ASSETS.jabalAlNoor,
        alt: 'Jabal al-Noor desert peak',
        caption: 'Historic Makkah hills',
      },
    ],
    durationPlaceholder: 'Subject to official schedule',
    accommodationPlaceholder: 'Upgraded category (subject to approval)',
    transportPlaceholder: 'Upgraded authorized transport options',
    departurePlaceholder: 'New Delhi / designated hub',
    pricePlaceholder: 'Shared upon official release',
    suitableFor: 'Senior pilgrims and travellers preferring dedicated comfort',
    highlights: [
      'Direct enquiry desk for priority updates and guidance',
      'Mobility and comfort considerations noted from the first conversation',
      'Transparent disclosure of every confirmed inclusion before booking',
      'Subject to official government rules, quotas, and timelines',
    ],
    itineraryOutline: [
      {
        step: 'Stage 01',
        title: 'Dedicated Consultation',
        detail: 'Understand specific comfort, accessibility, and family requirements.',
      },
      {
        step: 'Stage 02',
        title: 'Official Notification & Options',
        detail: 'Receive verified options when official Hajj allocations and pricing are announced.',
      },
      {
        step: 'Stage 03',
        title: 'Pre-Departure Readiness',
        detail: 'Detailed personal briefing covering documentation, luggage, and itinerary contacts.',
      },
    ],
    policyNotes: [
      {
        title: 'Official Compliance Disclaimer',
        content:
          'All Hajj category offerings, proximity options, and durations depend exclusively on official regulations, quotas, and approvals applicable for the given pilgrimage year.',
      },
    ],
  },
];

export const ALL_PACKAGES: PilgrimagePackage[] = [...UMRAH_PACKAGES, ...HAJJ_PACKAGES];

export interface SacredDestination {
  name: string;
  city: string;
  description: string;
  image: string;
  alt: string;
}

export const SACRED_DESTINATIONS: SacredDestination[] = [
  {
    name: 'Masjid al-Haram',
    city: 'Makkah al-Mukarramah',
    description:
      'The Grand Mosque encompassing the Holy Kaaba, drawing millions of pilgrims in quiet unity and devotion across the year.',
    image: MEDIA_ASSETS.haramArches,
    alt: 'Grand classical marble arches of a sanctuary courtyard evoking Masjid al-Haram',
  },
  {
    name: 'The Holy Kaaba',
    city: 'Heart of Makkah',
    description:
      'The spiritual focal point toward which Muslims worldwide turn in prayer, and the centre of Tawaf during Hajj and Umrah.',
    image: MEDIA_ASSETS.heroKaaba,
    alt: 'The Holy Kaaba inside Masjid al-Haram courtyard illuminated gently at dusk',
  },
  {
    name: 'Masjid an-Nabawi',
    city: 'Al-Madinah al-Munawwarah',
    description:
      'The Prophet’s Mosque, celebrated for its tranquil marble courtyards, graceful shading umbrellas, and serene atmosphere of reflection.',
    image: MEDIA_ASSETS.madinahGreenDome,
    alt: 'Masjid an-Nabawi courtyard and minarets in Madinah under soft morning light',
  },
  {
    name: 'The Green Dome',
    city: 'Madinah',
    description:
      'An enduring architectural emblem rising gently above Masjid an-Nabawi, welcoming visitors to Madinah with deep reverence.',
    image: MEDIA_ASSETS.courtyardWalk,
    alt: 'Shaded marble promenade and lattice shadows recalling peaceful courtyards in Madinah',
  },
  {
    name: 'Jabal al-Noor',
    city: 'Near Makkah',
    description:
      'The Mountain of Light rising above the arid valley outside Makkah, home to the historic Cave of Hira overlooking the plains.',
    image: MEDIA_ASSETS.jabalAlNoor,
    alt: 'Jabal al-Noor desert mountain rising against pale late-afternoon skies near Makkah',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Personalized Travel Assistance',
    description:
      'Direct conversations with our New Delhi desk to understand your family’s dates, comfort preferences, and pace before suggesting any option.',
  },
  {
    number: '02',
    title: 'Transparent Package Information',
    description:
      'Clear written proposals outlining what is confirmed, what remains optional, and what depends on seasonal availability or regulations.',
  },
  {
    number: '03',
    title: 'Accommodation Coordination',
    description:
      'Thoughtful guidance on hotel categories, room sharing preferences, and proximity options in both Makkah and Madinah prior to confirmation.',
  },
  {
    number: '04',
    title: 'Travel & Transport Assistance',
    description:
      'Organized planning for flights, airport transfers, and intercity journeys suited to individuals, families, and senior travellers.',
  },
  {
    number: '05',
    title: 'Dedicated Customer Support',
    description:
      'Reachable phone and WhatsApp contact numbers so you always know who to speak with while preparing and planning your trip.',
  },
  {
    number: '06',
    title: 'Guidance Throughout Your Journey',
    description:
      'Practical orientation checklists covering documentation, packing readiness, and key itinerary details ahead of departure.',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Choose Your Package',
    description:
      'Explore available Hajj and Umrah categories and identify the style of travel that aligns with your family’s priorities.',
  },
  {
    step: '02',
    title: 'Connect With Us',
    description:
      'Discuss preferred travel months, number of travellers, and accommodation preferences with our New Delhi team.',
  },
  {
    step: '03',
    title: 'Complete Documentation',
    description:
      'Receive structured assistance regarding required passports, photos, forms, and applicable booking documentation.',
  },
  {
    step: '04',
    title: 'Prepare for Your Journey',
    description:
      'Review your confirmed itinerary, hotel details, transport plan, and practical travel guidance before departure.',
  },
];

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'Umrah Package Coordination',
    description:
      'Structured planning for Economy, Standard, Premium, Family, and Ramadan Umrah categories departing from New Delhi or requested hubs across India.',
    note: 'Details shared on enquiry',
  },
  {
    number: '02',
    title: 'Hajj Enquiry & Advisory',
    description:
      'Clear guidance regarding Hajj preparation timelines, documentation readiness, and official regulation updates prior to booking.',
    note: 'Subject to official approvals',
  },
  {
    number: '03',
    title: 'Documentation & Visa Guidance',
    description:
      'Step-by-step checklists and assistance preparing travel documents required by the respective authorities. Final visa approvals remain solely with the issuing authorities.',
    note: 'No approval guarantees implied',
  },
  {
    number: '04',
    title: 'Accommodation & Rooming Support',
    description:
      'Coordination of room configurations—including family, double, triple, or quad preferences—subject to live hotel availability in Makkah and Madinah.',
    note: 'Confirmed prior to booking',
  },
  {
    number: '05',
    title: 'Ground Transport Planning',
    description:
      'Assistance arranging airport transfers and Makkah–Madinah intercity travel, with private or group options discussed openly during enquiry.',
    note: 'Tailored to group size',
  },
  {
    number: '06',
    title: 'Senior Citizen & Family Care Planning',
    description:
      'Special attention to itinerary pacing, wheelchair assistance requests, and accessible room queries when planning for elders and multi-generational households.',
    note: 'Notify during enquiry',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is included in an Umrah package?',
    answer:
      'Specific inclusions vary by package category and travel season. Generally, a complete written proposal outlines flight details, accommodation category in Makkah and Madinah, ground transfer arrangements, documentation assistance, and meal plans if selected. Exact inclusions are always confirmed in writing prior to booking.',
  },
  {
    question: 'How can I book an Umrah package?',
    answer:
      'Start by selecting a preferred category and contacting our team via phone, WhatsApp, or the website enquiry form. We will discuss your preferred travel dates, traveller count, and budget before sharing a clear written proposal and step-by-step booking instructions.',
  },
  {
    question: 'What is the difference between Hajj and Umrah?',
    answer:
      'Hajj is a mandatory pilgrimage (for those who are able) performed during specific days of the Islamic month of Dhul Hijjah and is governed by official quotas, timelines, and government regulations. Umrah is a voluntary pilgrimage that can generally be performed throughout most of the year subject to prevailing visa policies.',
  },
  {
    question: 'Do you provide family Umrah packages?',
    answer:
      'Yes. We assist families and multi-generational households in planning coordinated rooming requests, comfortable pacing for elders and children, and optional private transfers. Please share traveller ages and requirements when enquiring.',
  },
  {
    question: 'What documents are required for Umrah?',
    answer:
      'Requirements typically include a valid Indian passport (with sufficient remaining validity per prevailing rules), recent passport-sized photographs, applicable vaccination records if mandated, and supporting identity details. Exact documentation checklists are confirmed at the time of your enquiry as official rules can change.',
  },
  {
    question: 'Can I enquire about customized packages?',
    answer:
      'Yes. Families, couples, and small groups can request customized travel dates, preferred room configurations, or alternative departure cities. Our team reviews live availability and shares a tailored proposal accordingly.',
  },
  {
    question: 'How can I get information about Hajj booking?',
    answer:
      'Please reach out via our Hajj Packages page, WhatsApp, or phone numbers. Our team provides updates on eligibility requirements, document readiness, and available categories strictly in accordance with the relevant official regulations and approvals.',
  },
  {
    question: 'How can I contact IndoHijaz?',
    answer:
      'You can call us on +91 98683 80240 or +91 70119 59250, email indohijaz7@gmail.com, message us on WhatsApp, or visit our office at 13, DDA Flats, Mata Sundari Road, Near Farsh Wali Masjid, New Delhi – 110002, India.',
  },
];
