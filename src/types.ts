export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

export interface StorePrice {
  storeId: string;
  storeName: string;
  logoUrl?: string;
  price: number;
  originalPrice: number;
  inStock: boolean;
  freeShipping: boolean;
  condition: 'New' | 'Refurbished' | 'Open Box';
  url: string;
  couponCode?: string;
  tradeInBonus?: number;
}

export interface HistoricalPricePoint {
  date: string; // YYYY-MM-DD
  amazonPrice?: number;
  bestBuyPrice?: number;
  walmartPrice?: number;
  officialPrice?: number;
  avgPrice: number;
}

export interface PhoneVariant {
  storage: string; // '128GB', '256GB', '512GB', '1TB'
  ram: string; // '8GB', '12GB', '16GB'
  msrp: number;
  currentLowestPrice: number;
}

export interface PhoneSpecs {
  screenSize: string;
  displayType: string;
  processor: string;
  mainCamera: string;
  battery: string;
  charging: string;
  weight: string;
  os: string;
  releaseYear: number;
  fiveG: boolean;
}

export interface Phone {
  id: string;
  name: string;
  brand: string;
  model: string;
  imageUrl: string;
  releaseDate: string;
  msrp: number;
  currentLowestPrice: number;
  lowestEverPrice: number;
  highestPrice: number;
  avg30DaysPrice: number;
  priceDropPercentage: number;
  status: 'All-Time Low' | 'Hot Drop' | 'Stable' | 'Price Increase';
  popularVariant: string;
  variants: PhoneVariant[];
  storePrices: StorePrice[];
  priceHistory: HistoricalPricePoint[];
  specs: PhoneSpecs;
  tags: string[];
  rating: number;
  reviewCount: number;
}

export interface PriceAlert {
  id: string;
  phoneId: string;
  phoneName: string;
  imageUrl: string;
  variant: string;
  targetPrice: number;
  currentPrice: number;
  currency: Currency;
  email: string;
  createdAt: string;
  triggered: boolean;
}

export interface FilterState {
  searchQuery: string;
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minDiscount: number; // e.g. 10%, 20%
  storages: string[];
  retailers: string[];
  dealTag: 'all' | 'allTimeLow' | 'hotDrop' | 'under500' | 'flagships';
  sortBy: 'priceDrop' | 'priceAsc' | 'priceDesc' | 'rating' | 'newest';
}

export interface AIAdviceResponse {
  verdict: 'Buy Now' | 'Wait' | 'Consider Alternative';
  dealRating: number; // 1 to 10
  summary: string;
  reasons: string[];
  predictedNextPriceDrop?: string;
  recommendedAlternatives?: { name: string; price: number; reason: string }[];
}
