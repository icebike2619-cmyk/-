import React, { useState } from 'react';
import { Send, CheckCircle, ListPlus, FileText, PlusCircle, Sparkles } from 'lucide-react';
import { Category, ReportItem } from '../types';

interface ReportInfoViewProps {
  reports: ReportItem[];
  addReport: (report: Omit<ReportItem, 'id' | 'createdAt' | 'status'>) => void;
  currency: 'KRW' | 'USD';
}

export default function ReportInfoView({ reports, addReport, currency }: ReportInfoViewProps) {
  // Form State
  const [snackName, setSnackName] = useState('');
  const [brand, setBrand] = useState('');
  const [country, setCountry] = useState('');
  const [category, setCategory] = useState<Category>('Chocolate');
  const [price, setPrice] = useState('');
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');

  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!snackName || !brand || !country || !price || !storeName) {
      alert('모든 필수 정보를 입력해 주세요.');
      return;
    }

    addReport({
      snackName,
      brand,
      country,
      category,
      reportedPrice: parseFloat(price),
      currency: currency,
      description: `${storeName} 매장에서 목격: ${description}`
    });

    // Reset Form
    setSnackName('');
    setBrand('');
    setCountry('');
    setPrice('');
    setStoreName('');
    setDescription('');
    setFormSuccess(true);

    setTimeout(() => {
      setFormSuccess(false);
    }, 5000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in pb-12 px-4">
      {/* Sidebar explanation & reports list */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-surface-container-low-cream p-6 rounded-2xl border border-outline-variant-brown/30 shadow-xs">
          <h3 className="font-display text-lg font-bold text-on-surface-dark mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-coral" />
            <span>Smart Reporter</span>
          </h3>
          <p className="text-sm text-on-surface-variant-brown leading-relaxed mb-4">
            SnackHub은 전 세계 수입 과자를 저렴하게 구매할 수 있도록 집단 지성을 이용해 오프라인 매장의 최저가 데이터를 수집합니다.
          </p>
          <div className="space-y-3 pt-3 border-t border-outline-variant-brown/10 text-xs">
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-primary-coral/10 text-primary-coral font-bold flex items-center justify-center shrink-0">1</span>
              <p className="text-on-surface-variant-brown">가까운 할인 마트에서 새로운 수입 과자나 파격 할인 가격을 발견합니다.</p>
            </div>
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-primary-coral/10 text-primary-coral font-bold flex items-center justify-center shrink-0">2</span>
              <p className="text-on-surface-variant-brown">여기에 사진, 가격, 매장 정보와 함께 리포트(제보)를 등록해 주세요.</p>
            </div>
            <div className="flex gap-2.5 items-start">
              <span className="w-5 h-5 rounded-full bg-primary-coral/10 text-primary-coral font-bold flex items-center justify-center shrink-0">3</span>
              <p className="text-on-surface-variant-brown">관리자 검수를 통과하면 SnackHub 전 사에 공유되며 리포터 점수를 획득합니다.</p>
            </div>
          </div>
        </div>

        {/* Dynamic reported log statistics list */}
        <div className="bg-white p-5 rounded-2xl border border-outline-variant-brown/30">
          <h4 className="font-display font-bold text-sm text-on-surface-dark mb-4 flex items-center gap-2">
            <FileText className="h-4.5 w-4.5 text-primary-coral" />
            <span>최신 제보 접수 현황</span>
          </h4>
          <div className="space-y-3">
            {reports.length === 0 ? (
              <p className="text-xs text-on-surface-variant-brown text-center py-4">최근 제보 이력이 없습니다.</p>
            ) : (
              reports.map((item) => (
                <div key={item.id} className="text-xs p-2.5 rounded-lg bg-surface-container-low-cream flex justify-between items-center border border-outline-variant-brown/15">
                  <div className="min-w-0 pr-2">
                    <p className="font-bold text-on-surface-dark truncate">{item.snackName}</p>
                    <p className="text-[10px] text-on-surface-variant-brown mt-0.5">{item.brand} • {item.country}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-bold text-primary-coral">
                      {item.currency === 'KRW' ? `₩${item.reportedPrice.toLocaleString()}` : `$${item.reportedPrice.toFixed(2)}`}
                    </p>
                    <span className={`inline-block text-[9px] px-1.5 py-0.2 rounded-md font-bold mt-1 ${
                      item.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      item.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Main Form container (Right 2 columns) */}
      <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-outline-variant-brown/30 shadow-sm">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant-brown/20">
          <ListPlus className="h-6 w-6 text-primary-coral" />
          <div>
            <h3 className="font-display text-xl font-bold text-on-surface-dark">새로운 최저가 정보 제보하기</h3>
            <p className="text-xs text-on-surface-variant-brown">여러분이 직접 발견한 소중한 가격 비교 데이터를 기록하고 공유하세요</p>
          </div>
        </div>

        {formSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 flex items-center gap-3 animate-fade-in">
            <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
            <div className="text-xs">
              <p className="font-bold">성공적으로 제보가 제출되었습니다!</p>
              <p className="opacity-90 mt-0.5">운영팀이 24시간 이내에 목격 위치와 가격의 정합성을 확인하고 등록해 드립니다.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                과자 이름 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: Matcha Green Tea KitKat"
                value={snackName}
                onChange={(e) => setSnackName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                제조사 / 브랜드 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: Nestlé, Lays, Haitai"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                생산 국가 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: Japan, Korea, USA"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                카테고리 <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              >
                <option value="Chocolate">Chocolate</option>
                <option value="Salty Snacks">Salty Snacks</option>
                <option value="Jelly & Gummies">Jelly & Gummies</option>
                <option value="Candy Bars">Candy Bars</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                목격 가격 ({currency}) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min="0"
                step="any"
                placeholder={currency === 'KRW' ? '예: 4200' : '예: 3.50'}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
                판매 매장 이름 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="예: 노브랜드 명동역점, CU 강남대로점"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface-variant-brown mb-1.5">
              상세 설명 / 제보 의견
            </label>
            <textarea
              rows={4}
              placeholder="예: 2+1 상시 행사중입니다. 현재 명동 대형 매장 중 가장 신선하고 저렴한 재고 상태입니다."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-outline-variant-brown bg-white text-sm outline-none focus:border-primary-coral focus:ring-1 focus:ring-primary-coral resize-none"
            ></textarea>
          </div>

          <div className="pt-2 text-right">
            <button
              type="submit"
              className="px-6 py-3 bg-primary-coral text-white font-bold text-sm rounded-xl hover:bg-on-primary-fixed-variant active:scale-95 transition-all shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              <span>제보 등록하기</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
