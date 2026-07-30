import React from 'react';
import { Flame, TrendingDown, ExternalLink, Copy, Check, ShieldCheck } from 'lucide-react';
import { Currency, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface DealScannerTabProps {
  phones: Phone[];
  currency: Currency;
  onSelectPhone: (phone: Phone) => void;
}

export const DealScannerTab: React.FC<DealScannerTabProps> = ({
  phones,
  currency,
  onSelectPhone,
}) => {
  const [copiedCoupon, setCopiedCoupon] = React.useState<string | null>(null);

  // Filter phones with drops > 10% sorted by percentage
  const flashDeals = [...phones]
    .filter((p) => p.priceDropPercentage > 0)
    .sort((a, b) => b.priceDropPercentage - a.priceDropPercentage);

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-950/40 via-slate-900 to-amber-950/30 border border-red-500/30 rounded-3xl p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 font-bold text-xs border border-red-500/30">
          <Flame className="w-3.5 h-3.5 fill-red-400" />
          <span>Real-Time Flash Deals Scanner</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Active Smartphone Price Drops & Coupon Codes
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
          Live scanner monitoring active retail price cuts against original MSRP. Save extra with verified store coupons.
        </p>
      </div>

      {/* Deals Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Smartphone</th>
                <th className="py-3.5 px-4">Brand</th>
                <th className="py-3.5 px-4">Original MSRP</th>
                <th className="py-3.5 px-4">Deal Price</th>
                <th className="py-3.5 px-4">Price Drop %</th>
                <th className="py-3.5 px-4">Best Store & Coupon</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {flashDeals.map((phone) => {
                const bestStore = phone.storePrices[0];
                return (
                  <tr key={phone.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-4 px-4">
                      <div 
                        onClick={() => onSelectPhone(phone)}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <img src={phone.imageUrl} alt={phone.name} className="w-10 h-10 object-contain" />
                        <div>
                          <span className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors block">
                            {phone.name}
                          </span>
                          <span className="text-[11px] text-slate-400">{phone.popularVariant}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 font-semibold text-slate-300">{phone.brand}</td>

                    <td className="py-4 px-4 text-slate-400 line-through">
                      {formatPrice(phone.msrp, currency)}
                    </td>

                    <td className="py-4 px-4 font-black text-emerald-400 text-base">
                      {formatPrice(phone.currentLowestPrice, currency)}
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 font-extrabold text-xs px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30">
                        <TrendingDown className="w-3.5 h-3.5" />
                        -{phone.priceDropPercentage}%
                      </span>
                    </td>

                    <td className="py-4 px-4 space-y-1">
                      <div className="flex items-center gap-1 font-semibold text-slate-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{bestStore?.storeName || 'Amazon'}</span>
                      </div>
                      {bestStore?.couponCode && (
                        <button
                          onClick={() => handleCopyCoupon(bestStore.couponCode!)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] hover:bg-purple-500/30 border border-purple-500/30"
                        >
                          {copiedCoupon === bestStore.couponCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{bestStore.couponCode}</span>
                        </button>
                      )}
                    </td>

                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => onSelectPhone(phone)}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-colors text-xs"
                      >
                        Track History
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
