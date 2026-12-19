import React from 'react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {SERVICES_LIST} from '../data/packages';
import {buildWhatsAppUrl, navigateTo} from '../data/siteConfig';

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
            What We Coordinate
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#0B2F27]">
            Our Pilgrimage Travel Services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#555A54]">
            From your initial enquiry through pre-departure preparation, IndoHijaz Pvt. Ltd.
            supports pilgrims with clear planning, practical checklists, and direct human
            communication. Specific inclusions are always confirmed in writing prior to booking.
          </p>
        </div>

        {/* Clean Editorial Hairline List */}
        <div className="mt-14 border-t border-[#242824]/15">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.number}
              className="py-9 border-b border-[#242824]/15 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <span className="md:col-span-1 font-serif text-2xl text-[#C5A15A] tabular-nums">
                {service.number}
              </span>
              <h2 className="md:col-span-4 font-serif text-2xl sm:text-[26px] font-semibold text-[#0B2F27]">
                {service.title}
              </h2>
              <p className="md:col-span-5 text-sm sm:text-base leading-relaxed text-[#555A54]">
                {service.description}
              </p>
              <span className="md:col-span-2 md:text-right text-xs font-medium tracking-[0.08em] uppercase text-[#064E3B]">
                {service.note}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-white border border-[#242824]/12 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold text-[#0B2F27]">
              Need Help Planning Your Family’s Journey?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#555A54]">
              Tell us about your preferred month and requirements, and we will guide you on the
              suitable options.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum IndoHijaz Team, I would like to learn more about your Hajj and Umrah travel services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#064E3B]/30 text-[#064E3B] text-sm font-medium rounded-sm hover:bg-[#064E3B]/5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
