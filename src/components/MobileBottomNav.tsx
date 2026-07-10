import { Home, Search, Heart, AlertCircle } from 'lucide-react';

interface MobileBottomNavProps {
  currentTab: 'home' | 'search' | 'wishlist' | 'report';
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
}

export default function MobileBottomNav({ currentTab, setCurrentTab }: MobileBottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-2 py-3 md:hidden bg-surface-cream shadow-[0px_-4px_20px_rgba(45,41,38,0.05)] rounded-t-2xl border-t border-outline-variant-brown/30">
      <button
        onClick={() => setCurrentTab('home')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          currentTab === 'home' ? 'text-primary-coral font-bold' : 'text-on-surface-variant-brown'
        }`}
      >
        <Home className="h-5 w-5" />
        <span className="text-[10px] mt-1">Home</span>
      </button>

      <button
        onClick={() => setCurrentTab('search')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          currentTab === 'search' ? 'text-primary-coral font-bold' : 'text-on-surface-variant-brown'
        }`}
      >
        <Search className="h-5 w-5" />
        <span className="text-[10px] mt-1">Search</span>
      </button>

      <button
        onClick={() => setCurrentTab('wishlist')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          currentTab === 'wishlist' ? 'text-primary-coral font-bold' : 'text-on-surface-variant-brown'
        }`}
      >
        <Heart className="h-5 w-5 animate-pulse" />
        <span className="text-[10px] mt-1">Wishlist</span>
      </button>

      <button
        onClick={() => setCurrentTab('report')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          currentTab === 'report' ? 'text-primary-coral font-bold' : 'text-on-surface-variant-brown'
        }`}
      >
        <AlertCircle className="h-5 w-5" />
        <span className="text-[10px] mt-1">Report</span>
      </button>
    </nav>
  );
}
