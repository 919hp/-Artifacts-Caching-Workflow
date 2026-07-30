import React from 'react';
import { TrendingDown, Flame, Bell, GitCompare, ExternalLink, Star, ChevronRight } from 'lucide-react';
import { Currency, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface PhoneCardProps {
  phone: Phone;
  currency: Currency;
  onSelectPhone: (phone: Phone) => void;
  onSetAlert: (phone: Phone) => void;
  onToggleCompare: (phone: Phone) => void;
  isCompared: boolean;
}

export const PhoneCard: React.FC<PhoneCardProps> = ({
  phone,
  currency,
  onSelectPhone,
  onSetAlert,
  onToggleCompare,
  isCompared,
}) => {
  const lowestStore = phone.storePrices[0] || { storeName: 'Retailer', price: phone.currentLowestPrice };

  // Calculate sparkline SVG path points from price history
  const historyPoints = phone.priceHistory.map((p) => p.avgPrice);
  const minP = Math.min(...historyPoints);
  const maxP = Math.max(...historyPoints);
  const range = maxP - minP || 1;
  const svgWidth = 100;
  const svgHeight = 24;

  const sparklinePoints = historyPoints
    .map((val, index) => {
      const x = (index / (historyPoints.length - 1)) * svgWidth;
      const y = svgHeight - ((val - minP) / range) * (svgHeight - 4) - 2;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-cyan-950/20 relative">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {phone.brand}
            </span>
            {phone.status === 'All-Time Low' ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Flame className="w-3 h-3 fill-emerald-400/20" />
                ALL-TIME LOW
              </span>
            ) : phone.priceDropPercentage >= 15 ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/30">
                <TrendingDown className="w-3 h-3" />
                HOT DROP
              </span>
            ) : null}
          </div>

          <button
            onClick={() => onToggleCompare(phone)}
            title={isCompared ? 'Remove from comparison' : 'Add to compare'}
            className={`p-1.5 rounded-lg border transition-colors ${
              isCompared
                ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                : 'bg-slate-800/80 border-slate-700/80 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Image & Main Title */}
        <div 
          onClick={() => onSelectPhone(phone)}
          className="cursor-pointer group-hover:opacity-95 transition-opacity"
        >
          <div className="w-full h-44 rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 mb-3 flex items-center justify-center overflow-hidden relative">
            <img
              src={phone.imageUrl}
              alt={phone.name}
              className="max-h-36 object-contain group-hover:scale-105 transition-transform duration-300"
            />
            {/* Discount Sticker */}
            {phone.priceDropPercentage > 0 && (
              <div className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-amber-600 text-white font-extrabold text-[11px] px-2 py-0.5 rounded-md shadow-md">
                -{phone.priceDropPercentage}%
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-amber-400 mb-1">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="font-semibold">{phone.rating}</span>
            <span className="text-slate-500 text-[11px]">({phone.reviewCount})</span>
          </div>

          <h3 className="font-bold text-slate-100 text-base leading-snug line-clamp-1 group-hover:text-cyan-400 transition-colors">
            {phone.name}
          </h3>
          <p className="text-xs text-slate-400 mb-3">
            {phone.popularVariant} • {phone.specs.processor}
          </p>
        </div>

        {/* Price Trend Sparkline */}
        <div className="my-2 p-2 bg-slate-950/60 rounded-xl border border-slate-800/60">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
            <span>6-Mo Trend</span>
            <span className="font-semibold text-emerald-400">
              Low: {formatPrice(phone.lowestEverPrice, currency)}
            </span>
          </div>
          <svg className="w-full h-6 overflow-visible" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparklinePoints}
            />
          </svg>
        </div>

        {/* Price Breakdown */}
        <div className="mt-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-slate-400 text-[11px] block">Lowest Price</span>
              <span className="text-2xl font-black text-white">
                {formatPrice(phone.currentLowestPrice, currency)}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 line-through block">
                MSRP {formatPrice(phone.msrp, currency)}
              </span>
              <span className="text-xs font-bold text-emerald-400">
                Save {formatPrice(phone.msrp - phone.currentLowestPrice, currency)}
              </span>
            </div>
          </div>

          <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Store: <strong className="text-slate-200">{lowestStore.storeName}</strong></span>
            {lowestStore.couponCode && (
              <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono text-[10px]">
                Code: {lowestStore.couponCode}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
        <button
          onClick={() => onSelectPhone(phone)}
          className="flex-1 py-2 px-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-1 shadow-md shadow-cyan-600/10"
        >
          <span>Track Price</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onSetAlert(phone)}
          title="Set target price drop alert"
          className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-amber-200 border border-amber-500/30 rounded-xl transition-colors flex items-center justify-center"
        >
          <Bell className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
