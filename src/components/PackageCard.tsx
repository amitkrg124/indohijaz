import React from 'react';
import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {PilgrimagePackage} from '../data/packages';
import {buildPackageWhatsAppUrl, navigateTo} from '../data/siteConfig';
import {SafeImage} from './SafeImage';

interface PackageCardProps {
  pkg: PilgrimagePackage;
}

export const PackageCard: React.FC<PackageCardProps> = ({pkg}) => {
  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo(`/packages/${pkg.slug}`);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#242824]/10 overflow-hidden transition-colors duration-300 hover:border-[#064E3B]/35">
      {/* Image Frame with Atlas-inspired subtle zoom and hover-reveal Select */}
      <a
        href={`#/packages/${pkg.slug}`}
        onClick={handleViewDetails}
        className="relative block h-64 overflow-hidden bg-[#0B2F27]"
      >
        <SafeImage
          src={pkg.image}
          alt={`${pkg.name} — ${pkg.category} pilgrimage`}
          fallbackTitle={pkg.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F27]/55 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF8F1] bg-[#0B2F27]/75 backdrop-blur-sm px-2.5 py-1">
          {pkg.category} · {pkg.tierLabel}
        </span>
        <span className="absolute bottom-3.5 right-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F1] opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1">
          Select
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </a>

      {/* Clean Editorial Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-xs text-[#555A54] mb-2">
          <span>{pkg.category} Pilgrimage</span>
          <span aria-hidden="true">·</span>
          <span>New Delhi</span>
        </div>

        <h3 className="font-serif text-[25px] leading-snug font-semibold text-[#0B2F27]">
          <a
            href={`#/packages/${pkg.slug}`}
            onClick={handleViewDetails}
            className="hover:text-[#064E3B] transition-colors"
          >
            {pkg.name}
          </a>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#555A54] line-clamp-2">
          {pkg.shortDescription}
        </p>

        {/* Editable Placeholder Spec List */}
        <dl className="mt-5 pt-4 border-t border-[#242824]/10 space-y-2 text-[13px]">
          <div className="flex justify-between gap-4">
            <dt className="text-[#555A54] shrink-0">Duration</dt>
            <dd className="text-[#242824] text-right">{pkg.durationPlaceholder}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#555A54] shrink-0">Stay</dt>
            <dd className="text-[#242824] text-right">{pkg.accommodationPlaceholder}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#555A54] shrink-0">Transport</dt>
            <dd className="text-[#242824] text-right">{pkg.transportPlaceholder}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#555A54] shrink-0">Departure</dt>
            <dd className="text-[#242824] text-right">{pkg.departurePlaceholder}</dd>
          </div>
        </dl>

        {/* Pricing Placeholder with Atlas-style underline offset decoration */}
        <div className="mt-5 pt-4 border-t border-[#242824]/10 flex items-baseline justify-between gap-3">
          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54]">
            Starting Tariff
          </span>
          <span className="text-sm font-semibold text-[#0B2F27] underline underline-offset-4 decoration-[#C5A15A]/70">
            {pkg.pricePlaceholder}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pt-6 mt-auto">
          <a
            href={`#/packages/${pkg.slug}`}
            onClick={handleViewDetails}
            className="inline-flex items-center justify-center py-2.5 px-3 bg-[#064E3B] text-[#FAF8F1] text-xs font-medium tracking-wide rounded-sm hover:bg-[#0B2F27] transition-colors whitespace-nowrap"
          >
            View Details
          </a>
          <a
            href={buildPackageWhatsAppUrl(pkg.name, pkg.category)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#064E3B]/30 text-[#064E3B] text-xs font-medium tracking-wide rounded-sm hover:bg-[#064E3B]/5 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
};
