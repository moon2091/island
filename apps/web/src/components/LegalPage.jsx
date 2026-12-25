import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const LEGAL_DOCS = {
  '/terms': {
    title: 'Terms & Conditions | Island Camping Bangladesh',
    heading: 'Terms & Conditions (শর্তাবলি)',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. Booking & Confirmation',
        p: 'All tour requests submitted on islandcampingbangladesh.com are booking requests. Your seat, launch ticket (cabin or deck), and wooden cottage (if requested) are confirmed only after our team or Local Guide Aiub Khan verifies availability with you on WhatsApp (+8801713880032 / 01719368178).',
      },
      {
        h: '2. Package Scope & Launch Meals',
        p: 'Dhaka packages (৳4,900 Launch Cabin / ৳4,000 Launch Deck) include up-down launch tickets and all meals after landing at Char Montaz / Char Hare. Meals on the Dhaka–Char Montaz launch are not included in any package. Wooden Cottage (+৳1,000 per cottage per night, max 3 guests) is charged per cottage, not per person.',
      },
      {
        h: '3. Eco-Tourism & Island Conduct',
        p: 'Char Hare and Shonar Char are fragile coastal ecosystems. Guests must follow Leave No Trace rules: no plastic littering on the beach or mangrove trails, no disturbing red crabs, spotted deer, or migratory birds, and full cooperation with our local guide regarding tide and safety timings.',
      },
      {
        h: '4. Weather & Tide Safety',
        p: 'Coastal river and Bay of Bengal schedules depend on tide and weather conditions. For guest safety, route timings or departures may be adjusted by our local guide and boat crew if rough weather is forecast.',
      },
    ],
  },
  '/privacy': {
    title: 'Privacy Policy | Island Camping Bangladesh',
    heading: 'Privacy Policy (গোপনীয়তা নীতি)',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. Information We Collect',
        p: 'When you submit a tour booking request, we collect only the details you provide: your name, mobile/WhatsApp number, preferred tour date, selected package, guest count, optional wooden cottage request, and any notes you share.',
      },
      {
        h: '2. How We Use Your Information',
        p: 'Your contact details are used solely to confirm your tour, coordinate launch and trawler logistics with our Local Guide (Aiub Khan), and generate your booking invoice. We never sell or rent your phone number or personal information to third parties.',
      },
      {
        h: '3. Analytics & Cookies',
        p: 'We use Google Analytics (GA4) via Google Tag Manager to understand aggregate website traffic and improve our travel guides. No payment card numbers are collected on this website.',
      },
      {
        h: '4. Contact for Data Requests',
        p: `To update or delete your booking inquiry data, email us at ${SITE_CONFIG.contacts.email} or message our official WhatsApp Business desk at ${SITE_CONFIG.contacts.whatsappDisplay}.`,
      },
    ],
  },
  '/refund-policy': {
    title: 'Booking, Cancellation & Refund Policy | Island Camping Bangladesh',
    heading: 'Booking, Cancellation & Weather Policy',
    updated: '25 December 2026',
    sections: [
      {
        h: '1. Payment & Advance Confirmation',
        p: 'Online card/gateway payment is not taken automatically on the website. Payment method, advance deposit requirement, and remaining balance timing are confirmed directly with you via our official WhatsApp Business desk (+8801713880032) before you send any advance.',
      },
      {
        h: '2. Launch Cabin & Ticket Rules',
        p: 'For Dhaka Launch Cabin (৳4,900) and Launch Deck (৳4,000) packages, launch tickets are booked in advance with the launch operator. Any cancellation or reschedule requests should be communicated as early as possible on WhatsApp so our team can advise on refundable or transferable amounts.',
      },
      {
        h: '3. Weather & Tide Cancellations',
        p: 'If a trip cannot safely operate due to severe Bay of Bengal weather warnings or Coast Guard / BIWTA launch suspension, our team will contact all booked guests immediately to coordinate rescheduling or refund options directly.',
      },
      {
        h: '4. Direct Support',
        p: `For any booking, reschedule, or refund inquiry, please contact WhatsApp Business (${SITE_CONFIG.contacts.whatsappDisplay}), Local Guide Aiub Khan (${SITE_CONFIG.guide.phone}), or email ${SITE_CONFIG.contacts.email}.`,
      },
    ],
  },
};

export function getLegalDocByPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return LEGAL_DOCS[clean] || null;
}

export function LegalPage({ path, onBackHome }) {
  const doc = getLegalDocByPath(path) || LEGAL_DOCS['/terms'];

  useEffect(() => {
    const prev = document.title;
    document.title = doc.title;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      document.title = prev;
    };
  }, [doc]);

  return (
    <article className="bg-sand-100 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-nature-900 hover:text-campfire mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="card-3d rounded-[30px] p-6 sm:p-10 space-y-6">
          <div className="border-b border-sand-300 pb-5">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-campfire mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>OFFICIAL POLICY • LAST UPDATED {doc.updated}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-nature-950">
              {doc.heading}
            </h1>
          </div>

          <div className="space-y-5">
            {doc.sections.map((sec) => (
              <section key={sec.h} className="space-y-1.5">
                <h2 className="font-extrabold text-base sm:text-lg text-nature-950">
                  {sec.h}
                </h2>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {sec.p}
                </p>
              </section>
            ))}
          </div>

          <div className="pt-5 border-t border-sand-300 flex flex-wrap items-center gap-3 text-xs">
            <a
              href={`mailto:${SITE_CONFIG.contacts.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-3d-ivory text-nature-950 font-bold"
            >
              <Mail className="w-3.5 h-3.5 text-campfire" />
              <span>{SITE_CONFIG.contacts.email}</span>
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.contacts.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-3d-whatsapp text-emerald-950 font-black"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
              <span>WhatsApp: {SITE_CONFIG.contacts.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
