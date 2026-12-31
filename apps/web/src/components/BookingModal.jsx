import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Users,
  ArrowRight,
  MessageCircle,
  PhoneCall,
  Home,
  FileText,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { OFFICIAL_PACKAGES, WOODEN_COTTAGE_ADDON } from '../data/seedCampsites';
import { trackEvent } from '../utils/analytics';
import { CustomDatePicker } from './CustomDatePicker';
import { downloadBookingInvoicePdf, generateInvoiceId } from '../utils/invoicePdf';

const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdjw17xkfaTaEbOj8R1lFnAXB0Z_K1oVMfdcvjP7vJxHeKfbw/formResponse';

const GOOGLE_FORM_PUBLIC_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdjw17xkfaTaEbOj8R1lFnAXB0Z_K1oVMfdcvjP7vJxHeKfbw/viewform';

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

function normalizeBdPhone(raw) {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (!digits) return '';
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('0')) return `88${digits}`;
  return `880${digits}`;
}

function isValidBdPhone(raw) {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  return /^(8801[3-9]\d{8}|01[3-9]\d{8}|1[3-9]\d{8})$/.test(digits);
}

export function BookingModal({
  bookingPayload,
  onClose,
  currency = 'BDT',
}) {
  const [step, setStep] = useState('form'); // 'form' | 'confirmed'
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [error, setError] = useState('');
  const [invoiceId, setInvoiceId] = useState('');
  const [showTeamTemplate, setShowTeamTemplate] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const { checkIn, guests, initialPackageId, initialCottageCount } = bookingPayload || {};

  // Clean, simple booking form state (no meal preferences)
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [tourDate, setTourDate] = useState(
    checkIn || new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [selectedPkgId, setSelectedPkgId] = useState(initialPackageId || 'dhaka_all_inclusive');
  const [guestSelection, setGuestSelection] = useState(() => {
    const n = Number(guests) || 2;
    return n >= 10 ? '10+' : String(Math.max(1, n));
  });
  const [cottageCount, setCottageCount] = useState(Number(initialCottageCount) || 0);
  const [notes, setNotes] = useState('');

  const activePackage =
    OFFICIAL_PACKAGES.find((p) => p.id === selectedPkgId) || OFFICIAL_PACKAGES[0];

  const guestCountNum = parseInt(guestSelection.replace(/[^0-9]/g, ''), 10) || 1;
  const packageSubtotalBdt = guestCountNum * activePackage.price;
  const cottageSubtotalBdt = cottageCount * WOODEN_COTTAGE_ADDON.pricePerNight;
  const grandTotalBdt = packageSubtotalBdt + cottageSubtotalBdt;
  const advanceAmountBdt = Math.min(grandTotalBdt, guestCountNum * 2000);
  const balanceAmountBdt = grandTotalBdt - advanceAmountBdt;

  const formatPrice = (amount) => {
    if (currency === 'USD') {
      return `$${Math.round(amount / 118)}`;
    }
    return `৳${amount.toLocaleString()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const todayIso = new Date().toISOString().split('T')[0];

    if (!guestName.trim() || !guestPhone.trim() || !tourDate) {
      setError('অনুগ্রহ করে আপনার নাম, হোয়াটসঅ্যাপ/মোবাইল নম্বর এবং ভ্রমণের তারিখ দিন।');
      return;
    }

    if (!isValidBdPhone(guestPhone)) {
      setError('অনুগ্রহ করে একটি সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX বা +88017XXXXXXXX)।');
      return;
    }

    if (tourDate < todayIso) {
      setError('অতীতের তারিখ নির্বাচন করা যাবে না। অনুগ্রহ করে আজ বা পরবর্তী কোনো তারিখ বেছে নিন।');
      return;
    }

    if (guestCountNum < 1) {
      setError('অতিথি সংখ্যা কমপক্ষে ১ জন হতে হবে।');
      return;
    }

    setLoading(true);
    setError('');
    const newInvoiceId = generateInvoiceId();

    try {
      const params = new URLSearchParams();
      params.append('entry.1938463685', guestName.trim());
      params.append('entry.1588443647', guestPhone.trim());

      // Google Forms date fields use _year, _month, _day
      const [year, month, day] = tourDate.split('-');
      if (year && month && day) {
        params.append('entry.1213386665_year', String(parseInt(year, 10)));
        params.append('entry.1213386665_month', String(parseInt(month, 10)));
        params.append('entry.1213386665_day', String(parseInt(day, 10)));
      }

      params.append('entry.1165344799', guestSelection);

      const structuredSummary = [
        `Invoice: ${newInvoiceId}`,
        `Package: ${activePackage.shortLabel} (৳${activePackage.price}/person)`,
        cottageCount > 0
          ? `Wooden Cottage: ${cottageCount} x ৳${WOODEN_COTTAGE_ADDON.pricePerNight} = ৳${cottageSubtotalBdt}`
          : 'Stay: Standard Beach Tent',
        `Est. Grand Total: ৳${grandTotalBdt.toLocaleString()}`,
        notes.trim() ? `Guest Note: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      params.append('entry.204232563', structuredSummary);

      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: params.toString(),
      });

      trackEvent('booking_form_submit', {
        invoice_id: newInvoiceId,
        tour_name: activePackage.shortLabel,
        tour_date: tourDate,
        guests: guestSelection,
        cottage_count: cottageCount,
        value: grandTotalBdt,
        currency: 'BDT',
      });

      setInvoiceId(newInvoiceId);
      setStep('confirmed');
    } catch (err) {
      console.error('Google Form submission error:', err);
      setError('সাবমিট করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা সরাসরি WhatsApp করুন।');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    setPdfLoading(true);
    try {
      await downloadBookingInvoicePdf({
        invoiceId: invoiceId || generateInvoiceId(),
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        tourDate,
        packageTitle: activePackage.title,
        packageDuration: activePackage.duration,
        packagePrice: activePackage.price,
        guests: guestCountNum,
        cottageCount,
        cottagePricePerNight: WOODEN_COTTAGE_ADDON.pricePerNight,
        notes: notes.trim(),
      });
      trackEvent('invoice_pdf_download', { invoice_id: invoiceId, value: grandTotalBdt });
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setPdfLoading(false);
    }
  };

  const cottageLineBn =
    cottageCount > 0
      ? `🏡 কাঠের কটেজ: ${cottageCount}টি (+৳${cottageSubtotalBdt.toLocaleString()} / ১ রাত)`
      : `⛺ থাকা: প্রিমিয়াম বিচ তাঁবু (প্যাকেজের অন্তর্ভুক্ত)`;

  // Message sent by Client -> Island Camping BD / Aiub Bhai
  const whatsappSummaryText = `আসসালামু আলাইকুম Island Camping BD! আমি নতুন বুকিং সাবমিট করেছি।
🧾 Invoice ID: ${invoiceId}
👤 নাম: ${guestName}
📱 মোবাইল: ${guestPhone}
📅 ভ্রমণের তারিখ: ${tourDate}
📦 প্যাকেজ: ${activePackage.title} (৳${activePackage.price.toLocaleString()}/জন)
👥 অতিথি সংখ্যা: ${guestSelection} জন
${cottageLineBn}
💰 মোট আনুমানিক বিল: ৳${grandTotalBdt.toLocaleString()}${notes.trim() ? `\n📝 নোট: ${notes.trim()}` : ''}`;

  // Order Confirmation Message Template for Aiub Bhai -> Client WhatsApp
  const clientConfirmationTemplate = `আসসালামু আলাইকুম ${guestName || '[অতিথির নাম]'}! 🌊🏕️
Island Camping Bangladesh-এ আপনার বুকিং রিকোয়েস্ট পেয়েছি।

🧾 Invoice ID: ${invoiceId || 'ICB-XXXXXX'}
📅 ভ্রমণের তারিখ: ${tourDate}
📦 প্যাকেজ: ${activePackage.title}
👥 অতিথি সংখ্যা: ${guestSelection} জন (৳${activePackage.price.toLocaleString()} × ${guestCountNum} = ৳${packageSubtotalBdt.toLocaleString()})
${cottageLineBn}
💰 মোট বিল: ৳${grandTotalBdt.toLocaleString()}
💳 বুকিং টোকেন মানি (৳২,০০০/জন অ্যাডভান্স): ৳${advanceAmountBdt.toLocaleString()}
📱 bKash (Personal): 01719368178 — Aiub Khan (রেফারেন্স: ${invoiceId || 'ICB-XXXXXX'})
💵 বাকি টাকা (৳${balanceAmountBdt.toLocaleString()}): চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে

📌 নিশ্চিন্ত নীতিমালা ও তথ্য:
• ৭ দিন আগে বাতিল করলে ১০০% রিফান্ড; ৭ দিনের মধ্যে ১ বার ফ্রি ডেট পরিবর্তন; আবহাওয়ার কারণে বাতিল হলে সম্পূর্ণ রিফান্ড বা ফ্রি ডেট পরিবর্তন।
• কেবিন: সিঙ্গেল কেবিন ১ জন, ডাবল কেবিন ২ জন (গ্রুপ অনুযায়ী নিশ্চিত করা হবে)।
• লঞ্চে খাবার অন্তর্ভুক্ত নয়; চর মোন্তাজ নামার পর দ্বীপের সব খাবার প্যাকেজের অন্তর্ভুক্ত।

যেকোনো প্রয়োজনে যোগাযোগ করুন:
📱 লোকাল গাইড আইয়ুব খান: 01719368178
💬 অফিসিয়াল WhatsApp: +8801713880032
🌐 https://islandcampingbangladesh.com

চর হেয়ারে আপনাকে স্বাগতম! ✨`;

  const clientWaPhone = normalizeBdPhone(guestPhone);

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(clientConfirmationTemplate);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2500);
    } catch {
      // ignore clipboard fallback
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-3d rounded-[28px] sm:rounded-[32px] max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 text-stone-400 hover:text-stone-700 p-1.5 rounded-full hover:bg-sand-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-md ring-2 ring-sand-300 shrink-0 bg-sand-50">
                <img
                  src="/images/brand-logo-3d.png?v=4"
                  alt="Island Camping BD Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-campfire text-[11px] font-extrabold uppercase tracking-[0.14em]">
                  সহজ ও দ্রুত বুকিং • Simple Tour Booking
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-nature-950 leading-tight mt-0.5">
                  Book Char Hare Island Tour
                </h2>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 1. Package Selection (3 Clear Official Options) */}
              <div>
                <label className="block text-xs font-extrabold text-nature-950 mb-2">
                  Select Your Package (প্যাকেজ বেছে নিন) *
                </label>
                <div className="space-y-2">
                  {OFFICIAL_PACKAGES.map((pkg) => {
                    const isSelected = selectedPkgId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start justify-between gap-3 ${
                          isSelected
                            ? 'bg-olive-900 text-white border-campfire shadow-md'
                            : 'bg-white text-nature-950 border-sand-300 hover:border-olive-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-extrabold text-xs sm:text-sm leading-snug">
                              {pkg.shortLabel}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isSelected
                                  ? 'bg-white/15 text-sand-100'
                                  : 'bg-sand-100 text-stone-600'
                              }`}
                            >
                              {pkg.duration}
                            </span>
                          </div>
                          <p
                            className={`text-[11px] mt-1 leading-snug ${
                              isSelected ? 'text-sand-200' : 'text-stone-500'
                            }`}
                          >
                            {pkg.note}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`text-base sm:text-lg font-black leading-none ${
                              isSelected ? 'text-campfire-sunset' : 'text-nature-950'
                            }`}
                          >
                            {formatPrice(pkg.price)}
                          </div>
                          <span
                            className={`text-[10px] font-semibold ${
                              isSelected ? 'text-sand-300' : 'text-stone-400'
                            }`}
                          >
                            / জন
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Full Name (আপনার নাম) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="আপনার পুরো নাম লিখুন"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-sand-300 rounded-xl text-base sm:text-sm font-semibold focus:ring-2 focus:ring-olive-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    WhatsApp / Mobile (মোবাইল নম্বর) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="017XXXXXXXX"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-sand-300 rounded-xl text-base sm:text-sm font-semibold focus:ring-2 focus:ring-olive-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* 3. Tour Start Date + Number of Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-campfire" />
                    <span>Tour Start Date (ভ্রমণের তারিখ) *</span>
                  </label>
                  <CustomDatePicker
                    value={tourDate}
                    minDate={new Date().toISOString().split('T')[0]}
                    onChange={setTourDate}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-campfire" />
                    <span>Number of Guests (কতজন?) *</span>
                  </label>
                  <select
                    value={guestSelection}
                    onChange={(e) => setGuestSelection(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border-2 border-sand-300 rounded-2xl text-base sm:text-sm font-extrabold text-nature-950 focus:ring-2 focus:ring-olive-800 focus:outline-none"
                  >
                    {GUEST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt} {opt === '1' ? 'Guest (১ জন)' : `Guests (${opt} জন)`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4. Optional Wooden Cottage Add-On (+৳1,000 / Night, Max 3 Guests) */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#FFF8EE] to-[#F9EBD6] border border-terracotta-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-campfire/15 text-campfire flex items-center justify-center shrink-0">
                      <Home className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-nature-950">
                        🏡 কাঠের কটেজ যোগ করবেন? (Wooden Cottage)
                      </div>
                      <div className="text-[11px] text-stone-600 font-medium">
                        সর্বোচ্চ ৩ জন / কটেজ &bull; অতিরিক্ত +{formatPrice(WOODEN_COTTAGE_ADDON.pricePerNight)} / প্রতি কটেজ প্রতি রাত (প্রতি জন নয়)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setCottageCount(num)}
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-all ${
                          cottageCount === num
                            ? 'bg-campfire text-white shadow-sm'
                            : 'bg-white text-stone-700 border border-sand-300 hover:bg-sand-100'
                        }`}
                      >
                        {num === 0 ? 'না (Tent)' : `${num}টি`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Optional Special Notes */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Special Notes (বিশেষ কোনো অনুরোধ — ঐচ্ছিক)
                </label>
                <textarea
                  rows={2}
                  placeholder="যেমন: লঞ্চ কেবিন সিঙ্গেল/ডাবল বা অন্য কোনো প্রশ্ন (না থাকলে খালি রাখুন)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-sand-300 rounded-xl text-base sm:text-sm font-medium focus:ring-2 focus:ring-olive-800 focus:outline-none resize-none"
                />
              </div>

              {/* Transparent Price Summary */}
              <div className="p-4 bg-sand-200/80 rounded-2xl border border-sand-300 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-700 font-semibold">
                  <span>
                    {activePackage.shortLabel} ({guestSelection} × {formatPrice(activePackage.price)})
                  </span>
                  <span>{formatPrice(packageSubtotalBdt)}</span>
                </div>
                {cottageCount > 0 && (
                  <div className="flex items-center justify-between text-xs text-terracotta-900 font-bold">
                    <span>
                      কাঠের কটেজ ({cottageCount}টি × {formatPrice(WOODEN_COTTAGE_ADDON.pricePerNight)})
                    </span>
                    <span>+{formatPrice(cottageSubtotalBdt)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-sand-300 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block">
                      Estimated Total (মোট আনুমানিক বিল)
                    </span>
                    <div className="text-xl font-black text-nature-950">
                      {formatPrice(grandTotalBdt)}
                      {guestSelection === '10+' && (
                        <span className="text-xs font-semibold text-stone-500 ml-1">+</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold border border-emerald-200 inline-block">
                      বুকিং টোকেন মানি: {formatPrice(advanceAmountBdt)}
                    </span>
                    <div className="text-[10px] text-stone-600 font-semibold mt-1">
                      ৳২,০০০/জন অ্যাডভান্স • বাকি চর মোন্তাজে
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-sand-300/70 text-[11px] text-stone-600 leading-snug">
                  ✅ <strong>নিশ্চিন্ত নীতিমালা:</strong> ৭ দিন আগে বাতিল করলে ১০০% রিফান্ড &bull; ৭ দিনের মধ্যে ১ বার ফ্রি ডেট পরিবর্তন &bull; আবহাওয়ার কারণে বাতিল হলে রিফান্ড বা ফ্রি ডেট পরিবর্তন।
                </div>
              </div>

              {/* Primary 3D Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 btn-3d-terracotta text-white rounded-full font-extrabold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Submitting Booking Request...</span>
                ) : (
                  <>
                    <span>Submit Booking &amp; Generate Invoice (বুকিং জমা দিন)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Quick WhatsApp / Direct Form Fallback */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-stone-500">
                <a
                  href={`https://wa.me/8801713880032?text=${encodeURIComponent(whatsappSummaryText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-emerald-800 hover:underline inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
                  <span>Or Book Directly on WhatsApp (+8801713880032)</span>
                </a>
                <a
                  href={GOOGLE_FORM_PUBLIC_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-stone-500 hover:text-nature-900 underline"
                >
                  Open Google Form directly
                </a>
              </div>
            </form>
          </div>
        ) : (
          /* Step 2: Instant Confirmation + PDF Invoice Download + Client Confirmation Template */
          <div className="text-center py-1">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider bg-emerald-100 px-3 py-1 rounded-full">
              Booking Received • #{invoiceId}
            </span>

            <h2 className="font-serif text-2xl font-extrabold text-nature-950 mt-2.5 mb-1">
              ধন্যবাদ, {guestName}! 🏕️✨
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mb-4 leading-relaxed">
              আপনার বুকিং রিকোয়েস্ট (<strong>#{invoiceId}</strong>) সফলভাবে জমা হয়েছে। লোকাল গাইড <strong>আইয়ুব খান (01719368178)</strong> সাধারণত <strong>৩০ মিনিট – ২ ঘণ্টার মধ্যে</strong> WhatsApp-এ আপনার সাথে যোগাযোগ করে সিট কনফার্ম করবেন।
            </p>

            {/* Summary Card */}
            <div className="bg-white rounded-2xl border border-sand-300 p-4 text-left mb-4 space-y-2 text-xs">
              <div className="flex justify-between pb-2 border-b border-sand-200">
                <span className="text-stone-500 font-semibold">Invoice ID</span>
                <span className="font-black text-campfire">{invoiceId}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-sand-200">
                <span className="text-stone-500 font-semibold">Guest &amp; Phone</span>
                <span className="font-bold text-stone-900">
                  {guestName} ({guestPhone})
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-sand-200">
                <span className="text-stone-500 font-semibold">Tour Date</span>
                <span className="font-bold text-stone-900">{tourDate}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-sand-200 gap-3">
                <span className="text-stone-500 font-semibold shrink-0">Package</span>
                <span className="font-bold text-nature-950 text-right">
                  {activePackage.shortLabel} ({guestSelection} × {formatPrice(activePackage.price)})
                </span>
              </div>
              {cottageCount > 0 && (
                <div className="flex justify-between pb-2 border-b border-sand-200">
                  <span className="text-stone-500 font-semibold">Wooden Cottage</span>
                  <span className="font-bold text-terracotta-900">
                    {cottageCount}টি (+{formatPrice(cottageSubtotalBdt)})
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-0.5 pb-2 border-b border-sand-200">
                <span className="text-stone-600 font-extrabold">Estimated Total</span>
                <span className="font-black text-sm text-nature-950">
                  {formatPrice(grandTotalBdt)}
                </span>
              </div>
              <div className="pt-1 bg-pink-50/90 border border-pink-200 rounded-xl p-3 space-y-1">
                <div className="flex justify-between font-extrabold text-pink-900">
                  <span>বুকিং টোকেন মানি (৳২,০০০/জন অ্যাডভান্স)</span>
                  <span>{formatPrice(advanceAmountBdt)}</span>
                </div>
                <div className="text-[11px] text-stone-700 leading-snug">
                  <strong>bKash (Personal): 01719368178 — Aiub Khan</strong><br />
                  রেফারেন্সে লিখুন: <strong className="text-campfire">{invoiceId}</strong> &bull; বাকি টাকা ({formatPrice(balanceAmountBdt)}) চর মোন্তাজে পৌঁছে দেবেন।
                </div>
              </div>
            </div>

            {/* Primary Actions: Download PDF Invoice + WhatsApp Confirm */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={pdfLoading}
                className="w-full py-3.5 px-4 btn-3d-terracotta text-white rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <FileText className="w-4 h-4" />
                <span>
                  {pdfLoading ? 'Generating PDF Invoice...' : 'Download PDF Invoice (ইনভয়েস ডাউনলোড করুন)'}
                </span>
              </button>

              <a
                href={`https://wa.me/8801713880032?text=${encodeURIComponent(whatsappSummaryText)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 btn-3d-whatsapp text-emerald-950 rounded-full font-black text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-950" />
                <span>Send Booking on WhatsApp (+8801713880032)</span>
              </a>

              <a
                href={`https://wa.me/8801719368178?text=${encodeURIComponent(whatsappSummaryText)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 btn-3d-ivory text-nature-950 rounded-full font-bold text-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-campfire" />
                <span>WhatsApp Local Guide Aiub Bhai (01719368178)</span>
              </a>
            </div>

            {/* Team / Aiub Bhai Client Confirmation Message Template Drawer */}
            <div className="mt-4 pt-4 border-t border-sand-300 text-left">
              <button
                type="button"
                onClick={() => setShowTeamTemplate((v) => !v)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-sand-200/70 hover:bg-sand-200 text-xs font-extrabold text-nature-950 transition-colors"
              >
                <span>📋 Order Confirmation WhatsApp Template (For Team / Aiub Bhai)</span>
                {showTeamTemplate ? (
                  <ChevronUp className="w-4 h-4 text-campfire" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-campfire" />
                )}
              </button>

              {showTeamTemplate && (
                <div className="mt-2.5 p-3.5 rounded-2xl bg-white border border-sand-300 space-y-2.5">
                  <pre className="whitespace-pre-wrap font-sans text-[11px] text-stone-700 leading-relaxed bg-sand-50 p-3 rounded-xl border border-sand-200 max-h-44 overflow-y-auto">
                    {clientConfirmationTemplate}
                  </pre>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyTemplate}
                      className="flex-1 py-2 px-3 rounded-full btn-3d-ivory text-nature-950 text-xs font-extrabold flex items-center justify-center gap-1.5"
                    >
                      {copiedTemplate ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-campfire" />
                          <span>Copy Confirmation Message</span>
                        </>
                      )}
                    </button>
                    {clientWaPhone && (
                      <a
                        href={`https://wa.me/${clientWaPhone}?text=${encodeURIComponent(clientConfirmationTemplate)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2 px-3 rounded-full btn-3d-whatsapp text-emerald-950 text-xs font-black flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
                        <span>Send to Client WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onClose}
              className="mt-4 text-xs font-bold text-stone-500 hover:text-stone-900"
            >
              Close &amp; Return to Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
