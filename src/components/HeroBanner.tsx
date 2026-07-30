import React from 'react';
import { TrendingDown, Flame, ShieldCheck, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { Currency, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface HeroBannerProps {
  phones: Phone[];
  currency: Currency;
  onSelectPhone: (phone: Phone) => void;
  onOpenAIAdvisor: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  phones,
  currency,
  onSelectPhone,
  onOpenAIAdvisor,
}) => {
  // Find phone with highest drop percentage
  const topDeal = [...phones].sort((a, b) => b.priceDropPercentage - a.priceDropPercentage)[0];
  const allTimeLowsCount = phones.filter((p) => p.status === 'All-Time Low').length;

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800/80 pt-6 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Main Hero Header */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Real-Time Retailer Scanner & Price Drop Engine</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Track Smartphone Prices. <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Buy at the All-Time Low.
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              We monitor top tech retailers every hour — Amazon, Best Buy, Walmart, Apple, and Official Stores. Get instant alert notifications when your target phone drops in price.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                  <Flame className="w-4 h-4 fill-amber-400/20" />
                  <span>All-Time Lows</span>
                </div>
                <div className="text-xl font-extrabold text-white">{allTimeLowsCount} Devices</div>
                <div className="text-[11px] text-slate-400">Recorded today</div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
                  <TrendingDown className="w-4 h-4" />
                  <span>Avg Price Cut</span>
                </div>
                <div className="text-xl font-extrabold text-white">21.5% OFF</div>
                <div className="text-[11px] text-slate-400">Across flagships</div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Retailers</span>
                </div>
                <div className="text-xl font-extrabold text-white">6 Stores</div>
                <div className="text-[11px] text-slate-400">Verified links</div>
              </div>
            </div>

            {/* AI Callout CTA */}
            <div className="pt-2 flex flex-wrap gap-3 items-center">
              <button
                onClick={onOpenAIAdvisor}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-purple-200" />
                <span>Ask AI: "Should I buy now or wait?"</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

          {/* Top Deal Spotlight Card */}
          {topDeal && (
            <div className="lg:col-span-5">
              <div className="relative group bg-slate-800/90 border border-cyan-500/30 hover:border-cyan-500/60 rounded-2xl p-5 shadow-2xl transition-all">
                <div className="absolute -top-3 left-5 bg-gradient-to-r from-red-500 to-amber-500 text-white font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-white" />
                  <span>Top Price Drop #{1}</span>
                </div>

                <div className="flex gap-4 pt-2">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-slate-900 border border-slate-700/80 p-2 overflow-hidden flex-shrink-0">
                    <img
                      src={topDeal.imageUrl}
                      alt={topDeal.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                      {topDeal.brand}
                    </div>
                    <h3 className="font-bold text-base text-white line-clamp-1">
                      {topDeal.name}
                    </h3>

                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-2xl font-black text-emerald-400">
                        {formatPrice(topDeal.currentLowestPrice, currency)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {formatPrice(topDeal.msrp, currency)}
                      </span>
                      <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold rounded">
                        -{topDeal.priceDropPercentage}%
                      </span>
                    </div>

                    <p className="text-xs text-slate-400">
                      Lowest price recorded at <span className="text-slate-200 font-semibold">{topDeal.storePrices[0]?.storeName}</span>
                    </p>

                    <button
                      onClick={() => onSelectPhone(topDeal)}
                      className="mt-3 w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-cyan-600/20"
                    >
                      <span>View Price History & Retailers</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
