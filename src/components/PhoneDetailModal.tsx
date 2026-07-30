import React, { useState } from 'react';
import { X, TrendingDown, ExternalLink, ShieldCheck, Bell, Sparkles, Check, Copy, Zap, Info } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Currency, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface PhoneDetailModalProps {
  phone: Phone | null;
  onClose: () => void;
  currency: Currency;
  onSetAlert: (phone: Phone, variantStr?: string, targetPriceNum?: number) => void;
  onOpenAIAdvisorWithPhone: (phone: Phone) => void;
}

export const PhoneDetailModal: React.FC<PhoneDetailModalProps> = ({
  phone,
  onClose,
  currency,
  onSetAlert,
  onOpenAIAdvisorWithPhone,
}) => {
  if (!phone) return null;

  const [selectedVariant, setSelectedVariant] = useState(phone.variants[0] || { storage: '256GB', currentLowestPrice: phone.currentLowestPrice, msrp: phone.msrp });
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const [targetAlertInput, setTargetAlertInput] = useState<number>(Math.round(selectedVariant.currentLowestPrice * 0.95));

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
              {phone.brand}
            </span>
            <h2 className="text-lg font-bold text-white line-clamp-1">{phone.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 space-y-8 overflow-y-auto flex-1 text-slate-200">
          
          {/* Top Hero Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Image Preview */}
            <div className="md:col-span-5 bg-slate-950 border border-slate-800/80 rounded-2xl p-6 flex items-center justify-center relative">
              <img
                src={phone.imageUrl}
                alt={phone.name}
                className="max-h-56 object-contain"
              />
              <div className="absolute top-3 left-3 bg-slate-800/90 text-xs text-slate-300 font-semibold px-2.5 py-1 rounded-lg border border-slate-700">
                Released {phone.releaseDate}
              </div>
            </div>

            {/* Price & Variant Specs */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <h1 className="text-2xl font-extrabold text-white">{phone.name}</h1>
                <p className="text-xs text-slate-400 mt-1">
                  Tracked across {phone.storePrices.length} verified tech stores
                </p>
              </div>

              {/* Variant Selector */}
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Select Storage Variant
                </label>
                <div className="flex flex-wrap gap-2">
                  {phone.variants.map((v) => (
                    <button
                      key={v.storage}
                      onClick={() => {
                        setSelectedVariant(v);
                        setTargetAlertInput(Math.round(v.currentLowestPrice * 0.95));
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedVariant.storage === v.storage
                          ? 'bg-cyan-500 text-slate-950 ring-2 ring-cyan-400 shadow-md'
                          : 'bg-slate-800 border border-slate-700 text-slate-300 hover:text-white'
                      }`}
                    >
                      {v.storage} ({formatPrice(v.currentLowestPrice, currency)})
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Lowest Price Summary */}
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Current Best Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-emerald-400">
                      {formatPrice(selectedVariant.currentLowestPrice, currency)}
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      MSRP {formatPrice(selectedVariant.msrp, currency)}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <TrendingDown className="w-3.5 h-3.5" />
                    -{Math.round(((selectedVariant.msrp - selectedVariant.currentLowestPrice) / selectedVariant.msrp) * 100)}%
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-1">
                    Lowest in last 90 days
                  </span>
                </div>
              </div>

              {/* AI Buying Advice Callout */}
              <div className="p-3 bg-purple-950/30 border border-purple-500/30 rounded-xl flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span className="text-purple-200">Want an AI evaluation on this deal?</span>
                </div>
                <button
                  onClick={() => onOpenAIAdvisorWithPhone(phone)}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors text-xs whitespace-nowrap"
                >
                  Consult AI Advisor
                </button>
              </div>
            </div>
          </div>

          {/* Price History Chart Section */}
          <div className="space-y-3 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-sm">Historical Price Trend (Last 6 Months)</h3>
                <p className="text-xs text-slate-400">Compare price curves across Amazon, Best Buy, and Walmart</p>
              </div>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={phone.priceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={['dataMin - 50', 'dataMax + 50']} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                    labelStyle={{ color: '#e2e8f0', fontWeight: 'bold' }}
                  />
                  <Line type="monotone" dataKey="amazonPrice" name="Amazon" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="bestBuyPrice" name="Best Buy" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="avgPrice" name="Average" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Store Price Matrix Table */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm">Verified Retailer Prices & Coupons</h3>
            <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/60">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-800/60 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Store</th>
                    <th className="py-3 px-4">Condition</th>
                    <th className="py-3 px-4">Shipping</th>
                    <th className="py-3 px-4">Promotions</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {phone.storePrices.map((store) => (
                    <tr key={store.storeId} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-white flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-cyan-400" />
                        <span>{store.storeName}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{store.condition}</td>
                      <td className="py-3.5 px-4">
                        {store.freeShipping ? (
                          <span className="text-emerald-400 font-semibold">Free Shipping</span>
                        ) : (
                          <span className="text-slate-400">Standard</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {store.couponCode ? (
                          <button
                            onClick={() => handleCopyCoupon(store.couponCode!)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[11px] hover:bg-purple-500/30 border border-purple-500/30"
                          >
                            {copiedCoupon === store.couponCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{store.couponCode}</span>
                          </button>
                        ) : store.tradeInBonus ? (
                          <span className="text-amber-300 font-semibold">${store.tradeInBonus} Trade-in Bonus</span>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-black text-white text-base">
                        {formatPrice(store.price, currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={store.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-colors"
                        >
                          <span>Go to Store</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Target Price Alert Setup */}
          <div className="p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/20 border border-amber-500/30 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              <div>
                <h4 className="font-bold text-white text-sm">Set Price Drop Notification</h4>
                <p className="text-xs text-slate-400">Receive an instant browser alert when {phone.name} drops below your target price.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2">
                <span className="text-xs text-slate-400">Target Price:</span>
                <span className="text-sm font-bold text-amber-400">$</span>
                <input
                  type="number"
                  value={targetAlertInput}
                  onChange={(e) => setTargetAlertInput(Number(e.target.value))}
                  className="w-24 bg-transparent text-white font-extrabold focus:outline-none"
                />
              </div>

              <button
                onClick={() => onSetAlert(phone, selectedVariant.storage, targetAlertInput)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-amber-500/20"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                <span>Create Alert</span>
              </button>
            </div>
          </div>

          {/* Key Specifications Grid */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm">Technical Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Processor</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.processor}</strong>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Display</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.screenSize}</strong>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Camera Setup</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.mainCamera}</strong>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Battery & Charging</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.battery} ({phone.specs.charging})</strong>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Operating System</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.os}</strong>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Weight & 5G</span>
                <strong className="text-slate-100 font-semibold">{phone.specs.weight} • 5G Supported</strong>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
