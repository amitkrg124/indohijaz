import React from 'react';
import {AlertCircle, Phone, MessageCircle} from 'lucide-react';
import {HAJJ_PACKAGES} from '../data/packages';
import {SITE_CONFIG, buildWhatsAppUrl} from '../data/siteConfig';
import {PackageCard} from '../components/PackageCard';
import {EnquiryForm} from '../components/EnquiryForm';

export const HajjPackagesPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
            IndoHijaz · Hajj Services
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#0B2F27]">
            Hajj Packages &amp; Enquiries
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#555A54]">
            Register your interest to stay informed about upcoming Hajj arrangements, eligibility
            guidelines, documentation checklists, and official timelines.
          </p>
        </div>

        {/* Clear Official Regulation Banner */}
        <div className="mt-8 bg-white border border-[#064E3B]/25 p-5 sm:p-6 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-[#9D7C3B] shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed text-[#242824]">
            <p className="font-semibold text-[#0B2F27]">
              Official Regulations &amp; Approval Notice
            </p>
            <p className="mt-1 text-[#555A54]">
              All Hajj package arrangements, availability, quotas, eligibility requirements,
              accommodations, durations, and booking permissions are strictly subject to the
              relevant official regulations and government approvals. Submitting an enquiry does not
              confirm a booking or guarantee allocation.
            </p>
          </div>
        </div>

        {/* Hajj Package Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HAJJ_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* Hajj Enquiry Form Section */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2">
              Register Your Interest
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2F27] leading-tight">
              Speak With Our Team About Hajj Preparation
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#555A54]">
              Because Hajj timelines and official rules can change year to year, early enquiry
              helps ensure your passport readiness and documents are reviewed in time.
            </p>

            <div className="mt-8 pt-6 border-t border-[#242824]/12 space-y-3 text-sm">
              <a
                href={`tel:${SITE_CONFIG.phones[0].raw}`}
                className="flex items-center gap-2.5 text-[#0B2F27] font-medium hover:text-[#064E3B] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#9D7C3B]" />
                {SITE_CONFIG.phones[0].display}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phones[1].raw}`}
                className="flex items-center gap-2.5 text-[#0B2F27] font-medium hover:text-[#064E3B] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#9D7C3B]" />
                {SITE_CONFIG.phones[1].display}
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Assalamu Alaikum IndoHijaz Team, I would like information regarding Hajj package enquiries and official procedures.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-2 text-[#064E3B] font-medium border-b border-[#064E3B]/35 pb-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultInterest="Hajj"
              initialMonth="Hajj Season"
              title="Hajj Information Request"
              subtitle="Share your details and our New Delhi desk will reach out with verified guidance."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
