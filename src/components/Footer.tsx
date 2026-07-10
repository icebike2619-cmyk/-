import React from 'react';
import { Share2, MessageSquare, Globe, Heart } from 'lucide-react';

interface FooterProps {
  currency: 'KRW' | 'USD';
  setCurrency: (c: 'KRW' | 'USD') => void;
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
  setSelectedCountry: (country: string | null) => void;
}

export default function Footer({ currency, setCurrency, setCurrentTab, setSelectedCountry }: FooterProps) {
  
  const handleCurrencySwitch = (e: React.MouseEvent, c: 'KRW' | 'USD') => {
    e.preventDefault();
    setCurrency(c);
  };

  const handleLinkClick = (e: React.MouseEvent, tab: 'home' | 'search' | 'wishlist' | 'report') => {
    e.preventDefault();
    setSelectedCountry(null);
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low-cream py-16 px-6 border-t border-outline-variant-brown/30 mt-16 pb-24 md:pb-16">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Brand Information */}
        <div className="max-w-sm">
          <div className="font-display font-black text-3xl text-primary-coral mb-3 select-none">
            SnackHub
          </div>
          <p className="text-on-surface-variant-brown text-sm leading-relaxed mb-6">
            전 세계의 독특하고 맛있는 과자들을 가장 합리적인 가격에 만나보세요. 우리는 스마트한 글로벌 스낵 쇼핑을 돕습니다.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4">
            <button 
              onClick={() => alert('공유 링크가 클립보드에 복사되었습니다!')}
              className="p-2 bg-white rounded-full border border-outline-variant-brown/30 text-on-surface-variant-brown hover:text-primary-coral hover:border-primary-coral transition-colors cursor-pointer"
              title="Share SnackHub"
            >
              <Share2 className="h-4.5 w-4.5" />
            </button>
            <button 
              onClick={() => alert('1:1 고객 문의 채팅방을 연결합니다.')}
              className="p-2 bg-white rounded-full border border-outline-variant-brown/30 text-on-surface-variant-brown hover:text-primary-coral hover:border-primary-coral transition-colors cursor-pointer"
              title="Customer Support Chat"
            >
              <MessageSquare className="h-4.5 w-4.5" />
            </button>
            <button 
              onClick={() => alert('언어 설정은 한국어(KO)로 고정되어 있습니다.')}
              className="p-2 bg-white rounded-full border border-outline-variant-brown/30 text-on-surface-variant-brown hover:text-primary-coral hover:border-primary-coral transition-colors cursor-pointer"
              title="Language settings"
            >
              <Globe className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Links Navigation Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 w-full md:w-auto">
          {/* Service Column */}
          <div className="flex flex-col gap-3">
            <h5 className="font-sans font-bold text-xs text-on-surface-dark uppercase tracking-wider mb-1">Service</h5>
            <a 
              href="#about" 
              onClick={(e) => handleLinkClick(e, 'home')}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              About Us
            </a>
            <a 
              href="#search" 
              onClick={(e) => handleLinkClick(e, 'search')}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              Explore Snacks
            </a>
            <a 
              href="#report" 
              onClick={(e) => handleLinkClick(e, 'report')}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              Become a Reporter
            </a>
          </div>

          {/* Help Column */}
          <div className="flex flex-col gap-3">
            <h5 className="font-sans font-bold text-xs text-on-surface-dark uppercase tracking-wider mb-1">Help</h5>
            <a 
              href="#faq" 
              onClick={(e) => { e.preventDefault(); alert('FAQ 페이지로 이동합니다. (준비 중)'); }}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              FAQ
            </a>
            <a 
              href="#tos" 
              onClick={(e) => { e.preventDefault(); alert('이용 약관으로 이동합니다. (준비 중)'); }}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              Terms of Service
            </a>
            <a 
              href="#privacy" 
              onClick={(e) => { e.preventDefault(); alert('개인정보처리방침으로 이동합니다. (준비 중)'); }}
              className="text-on-surface-variant-brown hover:text-primary-coral hover:underline transition-all text-sm font-medium"
            >
              Privacy Policy
            </a>
          </div>

          {/* Settings Column */}
          <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
            <h5 className="font-sans font-bold text-xs text-on-surface-dark uppercase tracking-wider mb-1">Settings</h5>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-on-surface-variant-brown">Currency Options:</span>
              <div className="flex gap-2">
                <button
                  onClick={(e) => handleCurrencySwitch(e, 'KRW')}
                  className={`px-2.5 py-1 text-2xs font-extrabold rounded-lg border transition-all cursor-pointer ${
                    currency === 'KRW'
                      ? 'bg-primary-coral text-white border-primary-coral'
                      : 'bg-white text-on-surface-variant-brown border-outline-variant-brown/50 hover:border-primary-coral'
                  }`}
                >
                  KRW (₩)
                </button>
                <button
                  onClick={(e) => handleCurrencySwitch(e, 'USD')}
                  className={`px-2.5 py-1 text-2xs font-extrabold rounded-lg border transition-all cursor-pointer ${
                    currency === 'USD'
                      ? 'bg-primary-coral text-white border-primary-coral'
                      : 'bg-white text-on-surface-variant-brown border-outline-variant-brown/50 hover:border-primary-coral'
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>
            <div className="text-2xs text-on-surface-variant-brown font-medium mt-1">
              <span>Location Context: </span>
              <span className="font-bold text-primary-coral">명동/강남 (SEOUL)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Disclaimer */}
      <div className="max-w-[1200px] mx-auto border-t border-outline-variant-brown/30 mt-12 pt-6 text-center text-on-surface-variant-brown text-xs font-semibold">
        © 2024 SnackHub. Global Snacking Made Simple. Made with <Heart className="h-3 w-3 inline text-red-500 fill-current" /> for foodies.
      </div>
    </footer>
  );
}
