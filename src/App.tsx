import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { PhoneGrid } from './components/PhoneGrid';
import { PhoneDetailModal } from './components/PhoneDetailModal';
import { PriceAlertsModal } from './components/PriceAlertsModal';
import { CompareModal } from './components/CompareModal';
import { AIDealAdvisor } from './components/AIDealAdvisor';
import { DealScannerTab } from './components/DealScannerTab';
import { INITIAL_PHONES } from './data/mockPhones';
import { Currency, FilterState, Phone, PriceAlert } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'browse' | 'deals' | 'alerts' | 'compare' | 'ai-advisor'>('browse');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [phones, setPhones] = useState<Phone[]>(INITIAL_PHONES);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [comparedPhoneIds, setComparedPhoneIds] = useState<string[]>(['iphone-16-pro-max', 'samsung-s25-ultra']);
  const [selectedPhoneDetail, setSelectedPhoneDetail] = useState<Phone | null>(null);

  const [filters, setFilters] = useState<FilterState>({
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

  // Load phones from Express server
  const fetchPhones = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.brands.length > 0) params.append('brand', filters.brands.join(','));
      if (filters.dealTag) params.append('dealTag', filters.dealTag);
      if (filters.searchQuery) params.append('query', filters.searchQuery);
      if (filters.sortBy) params.append('sort', filters.sortBy);

      const res = await fetch(`/api/phones?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPhones(data);
      }
    } catch (err) {
      console.warn('Backend server fetch failed, using local phone dataset', err);
      setPhones(INITIAL_PHONES);
    }
  };

  // Load alerts from Express server
  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/alerts');
      if (res.ok) {
        const data = await res.json();
        setAlerts(data);
      }
    } catch (err) {
      console.warn('Backend alerts fetch failed', err);
    }
  };

  useEffect(() => {
    fetchPhones();
  }, [filters]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  // Filter client side as well for maxPrice and minDiscount
  const filteredPhones = phones.filter((p) => {
    if (p.currentLowestPrice > filters.maxPrice) return false;
    if (p.priceDropPercentage < filters.minDiscount) return false;
    return true;
  });

  // Handlers
  const handleToggleCompare = (phone: Phone) => {
    setComparedPhoneIds((prev) => {
      if (prev.includes(phone.id)) {
        return prev.filter((id) => id !== phone.id);
      }
      if (prev.length >= 3) {
        alert('You can compare up to 3 phones at once.');
        return prev;
      }
      return [...prev, phone.id];
    });
  };

  const handleCreateAlert = async (alertData: any) => {
    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alertData),
      });

      if (res.ok) {
        const newAlert = await res.json();
        setAlerts((prev) => [newAlert, ...prev]);
      }
    } catch (err) {
      console.error('Failed to create alert:', err);
    }
  };

  const handleDeleteAlert = async (id: string) => {
    try {
      await fetch(`/api/alerts/${id}`, { method: 'DELETE' });
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      console.error('Failed to delete alert:', err);
    }
  };

  const handleSetAlertFromModal = (phone: Phone, variantStr?: string, targetPriceNum?: number) => {
    handleCreateAlert({
      phoneId: phone.id,
      phoneName: phone.name,
      imageUrl: phone.imageUrl,
      variant: variantStr || phone.popularVariant,
      targetPrice: targetPriceNum || Math.round(phone.currentLowestPrice * 0.95),
      currentPrice: phone.currentLowestPrice,
      currency,
      email: 'user@example.com',
    });
    alert(`Price drop alert created for ${phone.name}!`);
  };

  const comparedPhones = phones.filter((p) => comparedPhoneIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currency={currency}
        setCurrency={setCurrency}
        searchQuery={filters.searchQuery}
        setSearchQuery={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
        activeAlertsCount={alerts.length}
        compareCount={comparedPhoneIds.length}
      />

      {/* Main Tab Switcher Content */}
      <main className="pb-16">
        {currentTab === 'browse' && (
          <>
            <HeroBanner
              phones={phones}
              currency={currency}
              onSelectPhone={(phone) => setSelectedPhoneDetail(phone)}
              onOpenAIAdvisor={() => setCurrentTab('ai-advisor')}
            />

            <PhoneGrid
              phones={filteredPhones}
              currency={currency}
              filters={filters}
              setFilters={setFilters}
              onSelectPhone={(phone) => setSelectedPhoneDetail(phone)}
              onSetAlert={(phone) => handleSetAlertFromModal(phone)}
              onToggleCompare={handleToggleCompare}
              comparedPhoneIds={comparedPhoneIds}
              onOpenAIAdvisor={() => setCurrentTab('ai-advisor')}
            />
          </>
        )}

        {currentTab === 'deals' && (
          <DealScannerTab
            phones={phones}
            currency={currency}
            onSelectPhone={(phone) => setSelectedPhoneDetail(phone)}
          />
        )}

        {currentTab === 'alerts' && (
          <PriceAlertsModal
            alerts={alerts}
            currency={currency}
            phones={phones}
            onDeleteAlert={handleDeleteAlert}
            onCreateAlert={handleCreateAlert}
          />
        )}

        {currentTab === 'compare' && (
          <CompareModal
            comparedPhones={comparedPhones}
            currency={currency}
            onRemoveFromCompare={(id) => setComparedPhoneIds((prev) => prev.filter((i) => i !== id))}
            onSelectPhone={(phone) => setSelectedPhoneDetail(phone)}
            onBackToBrowse={() => setCurrentTab('browse')}
          />
        )}

        {currentTab === 'ai-advisor' && (
          <AIDealAdvisor
            phones={phones}
            currency={currency}
            initialPhone={selectedPhoneDetail}
            onSelectPhone={(phone) => setSelectedPhoneDetail(phone)}
          />
        )}
      </main>

      {/* Phone Detail Modal */}
      <PhoneDetailModal
        phone={selectedPhoneDetail}
        onClose={() => setSelectedPhoneDetail(null)}
        currency={currency}
        onSetAlert={handleSetAlertFromModal}
        onOpenAIAdvisorWithPhone={(phone) => {
          setSelectedPhoneDetail(phone);
          setCurrentTab('ai-advisor');
        }}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-300">
            PhonePriceTracker — Real-time Smartphone Price Tracking & Deal Intelligence
          </p>
          <p className="text-slate-400">
            Scanning Amazon, Best Buy, Walmart, Apple, Samsung, and Google Official Stores hourly.
          </p>
        </div>
      </footer>
    </div>
  );
}
