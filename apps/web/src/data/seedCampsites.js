export const DESTINATIONS = [
  {
    id: 1,
    name: "Char Heyar",
    bn_name: "চর হেয়ার",
    district: "Patuakhali (Rangabali)",
    ghat_name: "Char Montaz Ghat / Koralia Launch Ghat",
    boat_schedule: "Daily launch from Dhaka (Sadarghat) to Char Montaz / Galachipa departing 5:30 PM. From Char Montaz, local engine trawler / speedboat to Char Heyar (approx 45-60 mins crossing through calm estuary).",
    banner_image: "/images/char-heyar-sandbar.jpg",
    description: "The crown jewel of southern sandbar islands in the Bay of Bengal. Known for millions of red crabs, virgin jhau forest, wooden watchtower, and the nomadic Manta fishing community."
  },
  {
    id: 2,
    name: "Shonar Char",
    bn_name: "সোনার চর",
    district: "Patuakhali (Rangabali)",
    ghat_name: "Galachipa / Char Montaz Ghat",
    boat_schedule: "Connecting trawlers leave Char Montaz at 8:00 AM and 1:00 PM. Reserve speedboats can reach Shonar Char in 40 mins from Kuakata or Char Montaz.",
    banner_image: "/images/shonar-char-sunset.jpg",
    description: "The 'Golden Island' blessed with vast Sundarbans-like mangrove forests, herds of wild spotted deer, and endless golden sandbars where both sunrise and sunset paint the sea."
  },
  {
    id: 3,
    name: "Jahaj Mara",
    bn_name: "জাহাজ মারা",
    district: "Patuakhali (Rangabali)",
    ghat_name: "Jahaj Mara Canal Ghat",
    boat_schedule: "Country boats and trawlers depart Galachipa or Kuakata Gangamati canal daily. Accessible by scenic boat cruise through sheltered coastal waterways.",
    banner_image: "/images/jahaj-mara-estuary.jpg",
    description: "Untouched and quiet island retreat with rolling grassy dykes, pine tree groves, calm tidal waters, and total solitude away from any tourist crowd."
  },
  {
    id: 4,
    name: "Char Montaz",
    bn_name: "চর মোন্তাজ",
    district: "Patuakhali (Rangabali)",
    ghat_name: "Char Montaz Central Launch Ghat",
    boat_schedule: "Direct Dhaka-Char Montaz launch (MV Pubali / MV Sundarban fleet) arrives every morning at 7:30 AM. Internal wooden boats available at all hours.",
    banner_image: "/images/manta-community-boats.jpg",
    description: "The vibrant gateway island and ancestral home of the indigenous water-dwelling Manta Community (মান্তা যাযাবর সম্প্রদায়). Featuring peaceful island village homestays."
  },
  {
    id: 5,
    name: "Kuakata",
    bn_name: "কুয়াকাটা",
    district: "Patuakhali",
    ghat_name: "Gangamati & Kawar Char Estuary Ghat",
    boat_schedule: "Direct highway bus connection from Dhaka via Padma & Payra bridges (approx 6-7 hrs). Marine speedboats and trawlers to Char Heyar, Shonar Char depart Gangamati.",
    banner_image: "/images/kuakata-gangchil-beach.jpg",
    description: "The panoramic launchpad where sunrise and sunset embrace the Bay of Bengal, offering luxury coastal safari glamping and quick boat charters to the outer chars."
  }
];

export const CATEGORIES = [
  { id: "all", name: "All Camps", icon: "Compass" },
  { id: "char_heyar", name: "Char Heyar Camps", icon: "Waves" },
  { id: "manta", name: "Manta Community Life", icon: "Sailboat" },
  { id: "mangrove", name: "Mangrove & Wilderness", icon: "Trees" },
  { id: "homestay", name: "Village Homestays", icon: "Tent" },
  { id: "glamping", name: "Kuakata Glamping", icon: "Sparkles" },
];

