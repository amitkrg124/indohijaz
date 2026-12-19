import React, {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {HomePage} from './pages/HomePage';
import {UmrahPackagesPage} from './pages/UmrahPackagesPage';
import {HajjPackagesPage} from './pages/HajjPackagesPage';
import {PackageDetailPage} from './pages/PackageDetailPage';
import {AboutPage} from './pages/AboutPage';
import {ServicesPage} from './pages/ServicesPage';
import {ContactPage} from './pages/ContactPage';
import {LegalPage} from './pages/LegalPage';
import {ALL_PACKAGES} from './data/packages';
import {updateDocumentMeta} from './data/siteConfig';

function getCurrentRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash === '' ? '/' : hash;
}

export default function App() {
  const [route, setRoute] = useState<string>(getCurrentRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync per-page SEO title & meta description
  useEffect(() => {
    if (route === '/') {
      updateDocumentMeta(
        'IndoHijaz Pvt. Ltd. | Hajj & Umrah Packages from Delhi',
        'Plan your sacred Hajj or Umrah journey from New Delhi with IndoHijaz Pvt. Ltd. Thoughtfully arranged pilgrimage packages, clear guidance, and dedicated assistance.'
      );
    } else if (route === '/umrah-packages') {
      updateDocumentMeta(
        'Umrah Packages from Delhi | IndoHijaz Pvt. Ltd.',
        'Explore Economy, Standard, Premium, Family, and Ramadan Umrah package options from New Delhi with transparent guidance from IndoHijaz Pvt. Ltd.'
      );
    } else if (route === '/hajj-packages') {
      updateDocumentMeta(
        'Hajj Packages & Enquiries Delhi | IndoHijaz Pvt. Ltd.',
        'Enquire about Hajj pilgrimage categories from New Delhi. All arrangements are subject to relevant official regulations and government approvals.'
      );
    } else if (route.startsWith('/packages/')) {
      const slug = route.replace('/packages/', '').split('?')[0];
      const pkg = ALL_PACKAGES.find((p) => p.slug === slug);
      updateDocumentMeta(
        pkg
          ? `${pkg.name} | IndoHijaz Pvt. Ltd.`
          : 'Pilgrimage Package | IndoHijaz Pvt. Ltd.',
        pkg
          ? pkg.shortDescription
          : 'Explore Hajj and Umrah pilgrimage options with IndoHijaz Pvt. Ltd., New Delhi.'
      );
    } else if (route === '/about') {
      updateDocumentMeta(
        'About IndoHijaz Pvt. Ltd. | New Delhi Pilgrimage Travel',
        'Learn about IndoHijaz Pvt. Ltd., led by Founder & Director Anil Kumar in New Delhi, dedicated to honest Hajj and Umrah travel coordination.'
      );
    } else if (route === '/services') {
      updateDocumentMeta(
        'Our Services | Hajj & Umrah Travel Assistance — IndoHijaz',
        'Discover pilgrimage coordination services including Umrah planning, Hajj advisory, documentation checklists, accommodation, and family care support.'
      );
    } else if (route === '/contact') {
      updateDocumentMeta(
        'Contact IndoHijaz Pvt. Ltd. | New Delhi Office',
        'Reach IndoHijaz Pvt. Ltd. at Mata Sundari Road, New Delhi. Call +91 98683 80240 or enquire on WhatsApp for Hajj and Umrah package details.'
      );
    } else if (route === '/privacy-policy') {
      updateDocumentMeta(
        'Privacy Policy | IndoHijaz Pvt. Ltd.',
        'Read how IndoHijaz Pvt. Ltd. handles enquiry contact information submitted through our website.'
      );
    } else if (route === '/terms') {
      updateDocumentMeta(
        'Terms & Conditions | IndoHijaz Pvt. Ltd.',
        'Review general enquiry terms and official regulatory disclosures for IndoHijaz Pvt. Ltd.'
      );
    }
  }, [route]);

  const renderPage = () => {
    const cleanRoute = route.split('?')[0];
    if (cleanRoute === '/' || cleanRoute === '') return <HomePage />;
    if (cleanRoute === '/umrah-packages') return <UmrahPackagesPage />;
    if (cleanRoute === '/hajj-packages') return <HajjPackagesPage />;
    if (cleanRoute.startsWith('/packages/')) {
      return <PackageDetailPage slug={cleanRoute.replace('/packages/', '')} />;
    }
    if (cleanRoute === '/about') return <AboutPage />;
    if (cleanRoute === '/services') return <ServicesPage />;
    if (cleanRoute === '/contact') return <ContactPage />;
    if (cleanRoute === '/privacy-policy') return <LegalPage type="privacy" />;
    if (cleanRoute === '/terms') return <LegalPage type="terms" />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#242824]">
      <Navbar currentPath={route.split('?')[0]} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
