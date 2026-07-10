import { Trash2, ShoppingCart, Globe, Heart, AlertCircle, Compass } from 'lucide-react';
import { Snack } from '../types';

interface WishlistViewProps {
  snacks: Snack[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  currency: 'KRW' | 'USD';
  setSelectedSnack: (snack: Snack) => void;
  setCurrentTab: (tab: 'home' | 'search' | 'wishlist' | 'report') => void;
}

export default function WishlistView({
  snacks,
  favorites,
  toggleFavorite,
  currency,
  setSelectedSnack,
  setCurrentTab
}: WishlistViewProps) {
  // Get favorited snacks
  const favoritedSnacks = snacks.filter(snack => favorites.includes(snack.id));

  // Helper to format price
  const formatPrice = (krw: number, usd: number) => {
    if (currency === 'KRW') {
      return `₩${krw.toLocaleString()}`;
    } else {
      return `$${usd.toFixed(2)}`;
    }
  };

  // Calculations for total values
  const totalMinKRW = favoritedSnacks.reduce((acc, curr) => {
    const minPrice = curr.comparePrices && curr.comparePrices.length > 0
      ? Math.min(...curr.comparePrices.map(p => p.priceKRW))
      : curr.priceKRW;
    return acc + minPrice;
  }, 0);

  const totalMinUSD = favoritedSnacks.reduce((acc, curr) => {
    const minPrice = curr.comparePrices && curr.comparePrices.length > 0
      ? Math.min(...curr.comparePrices.map(p => p.priceUSD))
      : curr.priceUSD;
    return acc + minPrice;
  }, 0);

  const totalMaxKRW = favoritedSnacks.reduce((acc, curr) => {
    const maxPrice = curr.comparePrices && curr.comparePrices.length > 0
      ? Math.max(...curr.comparePrices.map(p => p.priceKRW))
      : curr.priceKRW;
    return acc + maxPrice;
  }, 0);

  const totalMaxUSD = favoritedSnacks.reduce((acc, curr) => {
    const maxPrice = curr.comparePrices && curr.comparePrices.length > 0
      ? Math.max(...curr.comparePrices.map(p => p.priceUSD))
      : curr.priceUSD;
    return acc + maxPrice;
  }, 0);

  return (
    <div className="space-y-8 animate-fade-in pb-12 px-4">
      {/* Header */}
      <div className="border-b border-outline-variant-brown/20 pb-4">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface-dark">Wishlist Comparison</h2>
        <p className="text-on-surface-variant-brown text-sm mt-0.5">
          가장 마음에 드는 해외 과자들을 한데 모으고 최저가를 손쉽게 비교해 보세요
        </p>
      </div>

      {favoritedSnacks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-outline-variant-brown/30 p-8">
          <Heart className="h-12 w-12 text-outline-variant-brown/60 mx-auto mb-4 animate-pulse" />
          <p className="font-display text-lg font-bold text-on-surface-dark mb-1">위시리스트가 비어있습니다</p>
          <p className="text-on-surface-variant-brown text-sm max-w-sm mx-auto mb-6">
            다양한 간식을 살펴보고 마음에 드는 항목에 하트를 눌러보세요. 위시리스트에서 바로 각 매장들의 가격을 비교할 수 있습니다.
          </p>
          <button
            onClick={() => setCurrentTab('search')}
            className="px-6 py-3 bg-primary-coral text-white font-bold text-sm rounded-xl hover:bg-on-primary-fixed-variant active:scale-95 transition-all shadow-md cursor-pointer"
          >
            과자 찾으러 가기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List of favorited snacks (Left 2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            {favoritedSnacks.map((snack) => {
              // Extract lowest price store and value
              const lowestPriceStore = snack.comparePrices && snack.comparePrices.length > 0
                ? snack.comparePrices.reduce((prev, curr) => {
                    const priceFieldPrev = currency === 'KRW' ? prev.priceKRW : prev.priceUSD;
                    const priceFieldCurr = currency === 'KRW' ? curr.priceKRW : curr.priceUSD;
                    return priceFieldCurr < priceFieldPrev ? curr : prev;
                  })
                : null;

              return (
                <div
                  key={snack.id}
                  onClick={() => setSelectedSnack(snack)}
                  className="bg-white rounded-2xl border border-outline-variant-brown/30 p-4 shadow-[0px_4px_20px_rgba(45,41,38,0.03)] hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Image */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-low-cream border border-outline-variant-brown/20 shrink-0">
                      <img
                        src={snack.image}
                        alt={snack.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {/* Title & Origin */}
                    <div className="min-w-0">
                      <p className="text-3xs text-primary-coral font-bold uppercase tracking-wider">{snack.brand}</p>
                      <h4 className="font-display font-bold text-base text-on-surface-dark truncate group-hover:text-primary-coral transition-colors">
                        {snack.name}
                      </h4>
                      <p className="text-2xs text-on-surface-variant-brown flex items-center gap-1">
                        <span>{snack.country} {snack.countryFlag}</span>
                        <span>•</span>
                        <span className="font-semibold text-tertiary-mint">{snack.category}</span>
                      </p>
                    </div>
                  </div>

                  {/* Lowest price information */}
                  <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-outline-variant-brown/10">
                    <span className="text-3xs font-extrabold text-on-surface-variant-brown sm:mb-1 uppercase tracking-wider">최저가 보장 매장</span>
                    {lowestPriceStore ? (
                      <div className="text-right">
                        <p className="text-xs font-bold text-on-surface-dark truncate max-w-[150px]">
                          {lowestPriceStore.store}
                        </p>
                        <p className="text-sm font-extrabold text-primary-coral">
                          {formatPrice(lowestPriceStore.priceKRW, lowestPriceStore.priceUSD)}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm font-extrabold text-primary-coral">
                        {formatPrice(snack.priceKRW, snack.priceUSD)}
                      </p>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSnack(snack);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container-yellow text-on-secondary-container-yellow font-bold text-xs hover:bg-secondary-yellow hover:text-white transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>비교</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(snack.id);
                      }}
                      className="p-1.5 text-on-surface-variant-brown hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                      title="위시리스트 삭제"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* estimated cart calculation box (Right 1 column) */}
          <div className="space-y-6">
            <div className="bg-surface-container-low-cream p-6 rounded-2xl border border-outline-variant-brown shadow-sm">
              <h3 className="font-display text-lg font-bold text-on-surface-dark mb-4">Shopping Optimizer</h3>
              
              <div className="space-y-4 mb-6">
                <div className="p-3 bg-white rounded-xl border border-outline-variant-brown/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-on-surface-variant-brown">전체 과자 수</span>
                    <span className="text-sm font-bold text-on-surface-dark">{favoritedSnacks.length}개</span>
                  </div>
                </div>

                <div className="p-3 bg-primary-coral/5 rounded-xl border border-primary-coral/20">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-primary-coral flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-coral animate-ping"></span>
                      최적 최저가 조합 합계
                    </span>
                    <span className="text-base font-extrabold text-primary-coral">
                      {formatPrice(totalMinKRW, totalMinUSD)}
                    </span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant-brown mt-1">
                    근처 매장들의 최저가 조합을 찾아 구성된 경제적인 견적입니다.
                  </p>
                </div>

                <div className="p-3 bg-surface-container-cream rounded-xl border border-outline-variant-brown/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-on-surface-variant-brown">일반 편의점 기준가 합계</span>
                    <span className="text-sm font-bold text-on-surface-dark">
                      {formatPrice(totalMaxKRW, totalMaxUSD)}
                    </span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant-brown mt-1">
                    일반 유통 매장에서 구매하는 것 대비 최대 <span className="font-bold text-tertiary-mint">{formatPrice(totalMaxKRW - totalMinKRW, totalMaxUSD - totalMinUSD)}</span> 절약 가능!
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  alert('위시리스트 과자 가격 분석이 완료되었습니다! 최저가 제휴 매장에 연락하여 예약을 신청할 수 있습니다.');
                }}
                className="w-full py-3 bg-primary-coral text-white font-bold text-sm rounded-xl hover:bg-on-primary-fixed-variant active:scale-95 transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>장바구니 견적서 보내기</span>
              </button>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-outline-variant-brown/30 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary-coral shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-xs text-on-surface-dark">가격 변동 유의사항</h4>
                <p className="text-3xs text-on-surface-variant-brown leading-relaxed mt-1">
                  표시되는 세계 과자들의 가격 정보는 사용자들의 오프라인 실시간 제보 및 각 대형 할인점의 정기 고시 데이터를 취합한 것으로, 매장 재고 및 할인 행사에 따라 차이가 있을 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
