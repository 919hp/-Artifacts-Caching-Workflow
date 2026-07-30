import React from 'react';
import { Smartphone, Search, Bell, GitCompare, Sparkles, TrendingDown, DollarSign } from 'lucide-react';
import { Currency } from '../types';

interface NavbarProps {
  currentTab: 'browse' | 'deals' | 'alerts' | 'compare' | 'ai-advisor';
  setCurrentTab: (tab: 'browse' | 'deals' | 'alerts' | 'compare' | 'ai-advisor') => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeAlertsCount: number;
  compareCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
  activeAlertsCount,
  compareCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setCurrentTab('browse')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  PhonePriceTracker
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  LIVE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Smart price drops & retailer comparison</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search iPhone 16, Galaxy S25, Snapdragon, 120Hz..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800/80 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Selector */}
            <div className="relative flex items-center bg-slate-800/80 border border-slate-700/80 rounded-lg p-1 text-xs">
              <DollarSign className="w-3.5 h-3.5 text-slate-400 ml-1" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="bg-transparent text-slate-200 font-medium pl-1 pr-2 py-0.5 focus:outline-none cursor-pointer"
              >
                <option value="USD" className="bg-slate-900 text-white">USD ($)</option>
                <option value="EUR" className="bg-slate-900 text-white">EUR (€)</option>
                <option value="GBP" className="bg-slate-900 text-white">GBP (£)</option>
                <option value="INR" className="bg-slate-900 text-white">INR (₹)</option>
              </select>
            </div>

            {/* AI Advisor Button */}
            <button
              onClick={() => setCurrentTab('ai-advisor')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'ai-advisor'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/20 ring-1 ring-purple-400/30'
                  : 'bg-slate-800/90 text-purple-300 hover:bg-slate-800 hover:text-white border border-purple-500/30'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span className="hidden sm:inline">AI Deal Advisor</span>
            </button>

            {/* Compare Drawer */}
            <button
              onClick={() => setCurrentTab('compare')}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'compare'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/80'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Compare</span>
              {compareCount > 0 && (
                <span className="ml-1 bg-cyan-500 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Price Drop Alerts */}
            <button
              onClick={() => setCurrentTab('alerts')}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'alerts'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/80'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">My Alerts</span>
              {activeAlertsCount > 0 && (
                <span className="ml-1 bg-amber-400 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {activeAlertsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex items-center gap-2 py-2 overflow-x-auto border-t border-slate-800/60 text-xs no-scrollbar">
          <button
            onClick={() => setCurrentTab('browse')}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              currentTab === 'browse'
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Smartphones
          </button>
          <button
            onClick={() => setCurrentTab('deals')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              currentTab === 'deals'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
            Flash Price Drops
          </button>
          <button
            onClick={() => setCurrentTab('ai-advisor')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              currentTab === 'ai-advisor'
                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            AI Deal Advisor
          </button>
        </div>
      </div>
    </header>
  );
};
