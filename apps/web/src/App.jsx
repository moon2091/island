import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CampsiteDetail } from './components/CampsiteDetail';
import { BookingModal } from './components/BookingModal';
import { LogisticsGuide } from './components/LogisticsGuide';
import { FeaturedVideos } from './components/FeaturedVideos';
import { TravelArticles } from './components/TravelArticles';
import { WinterEcoTour } from './components/WinterEcoTour';
import { TravelExperienceReels } from './components/TravelExperienceReels';
import { CommunitySocials } from './components/CommunitySocials';
import { RegionalSeoGuide } from './components/RegionalSeoGuide';
import { AboutTrustSection } from './components/AboutTrustSection';
import { LegalPage, getLegalDocByPath } from './components/LegalPage';
import { DestinationLandingPage } from './components/DestinationLandingPage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { fetchCampsites, fetchDestinations } from './api/client';
import { SEED_CAMPSITES } from './data/seedCampsites';
import { getSeoPageByPath } from './data/seoPages';

const STORAGE_WISHLIST_KEY = 'island_camping_wishlist';

export function App() {
  const [destinations, setDestinations] = useState([]);
  const [campsites, setCampsites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search state
  const [selectedDestination, setSelectedDestination] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All Camps');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [searchQuery, setSearchQuery] = useState('');

  // Currency state
  const [currency, setCurrency] = useState('BDT');

  // Wishlist state (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  // Active view states
  const [currentPath, setCurrentPath] = useState(
    () => (typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [activeCampsite, setActiveCampsite] = useState(null);
  const [bookingPayload, setBookingPayload] = useState(null);
  const [showLogistics, setShowLogistics] = useState(false);

  // Sync browser back/forward navigation for dedicated SEO landing pages
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setActiveCampsite(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToPath = (path) => {
    const target = path || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    setActiveCampsite(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSeoPage = getSeoPageByPath(currentPath);
  const activeLegalDoc = getLegalDocByPath(currentPath);

  // Load initial data once
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [dests, camps] = await Promise.all([
          fetchDestinations(),
          fetchCampsites(),
        ]);
        setDestinations(dests || []);
        setCampsites(camps || []);
      } catch (err) {
        console.error('Failed to load initial data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Wishlist toggle handler
  const handleToggleWishlist = (campsiteId) => {
    setWishlist((prev) => {
      const updated = prev.includes(campsiteId)
        ? prev.filter((id) => id !== campsiteId)
        : [...prev, campsiteId];
      try {
        localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  // Currency toggle handler
  const handleToggleCurrency = () => {
    setCurrency((prev) => (prev === 'BDT' ? 'USD' : 'BDT'));
  };

  // Navigation helpers
  const handleNavigateHome = () => {
    navigateToPath('/');
    setShowWishlistOnly(false);
    setSelectedDestination('All');
    setSelectedCategory('All Camps');
  };

  const handleOpenWinterBooking = (initialPackageId = 'dhaka_all_inclusive', initialWithCottage = false) => {
    const charHareCamp =
      campsites.find((c) => c.slug === 'char-hare-mysterious-island') ||
      SEED_CAMPSITES[0];
    const pkgId = typeof initialPackageId === 'string' ? initialPackageId : 'dhaka_all_inclusive';
    const withCottage = typeof initialWithCottage === 'boolean' ? initialWithCottage : false;
    setBookingPayload({
      campsite: charHareCamp,
      initialPackageId: pkgId,
      initialCottageCount: withCottage ? 1 : 0,
      checkIn: checkInDate || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      guests: guestsCount || 2,
    });
  };

  const handleSelectFooterDestination = (destName) => {
    const slugMap = {
      'Char Hare': '/char-hare',
      'Char Heyar': '/char-hare',
      'Char Montaz': '/char-montaz',
      'Shonar Char': '/shonar-char',
      'Char Kukri Mukri': '/char-kukri-mukri',
      'Jahaj Mara': '/jahajmara',
      Jahajmara: '/jahajmara',
    };
    if (slugMap[destName]) {
      navigateToPath(slugMap[destName]);
      return;
    }
    const pool = campsites.length ? campsites : SEED_CAMPSITES;
    const match = pool.find(
      (c) =>
        c.destination?.name?.toLowerCase() === destName.toLowerCase() ||
        c.title?.toLowerCase().includes(destName.toLowerCase())
    );
    if (match) {
      setActiveCampsite(match);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleNavigateHome();
    }
  };

  return (
    <div className="min-h-screen bg-sand-100 flex flex-col selection:bg-nature-200 selection:text-nature-900">
      
      {/* Top Sticky Navbar */}
      <Navbar
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
        onBookNow={handleOpenWinterBooking}
        onNavigateHome={handleNavigateHome}
        onOpenLogistics={() => setShowLogistics(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeLegalDoc ? (
          /* Legal & Policy Pages (/terms, /privacy, /refund-policy) */
          <LegalPage path={currentPath} onBackHome={handleNavigateHome} />
        ) : activeSeoPage ? (
          /* Dedicated Regional SEO Landing Page (/char-hare, /char-montaz, /shonar-char, /char-kukri-mukri, /jahajmara) */
          <DestinationLandingPage
            page={activeSeoPage}
            currency={currency}
            onBackHome={handleNavigateHome}
            onNavigateSlug={navigateToPath}
            onBookTour={handleOpenWinterBooking}
          />
        ) : activeCampsite ? (
          /* Detail View */
          <CampsiteDetail
            campsite={activeCampsite}
            currency={currency}
            isWishlisted={wishlist.includes(activeCampsite.id)}
            onToggleWishlist={handleToggleWishlist}
            onBack={() => setActiveCampsite(null)}
            onOpenBookingModal={(payload) => setBookingPayload(payload)}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
            guestsCount={guestsCount}
          />
        ) : (
          /* Explore / Listings View */
          <div>
            {/* Flagship Winter Special Eco-Tour Spotlight */}
            <WinterEcoTour
              currency={currency}
              onBookTour={handleOpenWinterBooking}
            />

            {/* ভ্রমন অভিজ্ঞতা — Center-Focused Facebook Reels Carousel */}
            <TravelExperienceReels onBookTour={handleOpenWinterBooking} />

            {/* Char Hare WhatsApp Community (QR + Link) & Official Facebook Page */}
            <CommunitySocials />

            {/* Featured Travel Experiences & Video Vlogs Section */}
            <div id="travel-vlogs">
              <FeaturedVideos />
            </div>

            {/* Travel Destination Articles & National Media Coverage */}
            <div id="travel-guides">
              <TravelArticles />
            </div>

            {/* About, Team & Verified Local Trust Block */}
            <AboutTrustSection />

            {/* Authentic Regional Destination Hub & Traveler FAQ (SEO) */}
            <RegionalSeoGuide onNavigateSlug={navigateToPath} />
          </div>
        )}
      </main>

      {/* Booking Checkout Modal */}
      {bookingPayload && (
        <BookingModal
          bookingPayload={bookingPayload}
          onClose={() => setBookingPayload(null)}
          currency={currency}
        />
      )}

      {/* Logistics & Boat Ghat Guide Modal */}
      {showLogistics && (
        <LogisticsGuide onClose={() => setShowLogistics(false)} />
      )}

      {/* Footer */}
      <Footer
        onOpenLogistics={() => setShowLogistics(true)}
        onSelectDestination={handleSelectFooterDestination}
        onNavigatePath={navigateToPath}
      />

      {/* Global 24/7 WhatsApp Business Booking Desk */}
      <FloatingWhatsApp />
    </div>
  );
}
