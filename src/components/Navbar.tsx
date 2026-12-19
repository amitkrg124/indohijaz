import React, {useEffect, useState} from 'react';
import {Menu, X, Phone, MessageCircle} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {SITE_CONFIG, buildWhatsAppUrl, navigateTo} from '../data/siteConfig';

interface NavbarProps {
  currentPath: string;
}

const NAV_LINKS = [
  {label: 'Umrah', path: '/umrah-packages'},
  {label: 'Hajj', path: '/hajj-packages'},
  {label: 'About Us', path: '/about'},
  {label: 'Our Services', path: '/services'},
  {label: 'Contact', path: '/contact'},
];

export const Navbar: React.FC<NavbarProps> = ({currentPath}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHeroTop = currentPath === '/' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    navigateTo(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#242824]/10'
          : isHomeHeroTop
            ? 'bg-[#0B2F27]/35 backdrop-blur-md border-b border-white/15'
            : 'bg-[#FAF8F1]/85 backdrop-blur-md border-b border-[#242824]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleNav(e, '/')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] rounded-sm"
          aria-label="IndoHijaz Pvt. Ltd. — Home"
        >
          <BrandMark tone={isHomeHeroTop ? 'light' : 'dark'} />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPath === link.path ||
              (link.path === '/umrah-packages' && currentPath.startsWith('/packages/') && currentPath.includes('umrah')) ||
              (link.path === '/hajj-packages' && currentPath.startsWith('/packages/') && currentPath.includes('hajj'));

            return (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={(e) => handleNav(e, link.path)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 pb-0.5 border-b ${
                  isHomeHeroTop
                    ? isActive
                      ? 'text-white border-[#C5A15A]'
                      : 'text-white/90 border-transparent hover:text-white hover:border-white/50'
                    : isActive
                      ? 'text-[#064E3B] border-[#064E3B]'
                      : 'text-[#242824]/80 border-transparent hover:text-[#064E3B] hover:border-[#C5A15A]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] ${
              isHomeHeroTop
                ? 'bg-[#C5A15A] text-[#0B2F27] hover:bg-[#d3b26d]'
                : 'bg-[#064E3B] text-[#FAF8F1] hover:bg-[#0B2F27]'
            }`}
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm transition-colors ${
              isHomeHeroTop
                ? 'text-white hover:bg-white/15'
                : 'text-[#0B2F27] hover:bg-[#064E3B]/8'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#242824]/10 px-5 pt-4 pb-6 shadow-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            <a
              href="#/"
              onClick={(e) => handleNav(e, '/')}
              className={`py-3 text-base font-medium border-b border-[#242824]/8 ${
                currentPath === '/' ? 'text-[#064E3B]' : 'text-[#242824]'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={(e) => handleNav(e, link.path)}
                className={`py-3 text-base font-medium border-b border-[#242824]/8 ${
                  currentPath === link.path ? 'text-[#064E3B]' : 'text-[#242824]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="mt-5 inline-flex items-center justify-center w-full py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors"
            >
              Enquire Now
            </a>
            <div className="mt-4 pt-4 border-t border-[#242824]/10 grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONFIG.phones[0].raw}`}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-[#242824]/15 rounded-sm text-sm text-[#242824] font-medium"
              >
                <Phone className="w-4 h-4 text-[#064E3B]" />
                Call Us
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Assalamu Alaikum IndoHijaz Team, I would like to enquire about Hajj / Umrah packages.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-[#064E3B]/25 rounded-sm text-sm text-[#064E3B] font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