export const WINTER_ECO_TOUR = {
  id: "winter-eco-tour-char-hare",
  badge: "শীতের বিশেষ ইকো-ট্যুর • Winter Special",
  title: "শীতের বিশেষ ইকো-ট্যুর: চরমোন্তাজ থেকে সোনারচর ও চর হেয়ার এডভেঞ্চার!",
  en_title: "Winter Special Eco-Tour: Char Montaz to Shonar Char & Char Hare Adventure",
  price: 2500,
  price_label: "২,৫০০ টাকা (প্রতি জন)",
  duration: "২ দিন ১ রাত (All-Inclusive)",
  route_stops: [
    "চরমোন্তাজ লঞ্চঘাট",
    "চরতাপুসী",
    "চর কুসুম",
    "চর আন্ডা",
    "সোনারচর",
    "চর হেয়ার"
  ],
  contacts: {
    whatsapp_number: "+8801713880032",
    whatsapp_label: "WhatsApp Business (Booking & Queries)",
    guide_name: "Aiub Khan (আইয়ুব খান)",
    guide_role: "Local Guide — Contact for Any Queries",
    guide_phone: "01719368178"
  },
  itinerary: [
    {
      day: "দিন ১",
      step: 1,
      title: "সকালের যাত্রা",
      detail: "চরমোন্তাজ লঞ্চঘাট থেকে ট্রলারে করে যাত্রা শুরু।"
    },
    {
      day: "দিন ১",
      step: 2,
      title: "যাত্রাপথে প্রাকৃতিক দৃশ্য",
      detail: "ট্রলারে বসে উপভোগ করবেন চরতাপুসী, চর কুসুম, চর আন্ডা এবং সোনারচরের ক্যানেল ও চ্যানেলের অপরূপ সৌন্দর্য।"
    },
    {
      day: "দিন ১",
      step: 3,
      title: "বন্যপ্রাণী ও পাখির কলকাকলি",
      detail: "ম্যানগ্রোভ বনের পাশ দিয়ে যাওয়ার সময় দেখা মিলবে অসংখ্য দেশি ও পরিযায়ী পাখির। ভাগ্য ভালো থাকলে খাল পাড়ে হরিণ ও বুনো মহিষের দেখা পেতে পারেন!"
    },
    {
      day: "দিন ১",
      step: 4,
      title: "সোনারচর ও বন বিভাগ অফিস",
      detail: "সোনারচর চ্যানেল ধরে বন বিভাগ অফিস এলাকা অতিক্রম করে সোনারচর বিচে পৌঁছানো এবং ১ ঘণ্টার রিফ্রেশমেন্ট বিরতি।"
    },
    {
      day: "দিন ১",
      step: 5,
      title: "চর হেয়ারে অবতরণ ও বিকেলের আনন্দ",
      detail: "চর হেয়ারে নেমে সৈকতে ফুটবল খেলা, সাগরের জলে গোসল এবং ইচ্ছেমতো ভ্রমণ। বিকেলে বালুচরে লাল কাঁকড়ার ছোটাছুটি দেখা ও বনের ভেতরে ঘুরে দেখা।"
    },
    {
      day: "দিন ১",
      step: 6,
      title: "সূর্যাস্ত ও বারবিকিউ নাইট",
      detail: "সন্ধ্যায় বিচে চোখ জুড়ানো সূর্যাস্ত উপভোগ। সন্ধ্যা নামলে ক্যাম্পসাইটে ফেরা, বারবিকিউ নাইট, ফায়ারক্যাম্প এবং তারার নিচে তাঁবুতে রাত্রিযাপন।"
    },
    {
      day: "দিন ২",
      step: 7,
      title: "দ্বিতীয় দিন ও সূর্যোদয়",
      detail: "সকালে ঘুম থেকে উঠে মোহনীয় সূর্যোদয় দর্শন, চরে চরে বেড়ানো মহিষ ও ভেড়ার পাল দেখা।"
    },
    {
      day: "দিন ২",
      step: 8,
      title: "ফিরতি যাত্রা",
      detail: "সকালে রাজকীয় নাস্তা শেষে নিজস্ব সময় কাটানো। সকাল ১১:০০ টায় ট্রলারে করে চরমোন্তাজ ঘাটের উদ্দেশ্যে যাত্রা এবং ঘাটে পৌঁছে সুন্দর স্মৃতি নিয়ে ট্যুর সমাপ্তি।"
    }
  ],
  royal_menu: [
    {
      slot: "যাত্রার শুরুতে",
      en_slot: "Welcome Snacks",
      items: ["হালকা স্ন্যাকস"]
    },
    {
      slot: "দুপুরের খাবার",
      en_slot: "Royal Island Lunch",
      items: [
        "দেশী লাল চালের ভাত",
        "দেশি ভর্তা ও ভাজি",
        "তাজা সামুদ্রিক মাছ (২টি আইটেম)",
        "দেশি মুরগি / হাঁসের মাংস",
        "পাতলা ডাল"
      ]
    },
    {
      slot: "সন্ধ্যা ও রাতের বারবিকিউ",
      en_slot: "Evening & Night BBQ",
      items: ["তাজা চিকেন বারবিকিউ", "গরম রুটি / পরোটা"]
    },
    {
      slot: "রাতের প্রধান খাবার",
      en_slot: "Main Night Dinner",
      items: ["গরম ভাত", "তাজা মাছের তরকারি", "ডাল"]
    },
    {
      slot: "দ্বিতীয় দিন সকালের নাস্তা",
      en_slot: "Day 2 Royal Breakfast",
      items: [
        "ডিম খিচুড়ি / ঐতিহ্যবাহী ইলিশ খিচুড়ি",
        "অথবা নরম পরোটা ও ডিম ভাজি"
      ]
    }
  ],
  packing_notice: "বিদ্যুৎ নেই (সৌর বিদ্যুতের সুবিধা রয়েছে)। তাই প্রস্তুতি নিয়ে আসা জরুরি।",
  packing_items: [
    "ব্যক্তিগত ওষুধ (অবশ্যই সাথে রাখবেন)",
    "পাওয়ার ব্যাংক ও চার্জার",
    "শীতের কাপড় / জ্যাকেট ও ক্যাপ",
    "টর্চলাইট ও হালকা তোয়ালে"
  ],
  inclusions: [
    "চরমোন্তাজ – সোনারচর – চর হেয়ার যাতায়াতের ট্রলার ভাড়া",
    "সব বেলার মানসম্মত খাবার (১টি স্ন্যাকস, ১টি প্রিমিয়াম বারবিকিউ, ২টি প্রধান খাবার ও ১টি নাস্তা)",
    "প্রিমিয়াম তাঁবুতে রাত্রিযাপন (Tent Stay)",
    "অভিজ্ঞ লোকাল গাইড (আইয়ুব খান) ও ক্যাম্পিং সহায়তা"
  ]
};

