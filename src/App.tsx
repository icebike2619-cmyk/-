import { useState, useEffect } from 'react';
import Header from './components/Header';
import MobileBottomNav from './components/MobileBottomNav';
import HomeView from './components/HomeView';
import SearchFilterView from './components/SearchFilterView';
import WishlistView from './components/WishlistView';
import ReportInfoView from './components/ReportInfoView';
import SnackDetailModal from './components/SnackDetailModal';
import Footer from './components/Footer';
import { INITIAL_SNACKS } from './data';
import { Snack, ReportItem, Category } from './types';

export default function App() {
  // Navigation
  const [currentTab, setCurrentTab] = useState<'home' | 'search' | 'wishlist' | 'report'>('home');

  // Shared Core States
  const [currency, setCurrency] = useState<'KRW' | 'USD'>('KRW');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  // Snacks Database
  const [snacks, setSnacks] = useState<Snack[]>(INITIAL_SNACKS);

  // Favorites (Wishlist) loaded from localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('snackhub_favorites');
      return saved ? JSON.parse(saved) : ['matcha-kitkat']; // Pre-populate with matcha-kitkat favorited (as shown in image)
    } catch {
      return ['matcha-kitkat'];
    }
  });

  // Reported Prices list
  const [reports, setReports] = useState<ReportItem[]>([
    {
      id: 'r-1',
      snackName: 'Matcha Green Tea KitKat',
      brand: 'Nestlé',
      country: 'Japan',
      category: 'Chocolate',
      reportedPrice: 4200,
      currency: 'KRW',
      description: '세계과자할인점 명동점 매장 목격 제보',
      createdAt: '2026-07-09',
      status: 'Approved'
    },
    {
      id: 'r-2',
      snackName: 'Biscoff Caramelized Cookies',
      brand: 'Lotus',
      country: 'Belgium',
      category: 'Candy Bars',
      reportedPrice: 3400,
      currency: 'KRW',
      description: '노브랜드 신촌점 매장 목격 제보',
      createdAt: '2026-07-08',
      status: 'Approved'
    }
  ]);

  // Selected Snack for detail overlay
  const [selectedSnack, setSelectedSnack] = useState<Snack | null>(null);

  // Sync favorites to localStorage
  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const isAlreadyFav = prev.includes(id);
      const next = isAlreadyFav ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('snackhub_favorites', JSON.stringify(next));
      return next;
    });
  };

  // Helper map country flags
  const getCountryFlag = (country: string): string => {
    const map: Record<string, string> = {
      japan: '🇯🇵',
      korea: '🇰🇷',
      usa: '🇺🇸',
      mexico: '🇲🇽',
      uk: '🇬🇧',
      france: '🇫🇷',
      thailand: '🇹🇭',
      belgium: '🇧🇪',
      australia: '🇦🇺'
    };
    return map[country.toLowerCase().trim()] || '🇺🇳';
  };

  // Add reported item and register new snack
  const addReport = (newReport: Omit<ReportItem, 'id' | 'createdAt' | 'status'>) => {
    const id = `report-${Date.now()}`;
    const report: ReportItem = {
      ...newReport,
      id,
      createdAt: new Date().toLocaleDateString('ko-KR'),
      status: 'Approved' // Instantly approved to make it interactive!
    };

    setReports((prev) => [report, ...prev]);

    // Format new snack prices
    const priceKRW = newReport.currency === 'KRW' ? newReport.reportedPrice : newReport.reportedPrice * 1200;
    const priceUSD = newReport.currency === 'USD' ? newReport.reportedPrice : newReport.reportedPrice / 1200;

    // Register into snacks database
    const newSnack: Snack = {
      id: `snack-${Date.now()}`,
      name: newReport.snackName,
      brand: newReport.brand,
      country: newReport.country,
      countryFlag: getCountryFlag(newReport.country),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6o2lYRWLxSwZt4si2bHwVUobBtwdW6goLtYxC7mKhSaGRYCAedOmo-40CGL_Md9ADCn8s-Ygrkg32KVdbO7NJLMRp5H8sEe5nNogXryRc9lhCJP-wO0ZlnoSQb_gipG2wn_IWgPrWzKGoZL49zE32DVsZ62hkGv-PZn6mq08d59DswW_nKeeVsfDd00eBmoTaDBjqJqAkflMpx80bUVheWKcEDyJnsRQTjP2urNc1U8DW0zP225fk5g',
      priceKRW,
      priceUSD,
      category: newReport.category,
      description: `제보자 추천: ${newReport.description || '이색 국가별 스낵 정보'}`,
      rating: 4.5,
      tags: ['New', newReport.category],
      comparePrices: [
        {
          store: '제보된 판매처',
          priceKRW,
          priceUSD,
          status: 'OPEN'
        }
      ]
    };

    setSnacks((prev) => [newSnack, ...prev]);
  };

  // Scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  return (
    <div className="min-h-screen bg-surface-cream font-sans flex flex-col justify-between selection:bg-primary-coral/20 selection:text-primary-coral">
      <div>
        {/* Navigation Top Header */}
        <Header
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          currency={currency}
          setCurrency={setCurrency}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Core Screen Views */}
        <main className="max-w-[1200px] mx-auto px-6 pt-10 md:pt-14 pb-20 md:pb-12">
          {currentTab === 'home' && (
            <HomeView
              snacks={snacks}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              currency={currency}
              setSelectedSnack={setSelectedSnack}
              setCurrentTab={setCurrentTab}
              setSearchQuery={setSearchQuery}
              setSelectedCountry={setSelectedCountry}
            />
          )}

          {currentTab === 'search' && (
            <SearchFilterView
              snacks={snacks}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              currency={currency}
              setSelectedSnack={setSelectedSnack}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
            />
          )}

          {currentTab === 'wishlist' && (
            <WishlistView
              snacks={snacks}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              currency={currency}
              setSelectedSnack={setSelectedSnack}
              setCurrentTab={setCurrentTab}
            />
          )}

          {currentTab === 'report' && (
            <ReportInfoView
              reports={reports}
              addReport={addReport}
              currency={currency}
            />
          )}
        </main>
      </div>

      {/* Footer Navigation */}
      <Footer
        currency={currency}
        setCurrency={setCurrency}
        setCurrentTab={setCurrentTab}
        setSelectedCountry={setSelectedCountry}
      />

      {/* Mobile Bottom Navigation Rail */}
      <MobileBottomNav
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />

      {/* Deep Price Comparison Modal */}
      {selectedSnack && (
        <SnackDetailModal
          snack={selectedSnack}
          onClose={() => setSelectedSnack(null)}
          currency={currency}
          setCurrentTab={setCurrentTab}
          setSelectedCountry={setSelectedCountry}
        />
      )}
    </div>
  );
}
