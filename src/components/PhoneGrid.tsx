import React from 'react';
import { Filter, SlidersHorizontal, RotateCcw, Search, Sparkles } from 'lucide-react';
import { Currency, FilterState, Phone } from '../types';
import { PhoneCard } from './PhoneCard';

interface PhoneGridProps {
  phones: Phone[];
  currency: Currency;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onSelectPhone: (phone: Phone) => void;
  onSetAlert: (phone: Phone) => void;
  onToggleCompare: (phone: Phone) => void;
  comparedPhoneIds: string[];
  onOpenAIAdvisor: () => void;
}

const BRANDS = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Nothing', 'Xiaomi'];
const DEAL_TAGS = [
  { id: 'all', label: 'All Phones' },
  { id: 'allTimeLow', label: '🏆 All-Time Lows' },
  { id: 'hotDrop', label: '🔥 Hot Price Drops (15%+)' },
  { id: 'under500', label: '💰 Under $500' },
  { id: 'flagships', label: '👑 Flagships ($800+)' },
];

export const PhoneGrid: React.FC<PhoneGridProps> = ({
  phones,
  currency,
  filters,
  setFilters,
  onSelectPhone,
  onSetAlert,
  onToggleCompare,
  comparedPhoneIds,
  onOpenAIAdvisor,
}) => {
  const toggleBrand = (brand: string) => {
    setFilters((prev) => {
      const exists = prev.brands.includes(brand);
      return {
        ...prev,
        brands: exists ? prev.brands.filter((b) => b !== brand) : [...prev.brands, brand],
      };
    });
  };

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      brands: [],
      minPrice: 0,
      maxPrice: 2000,
      minDiscount: 0,
      storages: [],
      retailers: [],
      dealTag: 'all',
      sortBy: 'priceDrop',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Pills Header */}
      <div className="flex items-center gap-2 pb-6 overflow-x-auto no-scrollbar">
        {DEAL_TAGS.map((tag) => (
          <button
            key={tag.id}
            onClick={() => setFilters((prev) => ({ ...prev, dealTag: tag.id as FilterState['dealTag'] }))}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              filters.dealTag === tag.id
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="space-y-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 h-fit">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 font-bold text-slate-200 text-sm">
              <Filter className="w-4 h-4 text-cyan-400" />
              <span>Filter Devices</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Brands Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
              Brand
            </label>
            <div className="space-y-1.5">
              {BRANDS.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer hover:text-white"
                >
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500 w-4 h-4"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <div className="flex justify-between items-center text-xs">
              <label className="font-semibold text-slate-300 uppercase tracking-wider">
                Max Price
              </label>
              <span className="font-bold text-cyan-400">${filters.maxPrice}</span>
            </div>
            <input
              type="range"
              min={200}
              max={2000}
              step={50}
              value={filters.maxPrice}
              onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-cyan-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>$200</span>
              <span>$2000</span>
            </div>
          </div>

          {/* Minimum Discount % */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <div className="flex justify-between items-center text-xs">
              <label className="font-semibold text-slate-300 uppercase tracking-wider">
                Min Discount
              </label>
              <span className="font-bold text-amber-400">{filters.minDiscount}% OFF</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              step={5}
              value={filters.minDiscount}
              onChange={(e) => setFilters((prev) => ({ ...prev, minDiscount: Number(e.target.value) }))}
              className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* AI Banner Sidebar CTA */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-900/40 via-indigo-900/20 to-slate-900 border border-purple-500/30 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-purple-300">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>AI Phone Consultant</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Not sure which phone fits your budget? Ask our Gemini 3.6 Flash deal intelligence model.
            </p>
            <button
              onClick={onOpenAIAdvisor}
              className="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors"
            >
              Get Recommendation
            </button>
          </div>
        </div>

        {/* Right Main Grid */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Sort & Count Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4">
            <div className="text-xs text-slate-300">
              Showing <strong className="text-white font-bold">{phones.length}</strong> smartphones
              {filters.searchQuery && (
                <span> for "<strong className="text-cyan-400">{filters.searchQuery}</strong>"</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs text-slate-400">Sort By:</span>
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))
                }
                className="bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="priceDrop">Highest Price Drop %</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="rating">User Rating</option>
                <option value="newest">Release Year</option>
              </select>
            </div>
          </div>

          {/* Phone Cards Grid */}
          {phones.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {phones.map((phone) => (
                <PhoneCard
                  key={phone.id}
                  phone={phone}
                  currency={currency}
                  onSelectPhone={onSelectPhone}
                  onSetAlert={onSetAlert}
                  onToggleCompare={onToggleCompare}
                  isCompared={comparedPhoneIds.includes(phone.id)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">No Phones Match Your Search</h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Try adjusting your brand filters, price range slider, or clearing your search term.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs rounded-xl transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
