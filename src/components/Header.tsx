import { useState } from 'react';
import { Search, User, Globe, Heart, Home, AlertCircle, RefreshCw } from 'lucide-react';

interface HeaderProps {
  currentTab: 'home' | 'search' | 'wishlist' | 'report';
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
  currency: 'KRW' | 'USD';
  setCurrency: (c: 'KRW' | 'USD') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userEmail?: string;
}

export default function Header({
  currentTab,
  setCurrentTab,
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
  userEmail = 'icebike2619@gmail.com'
}: HeaderProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <header className="bg-surface-cream shadow-[0px_4px_20px_rgba(45,41,38,0.05)] sticky top-0 z-50 transition-all border-b border-outline-variant-brown/20">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-[1200px] mx-auto">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="font-display font-extrabold text-3xl md:text-4xl text-primary-coral cursor-pointer tracking-tight select-none hover:opacity-90 active:scale-95 transition-transform"
        >
          SnackHub
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex gap-8 items-center">
          <button
            onClick={() => setCurrentTab('home')}
            className={`font-sans text-base transition-all duration-200 cursor-pointer pb-1 ${
              currentTab === 'home'
                ? 'text-primary-coral border-b-2 border-primary-coral font-bold'
                : 'text-on-surface-variant-brown hover:text-primary-coral'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentTab('search')}
            className={`font-sans text-base transition-all duration-200 cursor-pointer pb-1 ${
              currentTab === 'search'
                ? 'text-primary-coral border-b-2 border-primary-coral font-bold'
                : 'text-on-surface-variant-brown hover:text-primary-coral'
            }`}
          >
            Search/Filter
          </button>
          <button
            onClick={() => setCurrentTab('wishlist')}
            className={`font-sans text-base transition-all duration-200 cursor-pointer pb-1 ${
              currentTab === 'wishlist'
                ? 'text-primary-coral border-b-2 border-primary-coral font-bold'
                : 'text-on-surface-variant-brown hover:text-primary-coral'
            }`}
          >
            Wishlist
          </button>
          <button
            onClick={() => setCurrentTab('report')}
            className={`font-sans text-base transition-all duration-200 cursor-pointer pb-1 ${
              currentTab === 'report'
                ? 'text-primary-coral border-b-2 border-primary-coral font-bold'
                : 'text-on-surface-variant-brown hover:text-primary-coral'
            }`}
          >
            Report Info
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Quick Search (Desktop) */}
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="과자 이름 검색..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentTab !== 'search') {
                  setCurrentTab('search');
                }
              }}
              className="pl-10 pr-4 py-2 rounded-xl border-2 border-outline-variant-brown bg-surface-cream outline-none focus:border-primary-coral transition-all w-48 focus:w-64 text-sm"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-on-surface-variant-brown" />
          </div>

          {/* Currency Toggle Quick Button */}
          <button
            onClick={() => setCurrency(currency === 'KRW' ? 'USD' : 'KRW')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant-brown hover:border-primary-coral hover:text-primary-coral transition-colors text-xs font-semibold cursor-pointer"
            title="통화 설정 변경"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{currency === 'KRW' ? '₩ (KRW)' : '$ (USD)'}</span>
          </button>

          {/* User Email Profile Icon */}
          <div className="relative">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low-cream text-primary-coral transition-colors cursor-pointer"
              title={userEmail}
            >
              <User className="h-6 w-6" />
            </button>

            {showSettings && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-outline-variant-brown/50 shadow-lg p-3 z-50">
                <p className="text-xs font-bold text-on-surface-variant-brown mb-1 uppercase tracking-wider">사용자 계정</p>
                <p className="text-sm font-medium text-on-surface-dark truncate mb-3 pb-2 border-b border-outline-variant-brown/20">{userEmail}</p>
                
                <p className="text-xs font-bold text-on-surface-variant-brown mb-2 uppercase tracking-wider">설정</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-on-surface-variant-brown">표시 통화</span>
                    <div className="flex bg-surface-container-low-cream rounded-md p-0.5">
                      <button
                        onClick={() => setCurrency('KRW')}
                        className={`px-2 py-0.5 text-2xs font-bold rounded ${currency === 'KRW' ? 'bg-primary-coral text-white' : 'text-on-surface-variant-brown'}`}
                      >
                        KRW
                      </button>
                      <button
                        onClick={() => setCurrency('USD')}
                        className={`px-2 py-0.5 text-2xs font-bold rounded ${currency === 'USD' ? 'bg-primary-coral text-white' : 'text-on-surface-variant-brown'}`}
                      >
                        USD
                      </button>
                    </div>
                  </div>
                  <div className="text-2xs text-on-surface-variant-brown text-center pt-2 border-t border-outline-variant-brown/10">
                    SnackHub v1.0.0
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
