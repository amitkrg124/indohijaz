import React, {useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {UMRAH_PACKAGES} from '../data/packages';
import {SITE_CONFIG, buildWhatsAppUrl, navigateTo} from '../data/siteConfig';
import {PackageCard} from '../components/PackageCard';

const FILTERS = ['All', 'Economy', 'Standard', 'Premium', 'Family', 'Ramadan'] as const;

export const UmrahPackagesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  const filtered =
    activeFilter === 'All'
      ? UMRAH_PACKAGES
      : UMRAH_PACKAGES.filter((pkg) => pkg.tierLabel === activeFilter);

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
            IndoHijaz · Umrah Services
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#0B2F27]">
            Umrah Packages from New Delhi
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#555A54]">
            Explore our core Umrah arrangement categories designed for individuals, families, and
            senior travellers across India. All durations, hotel names, flight schedules, and
            pricing are editable placeholders confirmed personally in writing before booking.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#242824]/12 pb-5">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-medium tracking-wide rounded-sm transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#064E3B] text-[#FAF8F1]'
                    : 'bg-white border border-[#242824]/15 text-[#242824] hover:border-[#064E3B]/40'
                }`}
              >
                {filter === 'All' ? 'All Categories' : filter}
              </button>
            );
          })}
        </div>

        {/* Package Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* Custom Umrah Request Strip */}
        <div className="mt-16 bg-white border border-[#242824]/12 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#0B2F27]">
              Looking for Customized Family or Group Dates?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#555A54] leading-relaxed">
              Share your preferred departure month, room sharing preference, and traveller count so
              our New Delhi team can prepare a tailored Umrah proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className="inline-flex items-center justify-center px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors whitespace-nowrap"
            >
              Request Custom Proposal
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum IndoHijaz Team, I would like to enquire about a customized Umrah package.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#064E3B]/30 text-[#064E3B] text-sm font-medium rounded-sm hover:bg-[#064E3B]/5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${SITE_CONFIG.phones[0].raw}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#242824]/20 text-[#242824] text-sm font-medium rounded-sm hover:bg-[#FAF8F1] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#064E3B]" />
              Call Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
