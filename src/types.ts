export type Category = 'Chocolate' | 'Salty Snacks' | 'Jelly & Gummies' | 'Candy Bars';

export interface StorePrice {
  store: string;
  priceKRW: number;
  priceUSD: number;
  status: 'OPEN' | 'CLOSING_SOON' | 'CLOSED';
}

export interface Snack {
  id: string;
  name: string;
  brand: string;
  country: string;
  countryFlag: string;
  image: string;
  priceKRW: number;
  priceUSD: number;
  category: Category;
  description: string;
  isBest?: boolean;
  rating?: number;
  comparePrices?: StorePrice[];
  tags?: string[];
}

export interface ReportItem {
  id: string;
  snackName: string;
  brand: string;
  country: string;
  category: Category;
  reportedPrice: number;
  currency: 'KRW' | 'USD';
  description: string;
  createdAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
