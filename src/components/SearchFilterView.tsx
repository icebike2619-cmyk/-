import { useState, useMemo } from 'react';
import { Search, Heart, MapPin, List, Map as MapIcon, RotateCcw, Star, Compass, Store, ZoomIn, ZoomOut } from 'lucide-react';
import { Snack, Category } from '../types';

interface SearchFilterViewProps {
  snacks: Snack[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  currency: 'KRW' | 'USD';
  setSelectedSnack: (snack: Snack) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCountry: string | null;
  setSelectedCountry: (country: string | null) => void;
}

export default function SearchFilterView({
  snacks,
  favorites,
  toggleFavorite,
  currency,
  setSelectedSnack,
  searchQuery,
  setSearchQuery,
  selectedCountry,
  setSelectedCountry
}: SearchFilterViewProps) {
  // Views
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // Filters State
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([
    'Chocolate', 'Salty Snacks', 'Jelly & Gummies', 'Candy Bars'
  ]);
  const [maxPrice, setMaxPrice] = useState<number>(10000); // in KRW equivalent

  // Map Interactive Pin state
  const [activePin, setActivePin] = useState<'store1' | 'store2' | null>(null);

  // Map Zoom Level (virtual)
  const [zoomLevel, setZoomLevel] = useState(14);

  // Category Toggle
  const handleCategoryToggle = (category: Category) => {
    if (selectedCategories.includes(category)) {
      if (selectedCategories.length > 1) {
        setSelectedCategories(selectedCategories.filter(c => c !== category));
      } else {
        // Keep at least one selected or do nothing
      }
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategories(['Chocolate', 'Salty Snacks', 'Jelly & Gummies', 'Candy Bars']);
    setSelectedCountry(null);
    setMaxPrice(10000);
    setSearchQuery('');
  };

  // Helper to format price
  const formatPrice = (krw: number, usd: number) => {
    if (currency === 'KRW') {
      return `₩${krw.toLocaleString()}`;
    } else {
      return `$${usd.toFixed(2)}`;
    }
  };

  // Filter logic
  const filteredSnacks = useMemo(() => {
    return snacks.filter(snack => {
      // 1. Search Query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        snack.name.toLowerCase().includes(query) ||
        snack.brand.toLowerCase().includes(query) ||
        snack.country.toLowerCase().includes(query) ||
        snack.description.toLowerCase().includes(query) ||
        (snack.tags && snack.tags.some(tag => tag.toLowerCase().includes(query)));

      // 2. Categories
      const matchesCategory = selectedCategories.includes(snack.category);

      // 3. Country
      const matchesCountry = !selectedCountry || snack.country === selectedCountry;

      // 4. Price Limit (use KRW price for internal sliding)
      const matchesPrice = snack.priceKRW <= maxPrice;

      return matchesSearch && matchesCategory && matchesCountry && matchesPrice;
    });
  }, [snacks, searchQuery, selectedCategories, selectedCountry, maxPrice]);

  // Dynamic colors for tag badges
  const getBadgeStyles = (tag: string) => {
    const lower = tag.toLowerCase();
    if (lower.includes('sweet')) {
      return 'bg-tertiary-mint/10 text-tertiary-mint border border-tertiary-mint/20';
    } else if (lower.includes('salty') || lower.includes('cheese')) {
      return 'bg-secondary-yellow/10 text-secondary-yellow border border-secondary-yellow/20';
    } else if (lower.includes('spicy')) {
      return 'bg-red-500/10 text-red-500 border border-red-500/20';
    } else {
      return 'bg-primary-coral/10 text-primary-coral border border-primary-coral/20';
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 animate-fade-in pb-12">
      {/* Sidebar Filter (Left on Desktop, Top on Mobile) */}
      <aside className="w-full md:w-72 shrink-0 space-y-6">
        <div className="bg-surface-container-low-cream p-6 rounded-2xl border border-outline-variant-brown/30 shadow-[0px_4px_20px_rgba(45,41,38,0.03)]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-xl font-bold text-on-surface-dark">Filters</h3>
            <button
              onClick={handleClearFilters}
              className="text-primary-coral hover:text-on-primary-fixed-variant transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
              title="필터 초기화"
            >
              <RotateCcw className="h-3 w-3" />
              초기화
            </button>
          </div>

          {/* Category Section */}
          <div className="mb-6 pb-6 border-b border-outline-variant-brown/30">
            <p className="font-sans font-bold text-xs text-on-surface-variant-brown uppercase tracking-wider mb-3">Category</p>
            <div className="space-y-2">
              {(['Chocolate', 'Salty Snacks', 'Jelly & Gummies', 'Candy Bars'] as Category[]).map(category => {
                const isChecked = selectedCategories.includes(category);
                return (
                  <label key={category} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-5 h-5 rounded border-2 border-outline-variant-brown text-primary-coral focus:ring-primary-coral focus:ring-offset-0 transition-colors"
                    />
                    <span className={`text-sm transition-colors ${isChecked ? 'text-primary-coral font-semibold' : 'text-on-surface-variant-brown group-hover:text-primary-coral'}`}>
                      {category}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Origin Country Section */}
          <div className="mb-6 pb-6 border-b border-outline-variant-brown/30">
            <p className="font-sans font-bold text-xs text-on-surface-variant-brown uppercase tracking-wider mb-3">Origin Country</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCountry(null)}
                className={`px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer ${
                  selectedCountry === null
                    ? 'bg-primary-coral text-white shadow-sm'
                    : 'bg-surface-container-cream text-on-surface-variant-brown hover:bg-outline-variant-brown/40'
                }`}
              >
                All
              </button>
              {['Japan', 'Korea', 'USA', 'Mexico', 'UK', 'Belgium', 'Australia', 'France', 'Thailand'].map(country => {
                const isSelected = selectedCountry === country;
                return (
                  <button
                    key={country}
                    onClick={() => setSelectedCountry(country)}
                    className={`px-3 py-1.5 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary-coral text-white shadow-sm'
                        : 'bg-surface-container-cream text-on-surface-variant-brown hover:bg-outline-variant-brown/40'
                    }`}
                  >
                    {country}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <p className="font-sans font-bold text-xs text-on-surface-variant-brown uppercase tracking-wider">Price Range</p>
              <span className="text-xs font-bold text-primary-coral">
                {currency === 'KRW' ? `~ ₩${maxPrice.toLocaleString()}` : `~ $${(maxPrice / 1000).toFixed(2)}`}
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="10000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-outline-variant-brown rounded-lg appearance-none cursor-pointer accent-primary-coral outline-none"
            />
            <div className="flex justify-between mt-2 text-3xs text-on-surface-variant-brown font-bold">
              <span>{currency === 'KRW' ? '₩1,000' : '$1.00'}</span>
              <span>{currency === 'KRW' ? '₩10,000+' : '$10.00+'}</span>
            </div>
          </div>

          <button
            onClick={handleClearFilters}
            className="w-full py-3 bg-primary-coral text-white font-bold text-sm rounded-xl hover:bg-on-primary-fixed-variant active:scale-95 transition-all shadow-md cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      </aside>

      {/* Main Content Canvas (Right side) */}
      <section className="flex-1 space-y-6">
        {/* Search Results Header & View Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-outline-variant-brown/20 pb-4">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface-dark">
              {searchQuery ? `'${searchQuery}' 검색 결과` : 'Snack Results'}
            </h2>
            <p className="text-on-surface-variant-brown text-sm mt-0.5">
              Showing <span className="font-bold text-primary-coral">{filteredSnacks.length}</span> international snacks found nearby
            </p>
          </div>

          {/* List vs Map View Toggle */}
          <div className="flex p-1.5 bg-surface-container-cream rounded-xl border border-outline-variant-brown/30">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-primary-coral shadow-sm'
                  : 'text-on-surface-variant-brown hover:text-primary-coral'
              }`}
            >
              <List className="h-4 w-4" />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-white text-primary-coral shadow-sm'
                  : 'text-on-surface-variant-brown hover:text-primary-coral'
              }`}
            >
              <MapIcon className="h-4 w-4" />
              <span>Map</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredSnacks.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-outline-variant-brown/30 p-8">
            <Compass className="h-12 w-12 text-outline-variant-brown mx-auto mb-4 animate-spin-slow" />
            <p className="font-display text-lg font-bold text-on-surface-dark mb-1">일치하는 과자가 없습니다</p>
            <p className="text-on-surface-variant-brown text-sm max-w-sm mx-auto mb-6">
              다른 필터를 적용해보거나 검색어를 변경해 전 세계 다양한 간식 최저가를 찾아보세요.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-5 py-2.5 bg-surface-container-cream hover:bg-outline-variant-brown/35 text-on-surface-dark font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              필터 완전히 비우기
            </button>
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && filteredSnacks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSnacks.map((snack) => (
              <div
                key={snack.id}
                className="bg-white rounded-2xl shadow-[0px_4px_20px_rgba(45,41,38,0.04)] hover:shadow-[0px_8px_30px_rgba(45,41,38,0.1)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between border border-outline-variant-brown/30"
              >
                <div className="relative h-48 w-full bg-surface-container-low-cream overflow-hidden">
                  <img
                    src={snack.image}
                    alt={snack.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-sm border border-outline-variant-brown/20">
                    <span className="text-xs font-bold font-sans">
                      {snack.countryFlag} {snack.country}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleFavorite(snack.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer"
                  >
                    <Heart
                      className={`h-4.5 w-4.5 transition-colors ${
                        favorites.includes(snack.id) ? 'fill-red-500 text-red-500' : 'text-on-surface-variant-brown'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1.5">
                      <h3 
                        onClick={() => setSelectedSnack(snack)}
                        className="font-display font-bold text-base text-on-surface-dark leading-tight hover:text-primary-coral cursor-pointer transition-colors"
                      >
                        {snack.name}
                      </h3>
                      <span className="font-display font-extrabold text-primary-coral shrink-0 text-right ml-2 text-base md:text-lg">
                        {formatPrice(snack.priceKRW, snack.priceUSD)}
                      </span>
                    </div>
                    <p className="text-on-surface-variant-brown text-xs mb-4 line-clamp-2 leading-relaxed">
                      {snack.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant-brown/10">
                    <div className="flex gap-1 flex-wrap">
                      {(snack.tags || [snack.category]).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${getBadgeStyles(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelectedSnack(snack)}
                      className="bg-secondary-container-yellow text-on-secondary-container-yellow hover:bg-secondary-yellow hover:text-white px-3.5 py-1.5 rounded-lg font-bold text-xs active:scale-95 transition-all shadow-xs cursor-pointer"
                    >
                      Compare Prices
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Map View */}
        {viewMode === 'map' && (
          <div className="h-[550px] w-full rounded-2xl overflow-hidden shadow-md border-2 border-outline-variant-brown bg-surface-container-low-cream relative">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-500"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuALPS64KxyYRW8V02ZsGYafVynWG_7bykqoEiZVkGaw5EsUE7sgMbky_wVLJeBr4zDAeS7JOHbb-GRG9cL1E0-lqvnprh8AE89AOetoMgumgMKvjmR-YqhxMR4HJ0tooWhVBY3QrZBxzvT0ctPsqQ6hRpxEITdJinWhyQxgxPhYEU716yMQaqGKUsiRyN8XTozSEbueAw5YQsRBBSx4X2P8Bd_Lk5OqxNW_a8q6WylB7Su4Oo49YDk5sQ')`,
                transform: `scale(${zoomLevel / 14})`
              }}
            >
              {/* Virtual pins that user can hover or click */}
              {/* Pin 1: Tokyo Main Station District */}
              <div 
                className="absolute top-[32%] left-[42%] group cursor-pointer"
                onClick={() => setActivePin(activePin === 'store1' ? null : 'store1')}
              >
                <div className="bg-primary-coral text-white p-2.5 rounded-full shadow-lg transition-transform group-hover:scale-110 border-2 border-white">
                  <Store className="h-5 w-5" />
                </div>
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white p-3.5 rounded-xl shadow-xl z-20 border border-outline-variant-brown/50 ${activePin === 'store1' ? 'block' : 'hidden group-hover:block'}`}>
                  <p className="font-bold text-xs text-on-surface-dark flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
                    세계 수입과자 할인마트
                  </p>
                  <p className="text-3xs text-on-surface-variant-brown mt-1">Matcha KitKat: {currency === 'KRW' ? '₩4,200' : '$4.50'}</p>
                  <p className="text-3xs text-on-surface-variant-brown">Honey Butter Chip: {currency === 'KRW' ? '₩1,450' : '$1.25'}</p>
                  <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-outline-variant-brown/10">
                    <span className="text-[10px] text-tertiary-mint font-bold uppercase tracking-wider">OPEN NOW</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const matcha = snacks.find(s => s.id === 'matcha-kitkat');
                        if (matcha) setSelectedSnack(matcha);
                      }}
                      className="text-primary-coral font-bold text-3xs hover:underline"
                    >
                      상세 비교
                    </button>
                  </div>
                </div>
              </div>

              {/* Pin 2: Gangnam Food Town Street */}
              <div 
                className="absolute bottom-[28%] right-[35%] group cursor-pointer"
                onClick={() => setActivePin(activePin === 'store2' ? null : 'store2')}
              >
                <div className="bg-secondary-container-yellow text-on-secondary-container-yellow p-2.5 rounded-full shadow-lg transition-transform group-hover:scale-110 border-2 border-white">
                  <Store className="h-5 w-5" />
                </div>
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white p-3.5 rounded-xl shadow-xl z-20 border border-outline-variant-brown/50 ${activePin === 'store2' ? 'block' : 'hidden group-hover:block'}`}>
                  <p className="font-bold text-xs text-on-surface-dark flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                    글로벌 스낵 허브 가로수길점
                  </p>
                  <p className="text-3xs text-on-surface-variant-brown mt-1">Tim Tam Original: {currency === 'KRW' ? '₩5,200' : '$4.50'}</p>
                  <p className="text-3xs text-on-surface-variant-brown">Biscoff Caramelized: {currency === 'KRW' ? '₩3,400' : '$2.90'}</p>
                  <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-outline-variant-brown/10">
                    <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">CLOSING SOON</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const timtam = snacks.find(s => s.id === 'tim-tam-original');
                        if (timtam) setSelectedSnack(timtam);
                      }}
                      className="text-primary-coral font-bold text-3xs hover:underline"
                    >
                      상세 비교
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Zoom Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button 
                onClick={() => setZoomLevel(prev => Math.min(prev + 1, 16))}
                className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-on-surface-dark hover:bg-surface-container-cream transition-colors cursor-pointer border border-outline-variant-brown/20"
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(prev - 1, 12))}
                className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-on-surface-dark hover:bg-surface-container-cream transition-colors cursor-pointer border border-outline-variant-brown/20"
              >
                <ZoomOut className="h-5 w-5" />
              </button>
            </div>

            {/* Map Footer overlay */}
            <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 z-10">
              <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-outline-variant-brown">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-coral/15 flex items-center justify-center text-primary-coral">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-3xs font-extrabold text-primary-coral uppercase tracking-wider">가장 가까운 매장 검색</p>
                    <p className="text-xs font-bold text-on-surface-dark truncate">글로벌 마켓 스트리트 (명동)</p>
                  </div>
                </div>
                <p className="text-3xs text-on-surface-variant-brown mt-2.5 pt-2 border-t border-outline-variant-brown/10">
                  수입 과자를 즉시 구매할 수 있는 근처의 수입 식품 매장과 실시간 최저가를 나타낸 지도입니다. 마커를 클릭해 보거나 줌 기능을 이용해 상세 위치를 파악하세요.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
