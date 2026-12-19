import React, {useState} from 'react';
import {CheckCircle2, MessageCircle, AlertCircle} from 'lucide-react';
import {buildEnquiryWhatsAppUrl} from '../data/siteConfig';

interface EnquiryFormProps {
  defaultInterest?: 'Umrah' | 'Hajj';
  packageName?: string;
  compact?: boolean;
  initialMonth?: string;
  initialTravellers?: string;
  title?: string;
  subtitle?: string;
}

const TRAVEL_MONTHS = [
  'Flexible / Undecided',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
  'Ramadan Season',
  'Hajj Season',
];

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultInterest = 'Umrah',
  packageName,
  compact = false,
  initialMonth = 'Flexible / Undecided',
  initialTravellers = '2',
  title,
  subtitle,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interestedIn, setInterestedIn] = useState<'Umrah' | 'Hajj'>(defaultInterest);
  const [travellers, setTravellers] = useState(initialTravellers);
  const [preferredMonth, setPreferredMonth] = useState(initialMonth);
  const [message, setMessage] = useState(
    packageName ? `I would like more details about the ${packageName}.` : ''
  );
  // Honeypot anti-spam field
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    phone: string;
    email: string;
    interestedIn: string;
    travellers: string;
    preferredMonth: string;
    message: string;
    packageName?: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Silent honeypot protection
    if (websiteTrap.trim() !== '') {
      return;
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/[^\d+\-\s]/g, '').trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address or leave the field blank.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const payload = {
        fullName: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        interestedIn,
        travellers: travellers || 'To be confirmed',
        preferredMonth,
        message: message.trim(),
        packageName,
      };
      setSubmittedData(payload);
      try {
        const existing = JSON.parse(localStorage.getItem('indohijaz_enquiries') || '[]');
        localStorage.setItem(
          'indohijaz_enquiries',
          JSON.stringify([{...payload, submittedAt: new Date().toISOString()}, ...existing].slice(0, 20))
        );
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setSubmitting(false);
    }, 350);
  };

  const resetForm = () => {
    setSubmittedData(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage(packageName ? `I would like more details about the ${packageName}.` : '');
    setError('');
  };

  if (submittedData) {
    const waUrl = buildEnquiryWhatsAppUrl(submittedData);
    return (
      <div className="bg-white border border-[#064E3B]/20 p-7 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#064E3B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0B2F27]">
              Enquiry Recorded
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#555A54]">
              Thank you, <span className="font-medium text-[#242824]">{submittedData.fullName}</span>.
              To ensure the fastest response from our New Delhi desk, please send this pre-filled
              enquiry directly to us on WhatsApp or call us anytime during office hours.
            </p>
            <div className="mt-5 pt-4 border-t border-[#242824]/10 text-sm space-y-1.5 text-[#242824]">
              <p>
                <span className="text-[#555A54]">Interest:</span> {submittedData.interestedIn}
                {submittedData.packageName ? ` — ${submittedData.packageName}` : ''}
              </p>
              <p className="tabular-nums">
                <span className="text-[#555A54]">Mobile:</span> {submittedData.phone}
              </p>
              <p>
                <span className="text-[#555A54]">Travellers:</span> {submittedData.travellers} ·{' '}
                {submittedData.preferredMonth}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center px-5 py-2.5 border border-[#242824]/20 text-[#242824] text-sm font-medium rounded-sm hover:bg-[#FAF8F1] transition-colors"
              >
                New Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#242824]/12 ${compact ? 'p-6' : 'p-7 sm:p-9'}`}
    >
      {title && (
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B2F27]">{title}</h3>
      )}
      {subtitle && (
        <p className="mt-1.5 text-sm text-[#555A54] leading-relaxed mb-6">{subtitle}</p>
      )}

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_trap">Leave blank</label>
        <input
          id="website_trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label
            htmlFor={`fullName-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`fullName-${packageName || 'general'}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] placeholder:text-[#555A54]/60 focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Mobile Number *
          </label>
          <input
            id={`phone-${packageName || 'general'}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] tabular-nums placeholder:text-[#555A54]/60 focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Email Address
          </label>
          <input
            id={`email-${packageName || 'general'}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] placeholder:text-[#555A54]/60 focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`interested-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Interested In
          </label>
          <select
            id={`interested-${packageName || 'general'}`}
            value={interestedIn}
            onChange={(e) => setInterestedIn(e.target.value as 'Umrah' | 'Hajj')}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          >
            <option value="Umrah">Umrah</option>
            <option value="Hajj">Hajj</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`travellers-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Number of Travellers
          </label>
          <input
            id={`travellers-${packageName || 'general'}`}
            type="number"
            min="1"
            max="50"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] tabular-nums focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`month-${packageName || 'general'}`}
            className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
          >
            Preferred Travel Month
          </label>
          <select
            id={`month-${packageName || 'general'}`}
            value={preferredMonth}
            onChange={(e) => setPreferredMonth(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors"
          >
            {TRAVEL_MONTHS.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor={`message-${packageName || 'general'}`}
          className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#555A54] mb-1.5"
        >
          Additional Message
        </label>
        <textarea
          id={`message-${packageName || 'general'}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share room preferences, departure city, senior citizen assistance needs, or any questions..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F1]/60 border border-[#242824]/15 rounded-sm text-[#242824] placeholder:text-[#555A54]/60 focus:outline-none focus:border-[#064E3B] focus:bg-white transition-colors resize-y"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 text-sm text-[#7f1d1d] bg-[#fef2f2] border border-[#fecaca] px-3.5 py-2.5 rounded-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center py-3 px-6 bg-[#064E3B] text-[#FAF8F1] text-sm font-medium rounded-sm hover:bg-[#0B2F27] transition-colors disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Enquiry'}
        </button>
        {!compact && (
          <a
            href={buildEnquiryWhatsAppUrl({
              fullName: fullName.trim() || 'Prospective Pilgrim',
              phone: phone.trim() || 'Shared on chat',
              email: email.trim(),
              interestedIn,
              travellers,
              preferredMonth,
              message: message.trim(),
              packageName,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 px-5 border border-[#064E3B]/30 text-[#064E3B] text-sm font-medium rounded-sm hover:bg-[#064E3B]/5 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Enquiry
          </a>
        )}
      </div>

      <p className="mt-3 text-xs text-[#555A54] leading-relaxed">
        No advance payment is collected online. Package pricing and availability are shared in
        writing prior to confirmation.
      </p>
    </form>
  );
};
