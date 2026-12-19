import React, {useState} from 'react';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  SITE_CONFIG,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
  navigateTo,
} from '../data/siteConfig';
import {
  UMRAH_PACKAGES,
  HAJJ_PACKAGES,
  WHY_CHOOSE_ITEMS,
  JOURNEY_STEPS,
  SACRED_DESTINATIONS,
  FAQ_ITEMS,
} from '../data/packages';
import {PackageCard} from '../components/PackageCard';
import {SafeImage} from '../components/SafeImage';
import {BrandMark} from '../components/BrandMark';

export const HomePage: React.FC = () => {
  const [quickJourney, setQuickJourney] = useState<'Umrah' | 'Hajj'>('Umrah');
  const [quickMonth, setQuickMonth] = useState('Flexible / Undecided');
  const [quickTravellers, setQuickTravellers] = useState('2 Travellers');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = quickJourney === 'Umrah' ? '/umrah-packages' : '/hajj-packages';
    navigateTo(target);
  };

  return (
    <div>
      {/* SECTION 2: HERO SECTION WITH FIXED PARALLAX */}
      <section className="relative min-h-[88vh] flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-[#0B2F27]">
        {/* Background Layer */}
        <div
          className="absolute inset-0 z-0 hero-parallax"
          style={{backgroundImage: `url(${MEDIA_ASSETS.heroKaaba})`}}
          aria-hidden="true"
        />
        {/* Measured Directional Contrast Overlays — deep on text side, open over the Kaaba */}
        <div
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#061c17]/92 via-[#092821]/72 to-[#0B2F27]/22"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#061c17]/70 via-transparent to-[#061c17]/82"
          aria-hidden="true"
        />

        {/* Dignified High-Contrast Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-center py-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E2C278] mb-5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
              IndoHijaz Pvt. Ltd. · New Delhi, India
            </p>
            <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.5)]">
              Your Sacred Journey Begins With Us.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#FAF8F1] max-w-xl drop-shadow-[0_1px_12px_rgba(0,0,0,0.55)]">
              Experience a spiritually fulfilling Hajj and Umrah journey with thoughtfully arranged
              pilgrimage packages, dedicated assistance and care at every step.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#/umrah-packages"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/umrah-packages');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D4B063] text-[#08201b] text-sm font-semibold rounded-sm shadow-sm hover:bg-[#e1c079] transition-colors whitespace-nowrap"
              >
                Explore Umrah Packages
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#061c17]/55 backdrop-blur-sm border border-[#FAF8F1]/65 text-white text-sm font-medium rounded-sm hover:bg-[#061c17]/80 transition-colors whitespace-nowrap"
              >
                Talk to Our Team
              </a>
            </div>

            <p className="mt-7 text-xs sm:text-sm tracking-wide text-[#FAF8F1] flex items-center gap-2 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
              <ShieldCheck className="w-4 h-4 text-[#E2C278] shrink-0" />
              <span>Guidance, Care &amp; Assistance Throughout Your Sacred Journey.</span>
            </p>
          </div>
        </div>

        {/* Floating Quick Enquiry Selector Bar (Atlas-inspired clean borderless inputs) */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <form
            onSubmit={handleQuickSearch}
            className="bg-white rounded-lg shadow-md border border-[#242824]/8 p-2 sm:p-2.5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center max-w-4xl"
          >
            <div className="md:col-span-4 px-4 py-2 md:border-r border-[#242824]/10">
              <label
                htmlFor="hero-journey"
                className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#555A54]"
              >
                Pilgrimage
              </label>
              <select
                id="hero-journey"
                value={quickJourney}
                onChange={(e) => setQuickJourney(e.target.value as 'Umrah' | 'Hajj')}
                className="w-full mt-0.5 text-sm font-medium text-[#0B2F27] bg-transparent outline-none border-none cursor-pointer"
              >
                <option value="Umrah">Umrah Packages</option>
                <option value="Hajj">Hajj Packages</option>
              </select>
            </div>

            <div className="md:col-span-3 px-4 py-2 md:border-r border-[#242824]/10">
              <label
                htmlFor="hero-month"
                className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#555A54]"
              >
                Preferred Month
              </label>
              <select
                id="hero-month"
                value={quickMonth}
                onChange={(e) => setQuickMonth(e.target.value)}
                className="w-full mt-0.5 text-sm font-medium text-[#0B2F27] bg-transparent outline-none border-none cursor-pointer"
              >
                <option>Flexible / Undecided</option>
                <option>Ramadan Season</option>
                <option>Hajj Season</option>
                <option>January – March</option>
                <option>April – June</option>
                <option>July – September</option>
                <option>October – December</option>
              </select>
            </div>

            <div className="md:col-span-3 px-4 py-2">
              <label
                htmlFor="hero-guests"
                className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#555A54]"
              >
                Travellers
              </label>
              <select
                id="hero-guests"
                value={quickTravellers}
                onChange={(e) => setQuickTravellers(e.target.value)}
                className="w-full mt-0.5 text-sm font-medium text-[#0B2F27] bg-transparent outline-none border-none cursor-pointer"
              >
                <option>1 Traveller</option>
                <option>2 Travellers</option>
                <option>Family (3–6)</option>
                <option>Group (7+)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-12 inline-flex items-center justify-center gap-2 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Explore</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* SECTION 3: INTRODUCTION TO INDOHIJAZ */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[440px] overflow-hidden bg-[#0B2F27]">
              <SafeImage
                src={MEDIA_ASSETS.courtyardWalk}
                alt="Peaceful shaded marble promenade with stone mashrabiya lattice shadows"
                fallbackTitle="IndoHijaz Pvt. Ltd."
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-3">
                About IndoHijaz
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] font-semibold text-[#0B2F27]">
                Your Trusted Companion for the Sacred Journey
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#242824]/85 max-w-2xl">
                {SITE_CONFIG.companyName} is a New Delhi-based travel company dedicated to Hajj and
                Umrah pilgrimage services for travellers across India. Whether you are embarking on
                your first Umrah, travelling with elderly parents, or organizing a family journey,
                we focus on clear communication, proper preparation, and personal assistance at
                every stage.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#555A54] max-w-2xl">
                Guided by {SITE_CONFIG.founderTitle} <strong className="font-semibold text-[#242824]">{SITE_CONFIG.founderName}</strong>,
                our office near Mata Sundari Road believes a pilgrimage deserves honest
                expectations, careful coordination, and calm hospitality—never confusing terms or
                unrealistic promises.
              </p>

              <div className="mt-8 pt-6 border-t border-[#242824]/12 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm">
                <div>
                  <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Office Location
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[#0B2F27] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#9D7C3B]" />
                    Mata Sundari Road, New Delhi
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Leadership
                  </span>
                  <span className="mt-1 block text-[#0B2F27] font-medium">
                    {SITE_CONFIG.founderName}, {SITE_CONFIG.founderTitle}
                  </span>
                </div>
                <div className="sm:ml-auto">
                  <a
                    href="#/about"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/about');
                    }}
                    className="inline-flex items-center gap-1.5 text-[#064E3B] font-medium border-b border-[#064E3B]/40 pb-0.5 hover:border-[#064E3B] transition-colors"
                  >
                    Read Our Story
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4A: FEATURED UMRAH PACKAGES */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#242824]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
                Umrah Categories
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14] font-semibold text-[#0B2F27]">
                Umrah Pilgrimage Packages
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#555A54] max-w-2xl">
                Choose a category to explore general arrangement outlines. Exact durations,
                accommodations, flight details, and tariffs are shared in writing upon enquiry.
              </p>
            </div>
            <a
              href="#/umrah-packages"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/umrah-packages');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#064E3B] hover:text-[#0B2F27] border-b border-[#064E3B]/35 pb-0.5 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              View All Umrah Options
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {UMRAH_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4B: FEATURED HAJJ PACKAGES */}
      <section className="py-20 lg:py-24 bg-[#F2EFE4] pattern-lattice">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
                Hajj Categories
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14] font-semibold text-[#0B2F27]">
                Hajj Pilgrimage Packages
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#242824]/80 max-w-2xl">
                Register your interest across our Hajj enquiry categories to receive verified
                updates on documentation, timelines, and options once officially confirmed.
              </p>
            </div>
            <a
              href="#/hajj-packages"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/hajj-packages');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#064E3B] hover:text-[#0B2F27] border-b border-[#064E3B]/35 pb-0.5 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Explore Hajj Guidance
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Transparent Official Regulations Notice */}
          <div className="mb-10 bg-white/95 border border-[#064E3B]/20 px-5 py-4 text-sm text-[#242824] leading-relaxed">
            <strong className="font-semibold text-[#064E3B]">Important Regulatory Notice:</strong>{' '}
            Hajj package arrangements, availability, eligibility, quotas, and booking requirements
            are strictly subject to the relevant official regulations and government approvals.
            Enquiry details below are editable placeholders until official confirmation is issued.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HAJJ_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE INDOHIJAZ (Human Editorial Numbering & Hairline Rules) */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
              Our Commitment
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.14] font-semibold text-[#0B2F27]">
              Why Travel With IndoHijaz?
            </h2>
            <p className="mt-3 text-base text-[#555A54] leading-relaxed">
              Service principles guiding how we plan, communicate, and support pilgrims preparing
              for Makkah and Madinah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#242824]/15">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className={`py-8 border-b border-[#242824]/15 ${
                  idx % 2 === 1 ? 'md:pl-8 md:border-l lg:pl-0 lg:border-l-0' : 'md:pr-8 lg:pr-0'
                } ${
                  idx % 3 === 1
                    ? 'lg:px-10 lg:border-l lg:border-r'
                    : idx % 3 === 2
                      ? 'lg:pl-10'
                      : 'lg:pr-10'
                }`}
              >
                <span className="font-serif text-3xl text-[#C5A15A] font-medium tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-4 font-serif text-[23px] font-semibold text-[#0B2F27]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555A54]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: YOUR JOURNEY, MADE SIMPLE (4-Step Process) */}
      <section className="py-20 lg:py-24 bg-[#0B2F27] text-[#FAF8F1] pattern-lattice-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C5A15A] mb-2.5">
                How It Works
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.14] font-semibold text-[#FAF8F1]">
                Your Journey, Made Simple
              </h2>
            </div>
            <p className="text-sm text-[#FAF8F1]/75 max-w-md">
              A calm, step-by-step planning process designed so you always know what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="pt-6 border-t border-[#C5A15A]/40">
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A15A] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#FAF8F1]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF8F1]/78">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SACRED DESTINATIONS (Editorial Bento Grid) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
              Sacred Destinations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.14] font-semibold text-[#0B2F27]">
              Places of Timeless Devotion
            </h2>
            <p className="mt-3 text-base text-[#555A54]">
              A respectful glimpse into the blessed sanctuaries and historic landscapes visited
              during Hajj and Umrah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4">
            {/* Large Primary Destination Tile */}
            <figure className="group relative md:col-span-2 md:row-span-2 min-h-[340px] md:min-h-[480px] overflow-hidden bg-[#0B2F27]">
              <SafeImage
                src={SACRED_DESTINATIONS[1].image}
                alt={SACRED_DESTINATIONS[1].alt}
                fallbackTitle={SACRED_DESTINATIONS[1].name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F27]/85 via-[#0B2F27]/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#FAF8F1]">
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C5A15A]">
                  {SACRED_DESTINATIONS[1].city}
                </span>
                <h3 className="mt-1 font-serif text-3xl font-semibold">
                  {SACRED_DESTINATIONS[1].name}
                </h3>
                <p className="mt-2 text-sm text-[#FAF8F1]/85 max-w-md leading-relaxed">
                  {SACRED_DESTINATIONS[1].description}
                </p>
              </figcaption>
            </figure>

            {/* Remaining 4 Destinations */}
            {[
              SACRED_DESTINATIONS[0],
              SACRED_DESTINATIONS[2],
              SACRED_DESTINATIONS[3],
              SACRED_DESTINATIONS[4],
            ].map((dest) => (
              <figure
                key={dest.name}
                className="group relative min-h-[240px] overflow-hidden bg-[#0B2F27]"
              >
                <SafeImage
                  src={dest.image}
                  alt={dest.alt}
                  fallbackTitle={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F27]/85 via-[#0B2F27]/25 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#FAF8F1]">
                  <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#C5A15A]">
                    {dest.city}
                  </span>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold">{dest.name}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FOUNDER & LEADERSHIP (No fake photo — dignified architectural monograph card) */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1] border-t border-[#242824]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-white border border-[#242824]/12 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#242824]/12 pb-6 lg:pb-0 lg:pr-10">
              <div className="mb-4">
                <BrandMark variant="emblem" tone="dark" size="card" />
              </div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2">
                Leadership Behind IndoHijaz
              </p>
              <h2 className="font-serif text-4xl font-semibold text-[#0B2F27] leading-tight">
                {SITE_CONFIG.founderName}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#064E3B]">
                {SITE_CONFIG.founderTitle}, {SITE_CONFIG.companyName}
              </p>
              <p className="mt-4 text-xs text-[#555A54] leading-relaxed">
                {SITE_CONFIG.addressLine1}
                <br />
                {SITE_CONFIG.addressLine2}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-serif text-2xl sm:text-[26px] italic leading-relaxed text-[#242824]">
                “Our focus is simple: treat every pilgrim’s journey with honesty, careful
                organization, and quiet personal attention—from the first phone call in Delhi to
                the return home.”
              </p>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#555A54] max-w-2xl">
                Under {SITE_CONFIG.founderName}’s direction, {SITE_CONFIG.companyName} works to
                provide clear, dependable pilgrimage travel coordination—prioritizing straightforward
                documentation support, realistic expectations, and responsive human care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS (<details> accordion with rotation) */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#242824]/8">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
              Helpful Answers
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.15] font-semibold text-[#0B2F27]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border-t border-[#242824]/15">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-[#242824]/15"
              >
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer select-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]">
                  <span className="font-serif text-xl sm:text-[22px] font-medium text-[#0B2F27] group-hover:text-[#064E3B] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="w-5 h-5 text-[#9D7C3B] shrink-0 transition-transform duration-200 accordion-chevron"
                    strokeWidth={1.75}
                  />
                </summary>
                <p className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#555A54]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="py-20 lg:py-24 bg-[#064E3B] text-[#FAF8F1] pattern-lattice-dark">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <div className="flex justify-center mb-6">
            <BrandMark variant="icon" size="seal" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5A15A] mb-3">
            Begin Planning
          </p>
          <h2 className="font-serif text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.12] font-semibold text-[#FAF8F1]">
            Let Us Help You Plan Your Sacred Journey.
          </h2>
          <p className="mt-5 text-base text-[#FAF8F1]/85 max-w-xl mx-auto leading-relaxed">
            Whether you are planning Hajj or Umrah, our team is here to help you explore suitable
            travel arrangements.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phones[0].raw}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C5A15A] text-[#0B2F27] text-sm font-semibold rounded-sm hover:bg-[#d4b36d] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum IndoHijaz Team, I would like to speak with your team regarding Hajj or Umrah arrangements.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#FAF8F1]/45 text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-xs text-[#FAF8F1]/70 tabular-nums">
            {SITE_CONFIG.phones[0].display} · {SITE_CONFIG.phones[1].display} · {SITE_CONFIG.email}
          </p>
        </div>
      </section>
    </div>
  );
};
