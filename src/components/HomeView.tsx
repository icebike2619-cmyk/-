import React, { useState } from 'react';
import { Search, Heart, Globe, ArrowRight, ShoppingCart, PlusCircle, Star } from 'lucide-react';
import { Snack } from '../types';

interface HomeViewProps {
  snacks: Snack[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  currency: 'KRW' | 'USD';
  setSelectedSnack: (snack: Snack) => void;
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
  setSearchQuery: (query: string) => void;
  setSelectedCountry: (country: string | null) => void;
}

export default function HomeView({
  snacks,
  favorites,
  toggleFavorite,
  currency,
  setSelectedSnack,
  setCurrentTab,
  setSearchQuery,
  setSelectedCountry
}: HomeViewProps) {
  const [localSearch, setLocalSearch] = useState('');

  // Handle hero search
  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setCurrentTab('search');
  };

  // Helper to format price based on selected currency
  const formatPrice = (krw: number, usd: number) => {
    if (currency === 'KRW') {
      return `₩${krw.toLocaleString()}`;
    } else {
      return `$${usd.toFixed(2)}`;
    }
  };

  // Specific snacks for popular section
  const matchaKitKat = snacks.find(s => s.id === 'matcha-kitkat');
  const classicChips = snacks.find(s => s.id === 'classic-potato-chips');
  const biscoff = snacks.find(s => s.id === 'biscoff-caramelized');
  const honeyButter = snacks.find(s => s.id === 'honey-butter-chip');
  const flaminHot = snacks.find(s => s.id === 'flamin-hot-crunchy');

  // Recently added (Lu Petit Beurre, Pretz Tom Yum, Cheese & Onion)
  const recentSnacks = snacks.filter(s => 
    s.id === 'lu-petit-beurre' || s.id === 'pretz-tom-yum' || s.id === 'cheese-onion'
  );

  const handleHashtagClick = (country: string) => {
    setSelectedCountry(country);
    setCurrentTab('search');
  };

