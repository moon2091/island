/**
 * Single Source of Truth for Island Camping Bangladesh
 * Update prices, contacts, or upcoming trip dates here once — everywhere updates automatically.
 */

export const SITE_CONFIG = {
  brandName: 'Island Camping Bangladesh',
  domain: 'https://islandcampingbangladesh.com',
  owner: {
    name: 'Mohiyuddeen',
    role: 'Founder & Owner',
    bnRole: 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী',
    // Supply owner portrait at /images/owner-mohiyuddeen.jpg when ready
    photo: null,
  },
  guide: {
    name: 'Aiub Khan',
    bnName: 'আইয়ুব খান',
    role: 'Local Guide & Porjoton Booth Coordinator',
    bnRole: 'লোকাল গাইড ও পর্যটন বুথ সমন্বয়ক',
    photo: '/images/aiub-khan-guide.jpg',
    phone: '01719368178',
    telHref: 'tel:+8801719368178',
    waHref: 'https://wa.me/8801719368178',
  },
  contacts: {
    whatsappDisplay: '+8801713880032',
    whatsappDigits: '8801713880032',
    email: 'islandcampingbangladesh@gmail.com',
    facebookUrl: 'https://www.facebook.com/islandcampingbangladesh',
    youtubeUrl: 'https://www.youtube.com/channel/UCBBQ5XJoCJKOdiwcF6QCCdQ',
    whatsappCommunityUrl: 'https://chat.whatsapp.com/KfL57wvJKvQBmF0V4LkP34?s=cl&p=i&iam=2',
    boothLocation: 'চর মোন্তাজ লঞ্চঘাট, রাঙ্গাবালী, পটুয়াখালী (Char Montaz Launch Ghat, Rangabali, Patuakhali)',
  },
  pricing: {
    usdRate: 118,
    dhakaCabinBdt: 4900,
    dhakaDeckBdt: 4000,
    charMontazBdt: 2500,
    woodenCottagePerNightBdt: 1000,
    woodenCottageMaxGuests: 3,
    standardDurationBn: '২ দিন ১ রাত',
    standardDurationEn: '2 Days / 1 Night',
    advancePercent: 50,
    dhakaCabinAdvanceBdt: 2450,
    dhakaDeckAdvanceBdt: 2000,
    charMontazAdvanceBdt: 1250,
  },
  bookingPolicy: {
    advancePercent: 50,
    bkashNumber: '01719368178',
    bkashLabel: 'bKash (Personal): 01719368178 — Aiub Khan',
    balanceNoteBn: 'বাকি ৫০% চর মোন্তাজে পৌঁছে সরাসরি আইয়ুব খানের হাতে পরিশোধ করবেন।',
    cabinNoteBn:
      'সিঙ্গেল কেবিন ১ জন এবং ডাবল কেবিন ২ জন — আপনার গ্রুপ অনুযায়ী WhatsApp-এ আরামদায়ক প্রাইভেট কেবিন নিশ্চিত করা হবে।',
    cancelFullRefundDays: 7,
  },
  /**
   * Editable Upcoming Trips / Availability
   * Owner can update dates & seat status here in 5 seconds without touching UI code.
   */
  upcomingTrips: [
    {
      id: 'weekly-thu',
      label: 'প্রতি বৃহস্পতিবার রাত (ঢাকা সদরঘাট থেকে)',
      enLabel: 'Every Thursday Night (Dhaka Sadarghat)',
      status: 'বুকিং চলছে • Open',
    },
    {
      id: 'custom-anyday',
      label: 'কাস্টম / প্রাইভেট গ্রুপ (যেকোনো সুবিধাজনক দিন)',
      enLabel: 'Custom / Private Group (Any Convenient Day)',
      status: 'WhatsApp-এ নিশ্চিত করুন',
    },
  ],
};
