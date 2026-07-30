import React, { useState } from 'react';
import { Bell, Trash2, Zap, ShieldCheck, Mail, CheckCircle2, Plus } from 'lucide-react';
import { Currency, PriceAlert, Phone } from '../types';
import { formatPrice } from '../lib/currency';

interface PriceAlertsModalProps {
  alerts: PriceAlert[];
  currency: Currency;
  phones: Phone[];
  onDeleteAlert: (id: string) => void;
  onCreateAlert: (alertData: any) => void;
}

export const PriceAlertsModal: React.FC<PriceAlertsModalProps> = ({
  alerts,
  currency,
  phones,
  onDeleteAlert,
  onCreateAlert,
}) => {
  const [selectedPhoneId, setSelectedPhoneId] = useState(phones[0]?.id || '');
  const [emailInput, setEmailInput] = useState('user@example.com');
  const [targetPriceInput, setTargetPriceInput] = useState(900);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = phones.find((p) => p.id === selectedPhoneId);
    if (!phone) return;

    onCreateAlert({
      phoneId: phone.id,
      phoneName: phone.name,
      imageUrl: phone.imageUrl,
      variant: phone.popularVariant,
      targetPrice: targetPriceInput,
      currentPrice: phone.currentLowestPrice,
      currency,
      email: emailInput,
    });

    setToastMessage(`Price alert set for ${phone.name} at ${formatPrice(targetPriceInput, currency)}!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-amber-950/50 via-slate-900 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
          <Bell className="w-3.5 h-3.5 text-amber-400" />
          <span>Automated Price Drop Alert Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          My Smartphone Target Price Alerts
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
          Set target prices for any smartphone variant. Our engine scans retailer inventories 24/7 and notifies you the instant a deal triggers.
        </p>
      </div>

      {/* Create New Alert Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>Create New Price Alert</span>
        </h3>

        <form onSubmit={handleAddAlert} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-4 space-y-1">
            <label className="text-xs font-semibold text-slate-400">Smartphone</label>
            <select
              value={selectedPhoneId}
              onChange={(e) => {
                setSelectedPhoneId(e.target.value);
                const p = phones.find((ph) => ph.id === e.target.value);
                if (p) setTargetPriceInput(Math.round(p.currentLowestPrice * 0.95));
              }}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              {phones.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({formatPrice(p.currentLowestPrice, currency)})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3 space-y-1">
            <label className="text-xs font-semibold text-slate-400">Target Alert Price ($)</label>
            <input
              type="number"
              value={targetPriceInput}
              onChange={(e) => setTargetPriceInput(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="sm:col-span-3 space-y-1">
            <label className="text-xs font-semibold text-slate-400">Notification Email</label>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1 shadow-md shadow-amber-500/20"
            >
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
              <span>Set Alert</span>
            </button>
          </div>
        </form>
      </div>

      {/* Active Alerts List */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-base">Active Price Drop Watchlist ({alerts.length})</h3>

        {alerts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {alert.imageUrl && (
                    <img src={alert.imageUrl} alt={alert.phoneName} className="w-12 h-12 object-contain" />
                  )}
                  <div>
                    <h4 className="font-bold text-white text-sm">{alert.phoneName}</h4>
                    <p className="text-xs text-slate-400">
                      Variant: {alert.variant} • Created on {alert.createdAt}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3 text-slate-500" />
                      <span>{alert.email}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-[11px] text-slate-400 block">Current vs Target</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-white">
                        {formatPrice(alert.currentPrice, currency)}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">/</span>
                      <span className="text-base font-black text-amber-400">
                        {formatPrice(alert.targetPrice, currency)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteAlert(alert.id)}
                    title="Delete Alert"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
            No price alerts created yet. Select a smartphone above to set your first alert.
          </div>
        )}
      </div>
    </div>
  );
};