  return (
    <div className="space-y-16 animate-fade-in pb-12">
      {/* Hero Section & Main Search */}
      <section className="text-center pt-8 md:pt-12">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-on-surface-dark mb-6 leading-tight tracking-tight">
          세상 모든 과자, <span className="text-primary-coral">어디서 얼마에</span> 살 수 있는지 한 번에
        </h1>
        <form onSubmit={handleHeroSearch} className="max-w-2xl mx-auto relative group px-4">
          <div className="absolute inset-0 bg-primary-coral opacity-5 blur-xl group-hover:opacity-10 transition-opacity rounded-full"></div>
          <div className="relative flex items-center bg-white border-2 border-outline-variant-brown rounded-2xl p-1.5 shadow-sm focus-within:border-primary-coral transition-all">
            <Search className="h-6 w-6 text-primary-coral mx-3 shrink-0" />
            <input
              type="text"
              placeholder="과자 이름, 브랜드, 국가를 검색해보세요"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-base md:text-lg h-12 text-on-surface-dark"
            />
            <button
              type="submit"
              className="bg-primary-container-coral text-on-primary-container-coral font-bold px-6 py-3 rounded-xl hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer text-sm md:text-base"
            >
              검색
            </button>
          </div>
        </form>
      </section>

      {/* Bento Layout for Popular Snacks */}
      <section className="px-4">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface-dark">Popular Snacks</h2>
            <p className="text-on-surface-variant-brown font-sans text-sm md:text-base">지금 가장 핫한 간식 리스트</p>
          </div>
          <button 
            onClick={() => {
              setSelectedCountry(null);
              setSearchQuery('');
              setCurrentTab('search');
            }}
            className="text-primary-coral font-sans text-sm md:text-base flex items-center gap-1 hover:underline font-semibold cursor-pointer"
          >
            전체보기 <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Main Large Card (Matcha KitKat) */}
          {matchaKitKat && (
            <div className="md:col-span-2 md:row-span-2 bg-white rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(45,41,38,0.05)] hover:shadow-[0px_8px_30px_rgba(45,41,38,0.1)] transition-all duration-300 group flex flex-col border border-outline-variant-brown/30">
              <div className="h-56 md:h-80 w-full relative overflow-hidden bg-surface-container-low-cream">
                <img
                  src={matchaKitKat.image}
                  alt={matchaKitKat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-secondary-container-yellow text-on-secondary-container-yellow px-3 py-1 rounded-full font-sans text-xs font-bold shadow-sm flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>BEST</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(matchaKitKat.id);
                  }}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      favorites.includes(matchaKitKat.id) ? 'fill-red-500 text-red-500' : 'text-on-surface-variant-brown'
                    }`}
                  />
                </button>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-primary-coral font-display font-semibold text-xs tracking-wider uppercase">
                      {matchaKitKat.brand}
                    </span>
                  </div>
                  <h3 
                    onClick={() => setSelectedSnack(matchaKitKat)}
                    className="font-display text-xl md:text-2xl font-bold text-on-surface-dark mb-2 hover:text-primary-coral cursor-pointer transition-colors"
                  >
                    {matchaKitKat.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mb-4 text-on-surface-variant-brown text-sm">
                    <Globe className="h-4 w-4" />
                    <span>{matchaKitKat.country} {matchaKitKat.countryFlag}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-outline-variant-brown/10">
                  <span className="font-display font-extrabold text-primary-coral text-xl md:text-2xl">
                    {formatPrice(matchaKitKat.priceKRW, matchaKitKat.priceUSD)} <span className="text-xs font-normal text-on-surface-variant-brown">부터</span>
                  </span>
                  <button
                    onClick={() => setSelectedSnack(matchaKitKat)}
                    className="bg-primary-coral text-white p-2.5 rounded-xl hover:bg-on-primary-fixed-variant hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
                    title="가격 비교하기"
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4 Smaller Grid Cards */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            {[classicChips, biscoff, honeyButter, flaminHot].map((snack) => {
              if (!snack) return null;
              return (
                <div
                  key={snack.id}
                  onClick={() => setSelectedSnack(snack)}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(45,41,38,0.05)] hover:shadow-[0px_8px_30px_rgba(45,41,38,0.1)] hover:-translate-y-1 transition-all duration-300 border border-outline-variant-brown/30 cursor-pointer flex flex-col justify-between"
                >
                  <div className="h-32 md:h-40 relative overflow-hidden bg-surface-container-low-cream">
                    <img
                      src={snack.image}
                      alt={snack.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(snack.id);
                      }}
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          favorites.includes(snack.id) ? 'fill-red-500 text-red-500' : 'text-on-surface-variant-brown'
                        }`}
                      />
                    </button>
                    <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded-md bg-black/60 text-white font-sans text-3xs font-semibold">
                      {snack.countryFlag} {snack.country}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-primary-coral font-display font-medium text-[10px] uppercase tracking-wider">
                      {snack.brand}
                    </p>
                    <h4 className="font-display font-bold text-xs md:text-sm text-on-surface-dark truncate mb-1">
                      {snack.name}
                    </h4>
                    <p className="font-display font-extrabold text-primary-coral text-sm md:text-base">
                      {formatPrice(snack.priceKRW, snack.priceUSD)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Banner Section */}
      <section className="px-4">
        <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 flex items-center shadow-md border border-outline-variant-brown/20">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf-5sxB4VZ0lWbPHI0vOV0R4-qrJdigUbcE8PCq1xKScUYa6nwO8n-NaKNZMUrMs2Y9lcSYZsG-ORvJ1QFBq7ktb64JbXeq38l6Lf6YIlQ9WSnV-oqJ4G9IIyZ7OkhNQNr7urLp9CWF5dc12QshHONvGdIUORsnOacJ_aL7nL_xHWp17qtq8R4gt6DjOBCPZy9QakwawcL6Qz7e5SuemIUGPxNTUp55ewGBnUzuBIIWt7M9Lpo3tYUKQ"
              alt="Global Snacks Banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-[0.5] md:brightness-[0.6] hover:scale-105 transition-transform duration-10000"
            />
          </div>
          <div className="relative z-10 px-6 md:px-12 text-white max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-3 tracking-tight">
              Global Popular Snacks
            </h2>
            <p className="font-sans text-sm md:text-base leading-relaxed mb-6 text-white/90">
              여행가지 않아도 즐기는 세계의 맛! 지금 가장 인기 있는 국가별 과자를 확인해보고 최저가를 찾아보세요.
            </p>
            <div className="flex gap-2 flex-wrap">
              {[
                { name: 'Japan', label: '#Japan' },
                { name: 'USA', label: '#USA' },
                { name: 'Korea', label: '#Korea' },
                { name: 'Taiwan', label: '#Taiwan' }
              ].map((tag) => (
                <button
                  key={tag.name}
                  onClick={() => handleHashtagClick(tag.name)}
                  className="bg-white/10 hover:bg-white hover:text-primary-coral backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer active:scale-95"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Added Grid */}
      <section className="px-4 pb-4">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-bold text-on-surface-dark">Recently Added</h2>
            <span className="bg-primary-coral/10 text-primary-coral px-2.5 py-0.5 rounded-full text-2xs font-extrabold tracking-wider animate-pulse">
              NEW
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recentSnacks.map((snack) => (
            <div
              key={snack.id}
              onClick={() => setSelectedSnack(snack)}
              className="flex bg-white rounded-2xl shadow-[0px_4px_20px_rgba(45,41,38,0.05)] hover:shadow-[0px_8px_30px_rgba(45,41,38,0.1)] hover:-translate-y-0.5 overflow-hidden p-3 gap-4 hover:border-primary-coral/50 border border-outline-variant-brown/30 transition-all duration-300 cursor-pointer items-center"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-surface-container-low-cream border border-outline-variant-brown/20">
                <img
                  src={snack.image}
                  alt={snack.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow min-w-0">
                <h4 className="font-display font-bold text-sm text-on-surface-dark truncate">
                  {snack.name}
                </h4>
                <p className="text-2xs text-on-surface-variant-brown mt-0.5 flex items-center gap-1 font-medium">
                  <span>{snack.country}</span>
                  <span>•</span>
                  <span>{snack.brand}</span>
                </p>
                <p className="font-display font-extrabold text-primary-coral text-sm mt-1.5">
                  {formatPrice(snack.priceKRW, snack.priceUSD)}
                </p>
              </div>
              <div className="flex-shrink-0 pr-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSnack(snack);
                  }}
                  className="text-outline-variant-brown hover:text-primary-coral hover:scale-110 active:scale-90 transition-all cursor-pointer"
                  title="자세히 보기"
                >
                  <PlusCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
