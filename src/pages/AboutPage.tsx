import React from 'react';
import {ArrowRight, MapPin, Phone, Mail} from 'lucide-react';
import {SITE_CONFIG, MEDIA_ASSETS, navigateTo} from '../data/siteConfig';
import {SafeImage} from '../components/SafeImage';
import {BrandMark} from '../components/BrandMark';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
              About Us
            </p>
            <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#0B2F27]">
              Thoughtful Pilgrimage Travel From New Delhi
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#242824]/85">
              {SITE_CONFIG.companyName} is a New Delhi-based travel company focused on Hajj,
              Umrah, and Islamic pilgrimage travel services. We work with Indian individuals,
              families, and senior travellers to plan journeys marked by clarity, respect, and
              attentive coordination.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#555A54]">
              A sacred journey should never feel rushed or uncertain. We take time to answer every
              question plainly—sharing realistic expectations regarding documentation, room
              categories, travel schedules, and prevailing official regulations before you make
              any commitment.
            </p>
          </div>

          <div className="lg:col-span-6 min-h-[340px] overflow-hidden bg-[#0B2F27]">
            <SafeImage
              src={MEDIA_ASSETS.haramArches}
              alt="Symmetrical white marble mosque arches overlooking a peaceful courtyard"
              fallbackTitle="IndoHijaz Pvt. Ltd."
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values Grid */}
        <section className="mt-20 pt-14 border-t border-[#242824]/15">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2F27] mb-10">
            How We Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <span className="font-serif text-2xl text-[#C5A15A]">01</span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B2F27]">
                Honest Communication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555A54]">
                Every arrangement, tariff placeholder, and regulatory requirement is explained
                clearly in writing—with zero exaggerated claims or hidden assumptions.
              </p>
            </div>
            <div>
              <span className="font-serif text-2xl text-[#C5A15A]">02</span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B2F27]">
                Respect for Every Pilgrim
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555A54]">
                Whether travelling alone for the first time or accompanying elderly family members,
                we aim for considerate pacing and reachable personal support.
              </p>
            </div>
            <div>
              <span className="font-serif text-2xl text-[#C5A15A]">03</span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B2F27]">
                Organized Preparation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555A54]">
                Clear documentation checklists, timely updates, and direct contact with our New
                Delhi office help keep your preparation calm from day one.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Profile (No fake portrait) */}
        <section className="mt-20 bg-[#0B2F27] text-[#FAF8F1] pattern-lattice-dark p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="mb-6">
                <BrandMark variant="emblem" tone="light" size="footer" />
              </div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C5A15A] mb-2">
                Leadership
              </p>
              <h2 className="font-serif text-4xl font-semibold">{SITE_CONFIG.founderName}</h2>
              <p className="mt-2 text-sm text-[#C5A15A]">
                {SITE_CONFIG.founderTitle}, {SITE_CONFIG.companyName}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-[#FAF8F1]/88">
                Founded with the goal of offering dependable, customer-focused pilgrimage travel
                coordination from New Delhi, {SITE_CONFIG.companyName} reflects{' '}
                {SITE_CONFIG.founderName}’s commitment to organized service, clear information, and
                thoughtful hospitality for Indian pilgrims travelling to Makkah and Madinah.
              </p>
              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#FAF8F1]/85">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C5A15A] mt-0.5 shrink-0" />
                  <span>{SITE_CONFIG.fullAddress}</span>
                </div>
                <div className="space-y-1.5">
                  <a
                    href={`tel:${SITE_CONFIG.phones[0].raw}`}
                    className="flex items-center gap-2 hover:text-white tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C5A15A]" />
                    {SITE_CONFIG.phones[0].display}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-2 hover:text-white"
                  >
                    <Mail className="w-4 h-4 text-[#C5A15A]" />
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#/umrah-packages"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/umrah-packages');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors"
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
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#242824]/25 text-[#242824] text-sm font-medium rounded-sm hover:bg-white transition-colors"
          >
            Contact Our Office
          </a>
        </div>
      </div>
    </div>
  );
};
