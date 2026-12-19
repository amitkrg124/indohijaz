import React from 'react';
import {SITE_CONFIG} from '../data/siteConfig';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({type}) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F1] min-h-screen">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9D7C3B] mb-2.5">
          {SITE_CONFIG.companyName}
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.12] font-semibold text-[#0B2F27]">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-3 text-sm text-[#555A54]">
          Last reviewed: Editable placeholder — please confirm final legal review prior to public
          launch.
        </p>

        <div className="mt-10 bg-white border border-[#242824]/12 p-7 sm:p-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#242824]/85">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit an enquiry through this website, email, phone, or WhatsApp, we
                  may collect basic contact details such as your full name, mobile number, email
                  address, preferred travel month, number of travellers, and any message you choose
                  to share.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  2. How We Use Your Details
                </h2>
                <p>
                  Your information is used strictly to respond to your Hajj or Umrah enquiry,
                  prepare requested proposals, share documentation guidance, and communicate about
                  potential travel arrangements with {SITE_CONFIG.companyName}. We do not sell
                  personal contact details to third-party advertisers.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  3. Data Storage &amp; Security
                </h2>
                <p>
                  Form submissions on this website are prepared for direct WhatsApp or phone
                  communication with our team. A copy may be temporarily stored in your browser’s
                  local storage for convenience. Please avoid sending sensitive passport numbers or
                  payment details through general website enquiry forms.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  4. Contact Regarding Privacy
                </h2>
                <p>
                  To request correction or deletion of information you have shared with us, please
                  contact {SITE_CONFIG.email} or visit our office at {SITE_CONFIG.fullAddress}.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  1. Website Information &amp; Placeholders
                </h2>
                <p>
                  All package categories, descriptions, accommodation references, transport outlines,
                  and schedule placeholders presented on this website are provided for general
                  informational and enquiry purposes only. Final tariffs, hotel names, flight
                  details, and inclusions are confirmed exclusively in writing at the time of
                  booking.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  2. Enquiries Are Not Confirmed Bookings
                </h2>
                <p>
                  Submitting an enquiry form or contacting {SITE_CONFIG.companyName} via WhatsApp,
                  phone, or email does not create a confirmed reservation, seat allocation, or
                  contractual agreement until formally agreed in writing and subject to applicable
                  payment terms.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  3. Hajj &amp; Umrah Official Regulations
                </h2>
                <p>
                  All Hajj and Umrah travel arrangements, visas, quotas, entry permissions, health
                  guidelines, and eligibility requirements remain strictly subject to prevailing
                  laws and official approvals issued by the respective governments and competent
                  authorities. {SITE_CONFIG.companyName} does not guarantee visa issuance or
                  official approvals.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#0B2F27] mb-2">
                  4. Changes &amp; Cancellations
                </h2>
                <p>
                  Any booking modification, rescheduling, or cancellation is governed by the
                  specific airline, hotel, and service supplier rules disclosed in your written
                  booking confirmation prior to payment.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
