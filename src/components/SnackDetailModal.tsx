import { X, Globe, Star, ShieldCheck, MapPin, BadgePercent, AlertTriangle } from 'lucide-react';
import { Snack } from '../types';

interface SnackDetailModalProps {
  snack: Snack | null;
  onClose: () => void;
  currency: 'KRW' | 'USD';
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
  setSelectedCountry: (country: string | null) => void;
}

export default function SnackDetailModal({
  snack,
  onClose,
  currency,
  setCurrentTab,
  setSelectedCountry
}: SnackDetailModalProps) {
  if (!snack) return null;

  // Find lowest price
  const lowestPrice = snack.comparePrices && snack.comparePrices.length > 0
    ? Math.min(...snack.comparePrices.map(p => currency === 'KRW' ? p.priceKRW : p.priceUSD))
    : (currency === 'KRW' ? snack.priceKRW : snack.priceUSD);

  const formatPrice = (krw: number, usd: number) => {
    if (currency === 'KRW') {
      return `₩${krw.toLocaleString()}`;
    } else {
      return `$${usd.toFixed(2)}`;
    }
  };

  const handleMapRedirect = () => {
    setSelectedCountry(snack.country);
    setCurrentTab('search');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative bg-white rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-[0px_12px_40px_rgba(45,41,38,0.15)] border border-outline-variant-brown/30">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center text-on-surface-dark shadow-md hover:text-primary-coral transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left column: Image & Origin Info */}
        <div className="w-full md:w-1/2 relative h-64 md:h-auto bg-surface-container-low-cream flex items-center justify-center">
          <img
            src={snack.image}
            alt={snack.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-md border border-outline-variant-brown/20">
            <span className="text-sm font-bold font-sans">
              {snack.countryFlag} {snack.country}
            </span>
          </div>
          {snack.isBest && (
            <div className="absolute top-4 left-4 bg-secondary-container-yellow text-on-secondary-container-yellow px-3 py-1 rounded-full font-sans text-xs font-bold shadow-md flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>BEST SNACK</span>
            </div>
          )}
        </div>

        {/* Right column: Content, Pricing list */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[90vh]">
          <div>
            <span className="text-primary-coral font-display font-semibold text-xs tracking-wider uppercase mb-1 block">
              {snack.brand}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface-dark mb-3">
              {snack.name}
            </h3>
            
            <p className="text-xs text-on-surface-variant-brown leading-relaxed mb-6 pb-4 border-b border-outline-variant-brown/15">
              {snack.description}
            </p>

            {/* Compare Prices List */}
            <div className="space-y-3 mb-6">
              <h4 className="font-display font-bold text-sm text-on-surface-dark mb-2.5 flex items-center gap-2">
                <BadgePercent className="h-4.5 w-4.5 text-primary-coral" />
                <span>실시간 판매점 가격 비교</span>
              </h4>
              
              <div className="space-y-2">
                {snack.comparePrices && snack.comparePrices.length > 0 ? (
                  snack.comparePrices.map((item, index) => {
                    const priceValue = currency === 'KRW' ? item.priceKRW : item.priceUSD;
                    const isBestPrice = priceValue === lowestPrice;

                    return (
                      <div
                        key={index}
                        className={`p-3 rounded-xl flex justify-between items-center transition-all ${
                          isBestPrice
                            ? 'bg-primary-coral/5 border-2 border-primary-coral shadow-xs'
                            : 'bg-surface-cream border border-outline-variant-brown/20'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-xs text-on-surface-dark truncate flex items-center gap-1.5">
                            {item.store}
                            {isBestPrice && (
                              <span className="bg-primary-coral text-white text-[8px] font-bold px-1.5 py-0.2 rounded uppercase">
                                BEST PRICE
                              </span>
                            )}
                          </p>
                          <span className={`inline-block text-[9px] font-bold mt-1 ${
                            item.status === 'OPEN' ? 'text-green-600' :
                            item.status === 'CLOSING_SOON' ? 'text-amber-600' : 'text-red-500'
                          }`}>
                            • {item.status === 'OPEN' ? '영업 중' : item.status === 'CLOSING_SOON' ? '마감 임박' : '영업 종료'}
                          </span>
                        </div>
                        <div className="shrink-0 text-right ml-4">
                          <p className={`font-display font-extrabold text-sm ${isBestPrice ? 'text-primary-coral text-base' : 'text-on-surface-dark'}`}>
                            {formatPrice(item.priceKRW, item.priceUSD)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-4 rounded-xl bg-surface-cream text-center text-xs text-on-surface-variant-brown border border-outline-variant-brown/20">
                    등록된 제보 판매 가격이 없습니다.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2.5 pt-4 border-t border-outline-variant-brown/15">
            <button
              onClick={handleMapRedirect}
              className="w-full py-3 bg-primary-coral hover:bg-on-primary-fixed-variant text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <MapPin className="h-4 w-4" />
              <span>지도에서 판매처 바로 확인하기</span>
            </button>
            <div className="flex gap-2 text-2xs text-on-surface-variant-brown justify-center items-center">
              <ShieldCheck className="h-3.5 w-3.5 text-tertiary-mint shrink-0" />
              <span>제보 검증 완료 (공식 데이터 제휴)</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