export const DHAKA_WEEKEND_PACKAGE = {
  id: "dhaka-char-hare-weekend-6200",
  badge: "ঢাকা থেকে লঞ্চ কেবিন সহ • 3 Nights 2 Days",
  title: "ঢাকা – চরমোন্তাজ – চর হেয়ার – ঢাকা উইকএন্ড প্যাকেজ",
  en_title: "Dhaka – Char Montaz – Char Hare – Dhaka (Launch Cabin Package)",
  price: 6200,
  price_label: "৬,২০০ টাকা (প্রতি জন)",
  duration: "৩ রাত ২ দিন (3 Nights, 2 Days)",
  departure: "বৃহস্পতিবার সন্ধ্যা ৬:০০ টা — ঢাকা সদরঘাট লঞ্চঘাট (Thursday 6:00 PM)",
  arrival_back: "রবিবার সকাল — ঢাকা সদরঘাট প্রত্যাবর্তন (Sunday Morning)",
  route_stops: [
    "ঢাকা সদরঘাট (বৃহঃ ৬:০০ PM)",
    "চরমোন্তাজ",
    "সোনারচর",
    "চর হেয়ার",
    "চরমোন্তাজ",
    "ঢাকা (রবিবার সকাল)"
  ],
  inclusions: [
    "ঢাকা ↔ চরমোন্তাজ যাওয়া-আসার লঞ্চ কেবিন ভাড়া (Launch Cabin Included)",
    "লঞ্চে কেবিন ডিনার ও সকালের নাস্তা অন্তর্ভুক্ত (Launch Dinner & Breakfast)",
    "চরমোন্তাজ – সোনারচর – চর হেয়ার যাতায়াতের ট্রলার ভাড়া",
    "দ্বীপে সব বেলার মানসম্মত খাবার, প্রিমিয়াম তাঁবু, BBQ ও ফায়ারক্যাম্প",
    "অভিজ্ঞ লোকাল গাইড আইয়ুব খান ও সার্বক্ষণিক ক্যাম্পিং সহায়তা"
  ]
};

export const VICTORY_DAY_PACKAGE = {
  id: "victory-day-16-dec-3d2n",
  badge: "🇧🇩 ১৬ই ডিসেম্বর বিজয় দিবস স্পেশাল • ৩ দিন ২ রাত",
  title: "বিজয় দিবস স্পেশাল: সোনারচর ও চর হেয়ার (৩ দিন ২ রাত)",
  en_title: "16 December Victory Day Special: Shonar Char & Char Hare (3D / 2N)",
  duration: "৩ দিন ২ রাত (7 Royal Meals Included)",
  route_summary: "চরমোন্তাজ ➔ চরকুসুম ➔ চর তাপুষী শুঁটকি পল্লী ➔ চর আন্ডা ➔ চর হেয়ার ➔ সোনারচর ('মিনি সুন্দরবন') ➔ টাইগার দ্বীপ ➔ চরমোন্তাজ",
  inclusions: [
    "আরামদায়ক তাঁবুতে ২ রাত যাপন (আলাদা স্লিপিং ব্যাগ, বালিশ ও কম্বল)",
    "সম্পূর্ণ ভ্রমণের জন্য রিজার্ভ ট্রলার ও অভিজ্ঞ ২ জন মাঝি-মাল্লা",
    "৭ বেলার রাজকীয় খাবার (হাঁস, ২ পদ সামুদ্রিক মাছ, BBQ, ইলিশ খিচুড়ি ও পরোটা)",
    "ঝুলন্ত ব্রিজ ট্রেইল, লাল কাঁকড়া, ফানুস ওড়ানো, ক্যাম্পফায়ার ও সোনারচর 'মিনি সুন্দরবন'",
    "বিচ বিনোদনের জন্য ফুটবল, মাছ ধরার জাল ও অভিজ্ঞ স্থানীয় গাইড আইয়ুব খান"
  ],
  days: [
    {
      day: "১ম দিন: চরমোন্তাজ ➔ চর হেয়ার ও বিচ ক্যাম্পিং",
      points: [
        "সকাল ০৯:০০টা: চরমোন্তাজ থেকে রিজার্ভ ট্রলারে যাত্রা (হালকা স্ন্যাক্স)। পথে চরকুসুম, চর তাপুষী শুঁটকি পল্লী ও চর আন্ডায় জেলেদের মাছ ধরা দর্শন।",
        "সকাল ১১:০০টা: চর হেয়ারে পৌঁছানো, সমুদ্রে গোসল ও বিচে ফ্রি টাইম। দুপুর ০২:০০টায় খাবার ও বিশ্রাম।",
        "বিকেল ০৩:০০টা: চর হেয়ারের বনের ভেতর ট্রেইল ও ঝুলন্ত ব্রিজ পরিদর্শন।",
        "সন্ধ্যা ও রাত: লাল কাঁকড়ার ছোটাছুটি ও সূর্যাস্ত, রাতে বারবিকিউ, আড্ডা, ফানুস ওড়ানো, ক্যাম্পফায়ার ও তাঁবুতে রাত্রিযাপন।"
      ]
    },
    {
      day: "২য় দিন: সোনারচর ('মিনি সুন্দরবন') ভ্রমণ ও চর হেয়ারে ফেরা",
      points: [
        "ভোর ও সকাল: সূর্যোদয় দর্শন ও বিচে মহিষ-ভেড়ার পাল দেখা। সকাল ০৯:০০টায় নাস্তা শেষে ট্রলারে সোনারচর যাত্রা।",
        "দিনভর সোনারচর: ৮ কিমি দীর্ঘ সৈকত ও ২,২০০ হেক্টরের সংরক্ষিত বন ('মিনি সুন্দরবন')—বুনো মহিষ, হাজারো অতিথি পাখি, হরিণ ও মাছ ধরার অভিজ্ঞতা।",
        "দুপুর ও সন্ধ্যা: ট্রলারে দুপুরের খাবার, সূর্যাস্ত দেখে সন্ধ্যায় চর হেয়ারে ফেরা, ডিনার ও তাঁবুতে রাত্রিযাপন।"
      ]
    },
    {
      day: "৩য় দিন: টাইগার দ্বীপ হয়ে চরমোন্তাজে প্রত্যাবর্তন",
      points: [
        "সকাল: সকালের নাস্তা গ্রহণ ও শেষ মুহূর্তের দ্বীপ বিলাস।",
        "সকাল ১১:০০টা: চর হেয়ার থেকে রওনা হয়ে টাইগার দ্বীপ হয়ে চরমোন্তাজ লঞ্চ ঘাটে প্রত্যাবর্তন ও ট্যুর সমাপ্তি।"
      ]
    }
  ],
  seven_meals: [
    "১ম দিন: যাত্রাপথে হালকা স্ন্যাক্স | দুপুরে: দেশি লাল চালের ভাত, ভর্তা, ২ আইটেম সামুদ্রিক মাছ, হাঁস ও ডাল | রাতে: মাছ/চিকেন বারবিকিউ ও লুচি/পরোটা",
    "২য় দিন: সকালে: ইলিশ খিচুড়ি, বেগুন ও পোড়া মরিচ | দুপুরে: প্যাকেট খাবার (অথবা ভাত, মাছ/মুরগি ও ডাল) | রাতে: ভাত, মুরগি/মাছ ও ডাল",
    "৩য় দিন: সকালে: পরোটা, ভাজি ও ডিম"
  ]
};

