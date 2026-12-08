import React, { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

// Auto-expires after 16 December 2026, 11:59:59 PM Bangladesh Time (UTC+6)
const AD_EXPIRY_DATE = new Date('2026-12-16T23:59:59+06:00');
const SESSION_DISMISS_KEY = 'island_16dec_ad_dismissed';

const PREWRITTEN_MESSAGE =
  'আসসালামু আলাইকুম Island Camping BD! আমি ১৬ ডিসেম্বর বিজয় দিবস স্পেশাল (৩ দিন ২ রাত — সোনারচর ও চর হেয়ার) প্যাকেজটি বুক করতে চাই। বিস্তারিত ও আসন সংখ্যা জানাবেন প্লিজ।';

const WHATSAPP_16DEC_URL = `https://wa.me/8801713880032?text=${encodeURIComponent(
  PREWRITTEN_MESSAGE
)}`;

export function VictoryDayPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    if (now > AD_EXPIRY_DATE) return;

    try {
      if (sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true') return;
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage access errors
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="16 December Victory Day Special Package"
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-nature-950 shadow-2xl border border-white/15 animate-in zoom-in-95 duration-200"
      >
        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close ad"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/25 flex items-center justify-center shadow-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Clickable Ad Poster */}
        <a
          href={WHATSAPP_16DEC_URL}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            trackEvent('ad_16dec_popup_click', { campaign: '16_dec_victory_day_special' });
            handleClose();
          }}
          className="block group"
          title="Click to book 16 December Special Package on WhatsApp"
        >
          <img
            src="/images/victory-day-16-dec-ad.jpg"
            alt="বিজয় দিবস স্পেশাল • ১৬ ডিসেম্বর — ৩ দিন ২ রাত সোনারচর ও চর হেয়ার"
            className="w-full h-auto block object-contain group-hover:brightness-105 transition-all"
          />

          {/* Bottom Direct WhatsApp CTA Strip */}
          <div className="p-3 sm:p-4 bg-gradient-to-r from-[#128C7E] via-[#25D366] to-[#20ba59] text-emerald-950 flex items-center justify-center gap-2 font-black text-xs sm:text-sm">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-emerald-950 shrink-0" />
            <span>Book 16 Dec Special on WhatsApp &rarr;</span>
          </div>
        </a>
      </div>
    </div>
  );
}
