import React from 'react';
import { GitCompare, X, Plus, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { Currency, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface CompareModalProps {
  comparedPhones: Phone[];
  currency: Currency;
  onRemoveFromCompare: (id: string) => void;
  onSelectPhone: (phone: Phone) => void;
  onBackToBrowse: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  comparedPhones,
  currency,
  onRemoveFromCompare,
  onSelectPhone,
  onBackToBrowse,
}) => {
  if (comparedPhones.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 text-cyan-400 flex items-center justify-center mx-auto shadow-xl">
          <GitCompare className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white">No Smartphones Selected for Comparison</h2>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Click the <GitCompare className="w-3.5 h-3.5 inline text-cyan-400" /> icon on any phone card while browsing to compare specifications, price history, and store deals side-by-side.
        </p>
        <button
          onClick={onBackToBrowse}
          className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition-colors shadow-lg shadow-cyan-600/20"
        >
          Browse Smartphones
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs border border-cyan-500/30">
          <GitCompare className="w-3.5 h-3.5 text-cyan-400" />
          <span>Side-by-Side Comparison Matrix</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Comparing {comparedPhones.length} Smartphones
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm">
          Detailed technical specifications, live market pricing, and store deal comparisons.
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-w-[700px]">
          {/* Label Column */}
          <div className="space-y-6 pt-24 hidden md:block">
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              MSRP & Best Price
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Price Drop %
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Processor
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Display
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Camera System
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Battery & Charging
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Operating System
            </div>
            <div className="h-10 flex items-center font-bold text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800">
              Best Store Deal
            </div>
          </div>

          {/* Phone Columns */}
          {comparedPhones.map((phone) => {
            const bestStore = phone.storePrices[0];
            return (
              <div key={phone.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-6 relative">
                <button
                  onClick={() => onRemoveFromCompare(phone.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header info */}
                <div className="text-center space-y-2 pt-2">
                  <img src={phone.imageUrl} alt={phone.name} className="w-24 h-24 object-contain mx-auto" />
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {phone.brand}
                  </span>
                  <h3 className="font-bold text-white text-sm line-clamp-1">{phone.name}</h3>
                </div>

                {/* Spec Rows */}
                <div className="space-y-6 text-xs text-slate-200">
                  {/* Price */}
                  <div className="h-10 flex flex-col justify-center border-b border-slate-800">
                    <span className="text-lg font-black text-emerald-400">
                      {formatPrice(phone.currentLowestPrice, currency)}
                    </span>
                    <span className="text-[11px] text-slate-500 line-through">
                      MSRP {formatPrice(phone.msrp, currency)}
                    </span>
                  </div>

                  {/* Drop % */}
                  <div className="h-10 flex items-center border-b border-slate-800 font-bold text-amber-400">
                    -{phone.priceDropPercentage}% OFF MSRP
                  </div>

                  {/* Processor */}
                  <div className="h-10 flex items-center border-b border-slate-800 font-semibold">
                    {phone.specs.processor}
                  </div>

                  {/* Display */}
                  <div className="h-10 flex items-center border-b border-slate-800 text-slate-300">
                    {phone.specs.screenSize}
                  </div>

                  {/* Camera */}
                  <div className="h-10 flex items-center border-b border-slate-800 text-slate-300 line-clamp-2">
                    {phone.specs.mainCamera}
                  </div>

                  {/* Battery */}
                  <div className="h-10 flex items-center border-b border-slate-800 text-slate-300">
                    {phone.specs.battery} ({phone.specs.charging})
                  </div>

                  {/* OS */}
                  <div className="h-10 flex items-center border-b border-slate-800 text-slate-300">
                    {phone.specs.os}
                  </div>

                  {/* Best Store */}
                  <div className="h-10 flex items-center border-b border-slate-800 font-semibold text-cyan-400">
                    {bestStore?.storeName} ({formatPrice(bestStore?.price || phone.currentLowestPrice, currency)})
                  </div>
                </div>

                <button
                  onClick={() => onSelectPhone(phone)}
                  className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition-colors"
                >
                  View Details & History
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
