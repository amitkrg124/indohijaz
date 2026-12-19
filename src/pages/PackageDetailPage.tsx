import React, {useState} from 'react';
import {
  ChevronRight,
  ChevronDown,
  MessageCircle,
  Phone,
  Check,
  X,
  ArrowLeft,
} from 'lucide-react';
import {ALL_PACKAGES, PilgrimagePackage} from '../data/packages';
import {SITE_CONFIG, buildPackageWhatsAppUrl, navigateTo} from '../data/siteConfig';
import {SafeImage} from '../components/SafeImage';
import {EnquiryForm} from '../components/EnquiryForm';

interface PackageDetailPageProps {
  slug: string;
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({slug}) => {
  const pkg: PilgrimagePackage | undefined = ALL_PACKAGES.find((p) => p.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!pkg) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#0B2F27]">Package Not Found</h1>
        <p className="mt-3 text-base text-[#555A54]">
          The pilgrimage package you selected could not be found.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/umrah-packages')}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse Umrah Packages
        </button>
      </div>
    );
  }

  const categoryRoute = pkg.category === 'Umrah' ? '/umrah-packages' : '/hajj-packages';

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#555A54] mb-6 flex-wrap">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="hover:text-[#064E3B]"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <a
            href={`#${categoryRoute}`}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(categoryRoute);
            }}
            className="hover:text-[#064E3B]"
          >
            {pkg.category} Packages
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#0B2F27] font-medium">{pkg.name}</span>
        </nav>

        {/* Title Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2">
              {pkg.category} Pilgrimage · {pkg.tierLabel}
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.1] font-semibold text-[#0B2F27]">
              {pkg.name}
            </h1>
          </div>
          <div className="text-left lg:text-right">
            <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
              Starting Tariff
            </span>
            <span className="font-serif text-2xl font-semibold text-[#0B2F27] underline underline-offset-4 decoration-[#C5A15A]/75">
              {pkg.pricePlaceholder}
            </span>
          </div>
        </div>

        {/* 5-Image Bento Gallery (Atlas-inspired layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 mb-12">
          {pkg.gallery.slice(0, 5).map((img, idx) => (
            <button
              key={img.src + idx}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden bg-[#0B2F27] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] ${
                idx === 0
                  ? 'sm:col-span-2 md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[420px]'
                  : 'min-h-[170px] md:min-h-[204px]'
              }`}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                fallbackTitle={img.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {idx === 4 && (
                <div className="absolute inset-0 bg-[#0B2F27]/50 flex items-center justify-center transition-colors group-hover:bg-[#0B2F27]/60">
                  <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#FAF8F1] border border-[#FAF8F1]/60 px-3.5 py-2">
                    View Gallery ({pkg.gallery.length} Photos)
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* 2/3 Main Content + 1/3 Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <section>
              <h2 className="font-serif text-3xl font-semibold text-[#0B2F27] mb-4">
                Package Overview
              </h2>
              <p className="text-base leading-relaxed text-[#242824]/85">{pkg.fullOverview}</p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-[#242824]/12 text-sm">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Duration
                  </dt>
                  <dd className="mt-1 text-[#0B2F27] font-medium">{pkg.durationPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Accommodation
                  </dt>
                  <dd className="mt-1 text-[#0B2F27] font-medium">{pkg.accommodationPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Transport
                  </dt>
                  <dd className="mt-1 text-[#0B2F27] font-medium">{pkg.transportPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Departure
                  </dt>
                  <dd className="mt-1 text-[#0B2F27] font-medium">{pkg.departurePlaceholder}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
                    Well Suited For
                  </dt>
                  <dd className="mt-1 text-[#242824]">{pkg.suitableFor}</dd>
                </div>
              </dl>
            </section>

            {/* Highlights / Arrangements */}
            <section className="pt-10 border-t border-[#242824]/12">
              <h2 className="font-serif text-3xl font-semibold text-[#0B2F27] mb-5">
                Key Arrangement Highlights
              </h2>
              <ul className="space-y-3">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#242824]/85">
                    <Check className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" strokeWidth={2.2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#555A54]">
                Note: Final package inclusions, hotel categories, meals, and flight details are
                confirmed in writing at the time of quotation.
              </p>
            </section>

            {/* Vertical Timeline Itinerary Outline */}
            <section className="pt-10 border-t border-[#242824]/12">
              <h2 className="font-serif text-3xl font-semibold text-[#0B2F27] mb-6">
                General Journey Outline
              </h2>
              <div className="relative ml-2 border-l border-[#242824]/20 pl-7 space-y-8">
                {pkg.itineraryOutline.map((item) => (
                  <div key={item.step} className="relative">
                    <span
                      className="absolute -left-[34px] top-1.5 w-3 h-3 rounded-full bg-[#064E3B] ring-4 ring-[#FAF8F1]"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9D7C3B]">
                      {item.step}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0B2F27]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#555A54]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Policies Accordion (<details>) */}
            <section className="pt-10 border-t border-[#242824]/12">
              <h2 className="font-serif text-3xl font-semibold text-[#0B2F27] mb-4">
                Policies &amp; Important Notes
              </h2>
              <div className="border-t border-[#242824]/15">
                {pkg.policyNotes.map((note) => (
                  <details key={note.title} className="group border-b border-[#242824]/15">
                    <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer text-left">
                      <span className="font-medium text-base text-[#0B2F27] group-hover:text-[#064E3B]">
                        {note.title}
                      </span>
                      <ChevronDown className="w-4 h-4 text-[#9D7C3B] transition-transform duration-200 accordion-chevron shrink-0" />
                    </summary>
                    <p className="pb-5 pr-6 text-sm leading-relaxed text-[#555A54]">
                      {note.content}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Sidebar (sticky top-24) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <EnquiryForm
              compact
              defaultInterest={pkg.category}
              packageName={pkg.name}
              title={`Enquire About ${pkg.name}`}
              subtitle="Share your preferred travel details for a written proposal from our New Delhi office."
            />

            <div className="bg-white border border-[#242824]/12 p-5 space-y-3">
              <a
                href={buildPackageWhatsAppUrl(pkg.name, pkg.category)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#0B2F27] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#064E3B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A15A]" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${SITE_CONFIG.phones[0].raw}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-[#242824]/20 text-[#242824] text-sm font-medium rounded-sm hover:bg-[#FAF8F1] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#064E3B]" />
                {SITE_CONFIG.phones[0].display}
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Lightbox Modal for Gallery */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          className="fixed inset-0 z-50 bg-[#0B2F27]/92 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#FAF8F1] hover:bg-white/15 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={pkg.gallery[lightboxIndex].src}
              alt={pkg.gallery[lightboxIndex].alt}
              className="w-full max-h-[75vh] object-contain mx-auto"
            />
            <p className="mt-4 text-center text-sm text-[#FAF8F1]/85">
              {pkg.gallery[lightboxIndex].caption} ({lightboxIndex + 1} / {pkg.gallery.length})
            </p>
            <div className="mt-4 flex justify-center gap-2 flex-wrap">
              {pkg.gallery.map((g, i) => (
                <button
                  key={g.src + i}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className={`px-3 py-1.5 text-xs rounded-sm border transition-colors ${
                    i === lightboxIndex
                      ? 'bg-[#C5A15A] text-[#0B2F27] border-[#C5A15A] font-semibold'
                      : 'text-[#FAF8F1] border-white/25 hover:border-white/60'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