export const SEED_CAMPSITES = [
  {
    id: 1,
    title: "Char Hare the Mysterious Island - Winter Eco-Tour & Beach Camp",
    bn_title: "শীতের বিশেষ ইকো-ট্যুর: চরমোন্তাজ – সোনারচর – চর হেয়ার এডভেঞ্চার",
    slug: "char-hare-mysterious-island",
    destination_id: 1,
    destination: {
      id: 1,
      name: "Char Heyar",
      bn_name: "চর হেয়ার",
      district: "Patuakhali (Rangabali)",
      ghat_name: "Char Montaz Launch Ghat"
    },
    category: "Char Heyar Camps",
    price_per_night: 2500,
    all_inclusive: true,
    capacity: 10,
    description: "শীতের বিশেষ অল-ইনক্লুসিভ ইকো-ট্যুর! চরমোন্তাজ লঞ্চঘাট থেকে ট্রলারে চরতাপুসী, চর কুসুম, চর আন্ডা ও সোনারচর চ্যানেল হয়ে সোনারচর বিচে রিফ্রেশমেন্ট এবং চর হেয়ারে প্রিমিয়াম তাঁবুতে রাত্রিযাপন। থাকছে লাল কাঁকড়ার সৈকত, ফুটবল, সূর্যাস্ত-সূর্যোদয়, ফায়ারক্যাম্প, ৫ বেলার রাজকীয় খাবার (লাল চালের ভাত, ২ পদ সামুদ্রিক মাছ, দেশি মুরগি/হাঁস, চিকেন বারবিকিউ ও ইলিশ/ডিম খিচুড়ি) এবং অভিজ্ঞ লোকাল গাইড আইয়ুব খানের সার্বক্ষণিক সহায়তা।",
    who_can_come: "যারা নীরবে নিভৃতে তাবুতে থেকে সমুদ্র, বালিয়াড়ি, লাল কাঁকড়া, ম্যানগ্রোভ বনের হরিণ-পাখি ও ঝাউগাছের অকৃত্রিম রূপ দেখতে ভালোবাসেন। প্রকৃতি ও সমুদ্রের প্রেমে যাদের মন শান্ত হয়।",
    who_not_suited: "যাদের খুঁতখুঁতে স্বভাব, আউটডোরে ক্যাম্পিং করার অভিজ্ঞতা বা ধারণা নেই, এবং বিলাসবহুল পাঁচ তারকা হোটেলের মানসিকতা নিয়ে দ্বীপে আসতে চান—তাদের জন্য নয়। (দ্বীপে গ্রিড বিদ্যুৎ নেই, সৌর বিদ্যুতের সুবিধা রয়েছে।)",
    meal_plan: {
      start_snacks: "যাত্রার শুরুতে: হালকা স্ন্যাকস",
      lunch: "দেশী লাল চালের ভাত + দেশি ভর্তা ও ভাজি + তাজা সামুদ্রিক মাছ (২টি আইটেম) + দেশি মুরগি / হাঁসের মাংস + পাতলা ডাল",
      dinner_bbq: "সন্ধ্যা ও রাতের বারবিকিউ: তাজা চিকেন বারবিকিউ + গরম রুটি / পরোটা",
      main_dinner: "রাতের প্রধান খাবার: গরম ভাত + তাজা মাছের তরকারি + ডাল",
      breakfast: "দ্বিতীয় দিন সকালের নাস্তা: ডিম খিচুড়ি / ঐতিহ্যবাহী ইলিশ খিচুড়ি অথবা নরম পরোটা ও ডিম ভাজি"
    },
    amenities: [
      "Char Montaz – Shonar Char – Char Hare Round-Trip Trawler Included",
      "All 5 Royal Meals Included (Snacks, Lunch, BBQ, Main Dinner, Breakfast)",
      "Premium Tent Stay with Pillows, Foam & Warm Blankets",
      "Experienced Local Guide Aiub Khan (01719368178) & Crew",
      "Island's Only Wooden Watch Tower",
      "Solar Electricity Facility (Off-Grid Eco Power)",
      "3 Clean Low-Commode Washrooms & 2 Sweet Water Tube-Wells",
      "3 Large Wooden Machangs, 40+ Tents & 30+ Hammocks",
      "Beach Football, Volleyball, Swings & Acoustic Music",
      "Campfire, BBQ Night & Stargazing",
      "Nighttime Security Guard Patrol",
      "Zero Crowd - Private Beach Feel"
    ],
    images: [
      "/images/winter-ecotour-hero.jpg",
      "/images/winter-ecotour-poster.jpg",
      "/images/char-heyar-watchtower.jpg",
      "/images/char-heyar-red-crabs.jpg",
      "/images/seafood-bbq.jpg"
    ],
    rating: 4.98,
    review_count: 68,
    instant_book: true,
    host_name: "Local Guide Aiub Khan & Island Crew",
    host_phone: "+8801713880032",
    local_guide_phone: "01719368178",
    host_badge: "Verified Local Guide & Island Guardian",
    ghat_info: "Char Montaz Launch Ghat → Char Tapushi → Char Kusum → Char Anda → Shonar Char → Char Hare (Trawler Included)",
    boat_schedule: "Morning trawler departs Char Montaz Launch Ghat through Shonar Char channel to Char Hare. Return trawler departs Char Hare at 11:00 AM next day.",
    rules: [
      "বিদ্যুৎ নেই (সৌর বিদ্যুতের সুবিধা রয়েছে)—তাই ব্যক্তিগত ওষুধ ও পাওয়ার ব্যাংক সাথে নিয়ে আসা জরুরি।",
      "দ্বীপে কোনো প্রকার প্লাস্টিক বা আবর্জনা ফেলা সম্পূর্ণ নিষিদ্ধ (Leave No Trace)।",
      "এটি একটি নির্জন দ্বীপ—প্রাকৃতিক কারণে মেন্যু বা জোয়ার-ভাটার সময়সূচি সামান্য পরিবর্তিত হতে পারে।"
    ]
  },
  {
    id: 2,
    title: "Manta Community Boat & Canal Living Experience",
    bn_title: "মান্তা যাযাবর সম্প্রদায় বোট ও ক্যানেল ক্যাম্পিং",
    slug: "manta-community-living-experience",
    destination_id: 4,
    destination: {
      id: 4,
      name: "Char Montaz",
      bn_name: "চর মোন্তাজ",
      district: "Patuakhali (Rangabali)",
      ghat_name: "Char Montaz Central Launch Ghat"
    },
    category: "Manta Community Life",
    price_per_night: 1400,
    special_package_price: 1800,
    capacity: 3,
    description: "চর মোন্তাজ ও চর হেয়ারের বুকে যুগ যুগ ধরে নৌকায় জীবনযাপন করা জলের যাযাবর 'মান্তা সম্প্রদায়'-এর সাথে গভীর মানবিক ও সাংস্কৃতিক মেলবন্ধন। মান্তা পরিবারের সাথে ঐতিহ্যবাহী কাঠের ছৈ-ওয়ালা নৌকায় জোয়ার-ভাটায় ভেসে থাকা, তাদের সাথে জাল ফেলে তাজা ইলিশ ও সামুদ্রিক মাছ ধরা, এবং নৌকার মাটির চুলায় রান্নার অবিস্মরণীয় অভিজ্ঞতা।",
    who_can_come: "যারা জলজ যাযাবর জীবনধারা, নদী-উপকূলের মানুষ এবং লোকজ সংস্কৃতির প্রতি শ্রদ্ধাশীল। ফটোগ্রাফার, লেখক এবং বাস্তব জীবন সন্ধানী পরিব্রাজক।",
    who_not_suited: "যাদের জল-ভীতি আছে কিংবা যাযাবর জনগোষ্ঠীর জীবনধারাকে সম্মান জানানোর মানসিকতা নেই।",
    meal_plan: {
      lunch: "তাজা নদীর ইলিশ / রূপচাঁদা মাছ + গরম ভাত + কাঁচামরিচ ও পেঁয়াজ + ডাল",
      afternoon: "নৌকায় বসে ধোঁয়া ওঠা আদা চা ও মুড়ি",
      dinner_bbq: "জ্বালানো কাঠকয়লায় তাজা নদীর মাছ পোড়া + স্থানীয় রুটি ও পেঁয়াজ-টমেটো ভর্তা",
      breakfast: "গরম খিচুড়ি ও ডিম ভুনা"
    },
    amenities: [
      "Traditional Wooden Roofed Boat (ছৈ-ওয়ালা নৌকা) Overnight Stay",
      "Clean Bedding, Mosquito Nets & Pillows",
      "Fresh River Hilsa & Fish Meals Prepared on Boat",
      "Artisan Fishing Net Casting with Manta Elders",
      "Char Montaz Canal Dyke Sunset Walking Tour",
      "Life Jackets & Emergency Buoys",
      "Solar Lantern & Mobile Charging Hub",
      "Clean Village Washroom Access on Canal Bank"
    ],
    images: [
      "/images/manta-community-boats.jpg",
      "/images/manta-fishing.jpg",
      "/images/manta-boat-life.jpg",
      "/images/char-montaz-village.jpg",
      "/images/char-montaz-homestay.jpg"
    ],
    rating: 4.9,
    review_count: 42,
    instant_book: true,
    host_name: "Kader Majhi & Manta Community Elders",
    host_phone: "+8801713880032",
    host_badge: "Indigenous Manta Cultural Host",
    ghat_info: "Char Montaz canal landing point, 5 mins walk from Launch Ghat",
    boat_schedule: "Direct launch reaches Char Montaz daily at 7:30 AM. Kader Majhi meets you at the pontoon.",
    rules: [
      "মান্তা পরিবারের সদস্য ও নারীদের অনুমতি ছাড়া ব্যক্তিগত ছবি তোলা যাবে না।",
      "নদীতে কোনো প্লাস্টিক বা আবর্জনা ফেলা যাবে না।",
      "নৌকায় চলাফেরার সময় লাইফ জ্যাকেট ব্যবহার বাধ্যতামূলক।"
    ]
  },
  {
    id: 3,
    title: "Shonar Char Golden Mangrove Wilderness Camp",
    bn_title: "সোনার চর ম্যানগ্রোভ ও ওয়াইল্ডারনেস ক্যাম্প",
    slug: "shonar-char-wilderness-camp",
    destination_id: 2,
    destination: {
      id: 2,
      name: "Shonar Char",
      bn_name: "সোনার চর",
      district: "Patuakhali (Rangabali)",
      ghat_name: "Galachipa / Char Montaz Ghat"
    },
    category: "Mangrove & Wilderness",
    price_per_night: 1800,
    special_package_price: 2300,
    capacity: 4,
    description: "বঙ্গোপসাগরের কোলঘেঁষে গড়ে ওঠা অপরূপ ম্যানগ্রোভ বন ও অবিরাম সোনালী সৈকতের দ্বীপ 'সোনার চর'। ভোরের সূর্যোদয় এবং গোধূলির সূর্যাস্ত দুটোই অবলোকন করা যায় একই স্থান থেকে। বনের গভীর ট্রেইলে চিত্রা হরিণের পদচিহ্ন, বানর ও দেশি-বিদেশি পরিযায়ী পাখির মেলা। ক্যাম্পসাইটে রয়েছে শক্তিশালী ওয়াটারপ্রুফ তাবু, ফায়ার পিট ও বনফায়ারের ব্যবস্থা।",
    who_can_come: "যারা বন্য ম্যানগ্রোভ, হরিণের ট্রেইল, লাল কাঁকড়া ও সোনালী বালুকাবেলায় ক্যাম্পিং ভালোবাসেন।",
    who_not_suited: "বন্য প্রকৃতির নিঃশব্দতা যাদের সহ্য হয় না কিংবা যারা শহরের বিলাসবহুল আসবাব ছাড়া থাকতে পারেন না।",
    meal_plan: {
      lunch: "ভাত + হরিণঘাটা/চর মন্টাজের সামুদ্রিক মাছ + ডিম + ভর্তা + ডাল",
      afternoon: "লেবুর শরবত ও পেঁয়াজু/মুড়ি মাখা",
      dinner_bbq: "সৈকতে লাইভ চিকেন/ফিশ বার্বিকিউ + গরম পরোটা + সস",
      breakfast: "ভুনা খিচুড়ি + ডিম অমলেট + আচার"
    },
    amenities: [
      "Safari Canvas Dome Tents with Thermal Foam",
      "Campfire & Mangrove Fire Ring",
      "Guided Forest Trail for Wild Deer Watching",
      "Fresh Tube-well Water",
      "Eco Bio-Washrooms",
      "Solar Lighting & USB Hub",
      "First Aid & Emergency Radio",
      "Local Forest Scout & Guide"
    ],
    images: [
      "/images/shonar-char-mangrove.jpg",
      "/images/shonar-char-deer.jpg",
      "/images/shonar-char-sunset.jpg",
      "/images/char-heyar-tents.jpg",
      "/images/seafood-bbq.jpg"
    ],
    rating: 4.88,
    review_count: 34,
    instant_book: true,
    host_name: "Alamgir Hossain",
    host_phone: "+8801713880032",
    host_badge: "Shonar Char Wildlife Ranger",
    ghat_info: "Pick-up from Char Montaz via scenic 40 mins engine trawler",
    boat_schedule: "Morning trawler departs Char Montaz at 8:30 AM to Shonar Char channel.",
    rules: [
      "বন্য হরিণকে কোনো অবস্থাতেই তাড়া করা বা খাবার দেওয়া যাবে না।",
      "বনে প্রবেশকালে কোনো প্রকার প্লাস্টিক বা দাহ্য পদার্থ নেওয়া নিষেধ।",
      "সূর্যাস্তের পর বনের গহীনে একাকী প্রবেশ নিষিদ্ধ।"
    ]
  },
  {
    id: 4,
    title: "Char Montaz Village Eco-Homestay",
    bn_title: "চর মোন্তাজ ভিলেজ ইকো-হোমস্টে",
    slug: "char-montaz-village-homestay",
    destination_id: 4,
    destination: {
      id: 4,
      name: "Char Montaz",
      bn_name: "চর মোন্তাজ",
      district: "Patuakhali (Rangabali)",
      ghat_name: "Char Montaz Central Launch Ghat"
    },
    category: "Village Homestays",
    price_per_night: 1200,
    special_package_price: 1600,
    capacity: 5,
    description: "চর মোন্তাজ দ্বীপের শান্ত সবুজ গ্রামে স্থানীয় পরিবারের আতিথেয়তায় কাঠের দোতলা মাটির ভিটের ঘরে থাকার খাঁটি অভিজ্ঞতা। উঠোনে হ্যামকে শুয়ে বাতাস খাওয়া, সাইকেলে মেঠোপথে ঘুরে বেড়ানো, তাজা হাঁসের মাংস ও নদীর ইলিশ খাওয়া এবং মান্তা খালের জেলেদের জীবনযাত্রা কাছ থেকে দেখার সুযোগ।",
    who_can_come: "গ্রাম্য জীবন, আন্তরিক আতিথেয়তা ও মেঠোপথপ্রেমী ভ্রমণপিপাসু পরিবার বা বন্ধুদের জন্য আদর্শ।",
    who_not_suited: "শহুরে কৃত্রিম বিলাসিতা প্রত্যাশীদের জন্য নয়।",
    meal_plan: {
      lunch: "গ্রাম্য হাঁসের ঝাল ভুনা / তাজা ইলিশ মাছ + ঢেঁকিছাঁটা চালের ভাত + কচুশাক/ভর্তা + পাতলা ডাল",
      afternoon: "গাছের ডাবের পানি ও ঘরে ভাজা চালের মোয়া/মুড়ি",
      dinner_bbq: "দেশি মুরগি ভুনা / বার্বিকিউ + চিতই পিঠা/রুটি",
      breakfast: "হাঁসের ডিম পোচ + চালের আটার রুটি অথবা গরম খিচুড়ি"
    },
    amenities: [
      "Authentic Island Wooden Home Rooms",
      "Fresh Village Cooked Traditional Meals",
      "Village Bicycles for Island Touring",
      "Clean Sanitary Toilet & Bath",
      "Sweet Tube-well Water",
      "Courtyard Hammock & Open Porch",
      "24/7 Electricity via Solar & Battery",
      "Local Island Family Host"
    ],
    images: [
      "/images/char-montaz-homestay.jpg",
      "/images/char-montaz-village.jpg",
      "/images/manta-community-boats.jpg",
      "/images/manta-fishing.jpg",
      "/images/shonar-char-sunset.jpg"
    ],
    rating: 4.92,
    review_count: 28,
    instant_book: true,
    host_name: "Master Ruhul Amin",
    host_phone: "+8801713880032",
    host_badge: "Respected Island Educator & Host",
    ghat_info: "10 mins rickshaw or motorcycle ride from Char Montaz Launch Ghat",
    boat_schedule: "Direct launch from Dhaka docks right at Char Montaz Launch Ghat.",
    rules: [
      "গ্রাম্য পরিবেশের শালীনতা ও সংস্কৃতি রক্ষা করে চলাফেরা করতে হবে।",
      "ধূমপান কেবল বাড়ির নির্ধারিত খোলামেলা স্থানে অনুমোদিত।"
    ]
  },
  {
    id: 5,
    title: "Jahaj Mara Estuary Sunset Camp",
    bn_title: "জাহাজ মারা এস্টুয়ারি সানসেট ক্যাম্প",
    slug: "jahaj-mara-sunset-camp",
    destination_id: 3,
    destination: {
      id: 3,
      name: "Jahaj Mara",
      bn_name: "জাহাজ মারা",
      district: "Patuakhali (Rangabali)",
      ghat_name: "Jahaj Mara Canal Ghat"
    },
    category: "Mangrove & Wilderness",
    price_per_night: 1400,
    special_package_price: 1900,
    capacity: 3,
    description: "জাহাজ মারার শান্ত মোহনা ও ঝাউবাগানের ছায়ায় তাবু খাটিয়ে থাকার এক অপার্থিব রোমাঞ্চ। এখানে নেই কোনো মানুষের শোরগোল—আছে কেবল নদীর কলতান আর গোধূলির রক্তিম আকাশ। রাতে খোলা বালুচরে বসে তারা দেখার অপূর্ব সুযোগ।",
    who_can_come: "নিঃশব্দতা ও গভীর নির্জনতা প্রিয় ক্যাম্পার, কাপল ও ছোট ট্রাভেলার গ্রুপ।",
    who_not_suited: "জনবহুল বাজার বা আধুনিক রিসোর্ট প্রত্যাশীদের জন্য নয়।",
    meal_plan: {
      lunch: "ভাত + মোহনার টাটকা বেলে/কোড়াল মাছ + আলুভর্তা + ডাল",
      afternoon: "চা ও মুড়ি চানাচুর",
      dinner_bbq: "ক্যাম্পফায়ারে রোস্টেড চিকেন/মাছ বার্বিকিউ + রুটি",
      breakfast: "ডিম খিচুড়ি ও সালাদ"
    },
    amenities: [
      "Heavy-duty Windproof Dome Tent",
      "Comfortable Foam Mattress & Blanket",
      "Estuary Beach Campfire Ring & Wood",
      "Clean Drinking Water",
      "Sanitary Bio-Toilet Tent",
      "Solar Torch & Camping Lights",
      "Beach Chairs & Hammocks"
    ],
    images: [
      "/images/jahaj-mara-estuary.jpg",
      "/images/jahaj-mara-pines.jpg",
      "/images/char-heyar-campfire.jpg",
      "/images/char-heyar-tents.jpg",
      "/images/shonar-char-sunset.jpg"
    ],
    rating: 4.82,
    review_count: 22,
    instant_book: true,
    host_name: "Belal Hossain",
    host_phone: "+8801713880032",
    host_badge: "Estuary Navigator & Camp Host",
    ghat_info: "Pick up by country trawler from Jahaj Mara canal mouth",
    boat_schedule: "Connecting boats run daily from Galachipa and Char Montaz.",
    rules: [
      "জোয়ারের সময় নির্ধারিত উঁচু বালুর জায়গায় ক্যাম্প স্থাপন নিশ্চিত করা হয়।",
      "ক্যাম্পফায়ারের আগুন সম্পূর্ণ নিভিয়ে ঘুমাতে হবে।"
    ]
  },
  {
    id: 6,
    title: "Kuakata Gangchil Marine Glamping",
    bn_title: "কুয়াকাটা গাংচিল মেরিন গ্ল্যাম্পিং",
    slug: "kuakata-gangchil-glamping",
    destination_id: 5,
    destination: {
      id: 5,
      name: "Kuakata",
      bn_name: "কুয়াকাটা",
      district: "Patuakhali",
      ghat_name: "Gangamati & Kawar Char Estuary Ghat"
    },
    category: "Kuakata Glamping",
    price_per_night: 2400,
    special_package_price: 3000,
    capacity: 3,
    description: "কুয়াকাটার গঙ্গামতির নির্জন বিচ পয়েন্টে প্রিমিয়াম সাফারি গ্ল্যাম্পিং তাবু। একই সৈকত থেকে সূর্যোদয় ও সূর্যাস্ত দেখার রাজকীয় আনন্দ। এখান থেকেই নিয়মিত স্পিডবোট ও ট্রলারে করে চর হেয়ার, সোনার চর ও চর মোন্তাজে অ্যাডভেঞ্চার ডে-ট্রিপ পরিচালিত হয়।",
    who_can_come: "একটু বেশি আরামপ্রিয় ক্যাম্পার, কাপল ও ফ্যামিলি যারা চর হেয়ার ভ্রমণের আগে বা পরে কুয়াকাটায় সমুদ্রমুখী আরাম চান।",
    who_not_suited: "যারা কোনো নিয়ম মানতে চান না।",
    meal_plan: {
      lunch: "কুয়াকাটার সামুদ্রিক রূপচাঁদা/ইলিশ ফ্রাই + ভাত + রকমারি ভর্তা + ডাল",
      afternoon: "কফি/চা ও ফ্রুটস",
      dinner_bbq: "বিচ সাইড সিফুড ও চিকেন বার্বিকিউ প্ল্যাটার + নান রুটি",
      breakfast: "বুফে নাস্তা (পরোটা, ডিম, সবজি, ফল, চা)"
    },
    amenities: [
      "Luxury Safari Canvas Glamping Tent",
      "High-Density Spring Mattress & Crisp Linens",
      "Private Ensuite Sanitary Washroom",
      "Direct Oceanfront Sunrise & Sunset View",
      "220V Solar Inverter Electricity",
      "High-Speed Boat Charter Desk for Char Heyar",
      "Beach Loungers & Private Deck"
    ],
    images: [
      "/images/kuakata-glamping-tents.jpg",
      "/images/kuakata-gangchil-beach.jpg",
      "/images/char-heyar-sandbar.jpg",
      "/images/seafood-bbq.jpg",
      "/images/shonar-char-sunset.jpg"
    ],
    rating: 4.94,
    review_count: 48,
    instant_book: true,
    host_name: "Nazmul Hasan",
    host_phone: "+8801713880032",
    host_badge: "Coastal Glamping Specialist",
    ghat_info: "Gangamati Beach Point, 15 mins motorcycle/buggy ride from Kuakata Zero Point",
    boat_schedule: "Speedboat charters to Char Heyar and Shonar Char available every morning from Gangamati.",
    rules: [
      "তাবুর ভেতর ধূমপান নিষেধ।",
      "সৈকত পরিস্কার রাখার নিয়মাবলি মেনে চলতে হবে।"
    ]
  }
];

