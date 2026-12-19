import React from 'react';
import {Phone, Mail, MapPin} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {SITE_CONFIG, navigateTo} from '../data/siteConfig';
import {UMRAH_PACKAGES, HAJJ_PACKAGES} from '../data/packages';

export const Footer: React.FC = () => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <footer className="bg-[#0B2F27] text-[#FAF8F1] pattern-lattice-dark border-t border-[#C5A15A]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Introduction */}
          <div className="lg:col-span-4">
            <a href="#/" onClick={(e) => handleLink(e, '/')} className="inline-block">
              <BrandMark variant="emblem" tone="light" size="footer" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-[#FAF8F1]/80 max-w-sm">
              {SITE_CONFIG.companyName} is a New Delhi-based travel company focused on Hajj,
              Umrah, and Islamic pilgrimage travel services—guided by transparency, personal
              care, and organized planning.
            </p>
            <p className="mt-4 text-xs tracking-[0.14em] uppercase text-[#C5A15A]">
              {SITE_CONFIG.founderTitle}: {SITE_CONFIG.founderName}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#C5A15A] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F1]/80">
              {[
                {label: 'Home', path: '/'},
                {label: 'Umrah Packages', path: '/umrah-packages'},
                {label: 'Hajj Packages', path: '/hajj-packages'},
                {label: 'About Us', path: '/about'},
                {label: 'Our Services', path: '/services'},
                {label: 'Contact Us', path: '/contact'},
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Packages */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#C5A15A] mb-4">
              Pilgrimage Packages
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F1]/80">
              {UMRAH_PACKAGES.slice(0, 4).map((pkg) => (
                <li key={pkg.slug}>
                  <a
                    href={`#/packages/${pkg.slug}`}
                    onClick={(e) => handleLink(e, `/packages/${pkg.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {pkg.name}
                  </a>
                </li>
              ))}
              {HAJJ_PACKAGES.slice(0, 2).map((pkg) => (
                <li key={pkg.slug}>
                  <a
                    href={`#/packages/${pkg.slug}`}
                    onClick={(e) => handleLink(e, `/packages/${pkg.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {pkg.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Office Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#C5A15A] mb-4">
              New Delhi Office
            </h3>
            <div className="space-y-3.5 text-sm text-[#FAF8F1]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A15A] mt-0.5 shrink-0" />
                <p className="leading-relaxed">
                  {SITE_CONFIG.addressLine1}
                  <br />
                  {SITE_CONFIG.addressLine2}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A15A] mt-0.5 shrink-0" />
                <div className="flex flex-col space-y-1 tabular-nums">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:${phone.raw}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A15A] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F1]/65">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-[#FAF8F1] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-[#FAF8F1] transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
