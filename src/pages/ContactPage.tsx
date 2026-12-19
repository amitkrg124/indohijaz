import React from 'react';
import {Phone, Mail, MapPin, MessageCircle} from 'lucide-react';
import {SITE_CONFIG, buildWhatsAppUrl} from '../data/siteConfig';
import {EnquiryForm} from '../components/EnquiryForm';
import {BrandMark} from '../components/BrandMark';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
            Contact IndoHijaz
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#0B2F27]">
            Speak With Our New Delhi Team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#555A54]">
            Have questions about Umrah dates, family arrangements, documentation, or Hajj
            enquiries? Send us your details below, call us directly, or message us on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Verified Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#242824]/12 p-7 sm:p-8 space-y-6">
              <div className="pb-5 border-b border-[#242824]/10 flex justify-start">
                <BrandMark variant="emblem" tone="dark" size="sm" />
              </div>
              <div>
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9D7C3B]">
                  Office Address
                </span>
                <div className="mt-2 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" />
                  <p className="text-sm sm:text-base leading-relaxed text-[#242824]">
                    {SITE_CONFIG.companyName}
                    <br />
                    {SITE_CONFIG.addressLine1}
                    <br />
                    {SITE_CONFIG.addressLine2}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#242824]/10">
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9D7C3B]">
                  Direct Phone Numbers
                </span>
                <div className="mt-2.5 space-y-2">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:${phone.raw}`}
                      className="flex items-center gap-3 text-base font-medium text-[#0B2F27] hover:text-[#064E3B] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#064E3B]" />
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#242824]/10">
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9D7C3B]">
                  Email Address
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-2 flex items-center gap-3 text-base font-medium text-[#0B2F27] hover:text-[#064E3B] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#064E3B] shrink-0" />
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="pt-5 border-t border-[#242824]/10">
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9D7C3B]">
                  Leadership
                </span>
                <p className="mt-2 text-sm text-[#242824]">
                  {SITE_CONFIG.founderName} — {SITE_CONFIG.founderTitle}
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum IndoHijaz Team, I would like to enquire about Hajj / Umrah packages.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#0B2F27] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#064E3B] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A15A]" />
              Start a WhatsApp Enquiry
            </a>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              title="Send an Enquiry"
              subtitle="Fill out the form below. For fastest assistance, you can send your submitted details straight to WhatsApp in one click."
            />
          </div>
        </div>
      </div>
    </div>
  );
};