export const ADDONS_LIST = [
  {
    id: "special_meal",
    title: "Special Package Upgrade (স্পেশাল প্যাকেজ আপগ্রেড)",
    description: "দুপুরে চিকেন ও মাছ দুটোই + রাত ৮-৯ টায় পূর্ণাঙ্গ অতিরিক্ত ডিনার (ভাত, মাছ/মাংস, ভর্তা, ডাল)।",
    price: 500,
    unit: "per person"
  },
  {
    id: "manta_boat",
    title: "Manta Community Canal Wooden Boat Sail (মান্তা খালের দেশি নৌকা ভ্রমণ)",
    description: "মান্তা পরিবারের সাথে ঐতিহ্যবাহী ছৈ-ওয়ালা কাঠের নৌকায় ২ ঘণ্টার মোহনা ও ম্যানগ্রোভ খাল ভ্রমণ।",
    price: 450,
    unit: "per person"
  },
  {
    id: "watchtower_bonfire",
    title: "Acoustic Campfire & Cajon Musical Night (বনফায়ার ও মিউজিক নাইট)",
    description: "কাঠকয়লার আগুন, উকুলেলে ও কাহন বাজনার সাথে সৈকতে গান ও আড্ডার আয়োজন।",
    price: 300,
    unit: "per person"
  }
];
