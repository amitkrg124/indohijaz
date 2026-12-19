import React from 'react';
import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Assalamu Alaikum IndoHijaz Team,\n\nI would like to enquire about Hajj and Umrah packages. Please share the latest information.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IndoHijaz on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#064E3B] text-[#FAF8F1] shadow-md border border-[#C5A15A]/40 hover:bg-[#0B2F27] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
    >
      <MessageCircle className="w-5 h-5 text-[#C5A15A] shrink-0" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">WhatsApp</span>
    </a>
  );
};
