import React from 'react';
import {
  ShieldCheck,
  UserCheck,
  MapPin,
  Mail,
  PhoneCall,
  MessageCircle,
  Compass,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Tilt3DCard } from './Tilt3DCard';

export function AboutTrustSection() {
  const { owner, guide, contacts } = SITE_CONFIG;

  return (
    <section
      id="about-us"
      className="py-14 sm:py-20 bg-sand-50 border-b border-sand-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-100 text-olive-800 border border-sand-300 text-[11px] font-extrabold uppercase tracking-[0.18em] mb-3 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-campfire" />
            <span>WHO WE ARE • আমাদের পরিচিতি ও সরাসরি যোগাযোগ</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-nature-950 tracking-tight">
            About Island Camping Bangladesh
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
            আমরা কোনো মধ্যস্বত্বভোগী বা দালাল ছাড়াই সরাসরি স্থানীয় টিম ও চর মোন্তাজ পর্যটন বুথের মাধ্যমে চর হেয়ার ও সোনারচরে নিরাপদ ও পরিবেশবান্ধব ক্যাম্পিং ট্যুর পরিচালনা করি।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Owner */}
          <Tilt3DCard
            maxTilt={4}
            className="card-3d rounded-[28px] p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                {owner.photo ? (
                  <img
                    src={owner.photo}
                    alt={owner.name}
                    className="w-16 h-16 rounded-2xl object-cover shadow-md border border-sand-300 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-olive-800 text-campfire-sunset font-serif font-extrabold text-2xl flex items-center justify-center shadow-md shrink-0">
                    M
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-campfire block">
                    {owner.role}
                  </span>
                  <h3 className="font-serif text-xl font-extrabold text-nature-950">
                    {owner.name}
                  </h3>
                  <div className="text-xs text-stone-500 font-semibold">{owner.bnRole}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Island Camping Bangladesh-এর সার্বিক পরিচালনা, ট্যুর মান নিয়ন্ত্রণ, অনলাইন বুকিং ও অতিথি সেবার দায়িত্বে আছেন স্বত্বাধিকারী <strong>{owner.name}</strong>।
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-sand-200 space-y-2 text-xs">
              <a
                href={`mailto:${contacts.email}`}
                className="flex items-center gap-2 text-nature-950 hover:text-campfire font-bold transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-campfire shrink-0" />
                <span>{contacts.email}</span>
              </a>
              <a
                href={`https://wa.me/${contacts.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-900 hover:text-emerald-700 font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366] shrink-0" />
                <span>WhatsApp: {contacts.whatsappDisplay}</span>
              </a>
            </div>
          </Tilt3DCard>

          {/* Card 2: Local Guide Aiub Khan */}
          <Tilt3DCard
            maxTilt={4}
            className="card-3d rounded-[28px] p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                {guide.photo ? (
                  <img
                    src={guide.photo}
                    alt={`${guide.name} — ${guide.bnRole}`}
                    className="w-16 h-16 rounded-2xl object-cover object-top shadow-md border border-terracotta-200 shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-terracotta-100 text-campfire flex items-center justify-center shadow-md border border-terracotta-200 shrink-0">
                    <UserCheck className="w-8 h-8" />
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-olive-700 block">
                    LOCAL GUIDE
                  </span>
                  <h3 className="font-serif text-xl font-extrabold text-nature-950">
                    {guide.name} ({guide.bnName})
                  </h3>
                  <div className="text-xs text-stone-500 font-semibold">{guide.bnRole}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                চর মোন্তাজ লঞ্চঘাটে অতিথিদের রিসিভ করা, নিরাপদ রিজার্ভ ট্রলার পরিচালনা, চর হেয়ার ক্যাম্পসাইটে খাবার-দাবার, কাঠের কটেজ ও রাতের নিরাপত্তার সরাসরি তত্ত্বাবধান করেন <strong>{guide.bnName}</strong>।
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-sand-200 flex flex-wrap gap-2">
              <a
                href={guide.telHref}
                className="flex-1 py-2.5 px-3 rounded-full btn-3d-ivory text-nature-950 font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-campfire" />
                <span>Call: {guide.phone}</span>
              </a>
              <a
                href={guide.waHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 px-3 rounded-full btn-3d-whatsapp text-emerald-950 font-black text-xs flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-emerald-950" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Tilt3DCard>

          {/* Card 3: Char Montaz Porjoton Booth */}
          <Tilt3DCard
            maxTilt={4}
            className="card-3d-olive text-white rounded-[28px] p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-campfire/25 border border-campfire/50 text-campfire-sunset flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-campfire-sunset block">
                    ON-GROUND BASE
                  </span>
                  <h3 className="font-serif text-xl font-extrabold text-white">
                    চর মোন্তাজ পর্যটন বুথ
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-sand-200 leading-relaxed">
                চর মোন্তাজ লঞ্চঘাটে আমাদের নিজস্ব <strong>পর্যটন তথ্য কেন্দ্র (Porjoton Booth)</strong> রয়েছে। লঞ্চ থেকে নামার পর এখান থেকেই ট্রলার, ভ্রমণ গাইড ও দ্বীপের আবহাওয়া-জোয়ারের সর্বশেষ তথ্য দেওয়া হয়।
              </p>
              <div className="mt-4 p-3 rounded-2xl bg-white/10 border border-white/15 flex items-start gap-2 text-xs text-sand-100">
                <MapPin className="w-4 h-4 text-campfire-sunset shrink-0 mt-0.5" />
                <span>{contacts.boothLocation}</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15">
              <a
                href="#porjoton-booth"
                className="w-full py-2.5 px-4 rounded-full btn-3d-ivory text-nature-950 font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <span>পর্যটন বুথের ভিডিও দেখুন &rarr;</span>
              </a>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
