import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Clock, AlertTriangle, Lightbulb, RefreshCw, Smartphone } from 'lucide-react';
import { Currency, Phone, AIAdviceResponse } from '../types';
import { formatPrice } from '../lib/currency';

interface AIDealAdvisorProps {
  phones: Phone[];
  currency: Currency;
  initialPhone?: Phone | null;
  onSelectPhone: (phone: Phone) => void;
}

export const AIDealAdvisor: React.FC<AIDealAdvisorProps> = ({
  phones,
  currency,
  initialPhone,
  onSelectPhone,
}) => {
  const [selectedPhone, setSelectedPhone] = useState<Phone>(initialPhone || phones[0]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<AIAdviceResponse | null>(null);

  const fetchAdvice = async (phoneToAnalyze: Phone, question: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneName: phoneToAnalyze.name,
          currentPrice: phoneToAnalyze.currentLowestPrice,
          msrp: phoneToAnalyze.msrp,
          brand: phoneToAnalyze.brand,
          specs: phoneToAnalyze.specs,
          userQuestion: question,
        }),
      });

      if (!response.ok) throw new Error('AI request failed');

      const data = await response.json();
      setAdvice(data);
    } catch (error) {
      console.error('Error fetching AI advice:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = () => {
    if (selectedPhone) {
      fetchAdvice(selectedPhone, customQuestion);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900/60 via-indigo-900/40 to-slate-900 border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-48 h-48 text-purple-300" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
          <span>Powered by Gemini 3.6 Flash Intelligence</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          AI Phone Price & Deal Consultant
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Ask Gemini to evaluate current retailer prices, analyze market product lifecycles, predict upcoming price drops, and compare value scores.
        </p>
      </div>

      {/* Input Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
        <h3 className="font-bold text-white text-base">1. Choose a Smartphone to Analyze</h3>

        {/* Device Picker */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {phones.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPhone(p)}
              className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                selectedPhone?.id === p.id
                  ? 'bg-purple-600/20 border-purple-500 ring-1 ring-purple-400 text-white shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <img src={p.imageUrl} alt={p.name} className="w-10 h-10 object-contain" />
              <div className="overflow-hidden">
                <span className="font-bold text-xs block line-clamp-1">{p.name}</span>
                <span className="text-[11px] text-emerald-400 font-semibold">
                  {formatPrice(p.currentLowestPrice, currency)}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Custom Question / Prompt Input */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
            2. Ask Specific Question (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Is this phone worth buying over Galaxy S24 Ultra? Should I wait for Black Friday?"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Analyze Action CTA */}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-purple-200" />
              <span>Analyzing Market Trends & Deal Metrics with Gemini...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>Generate AI Deal Analysis</span>
            </>
          )}
        </button>
      </div>

      {/* AI Advice Output Display */}
      {advice && (
        <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl animate-fade-in">
          {/* Verdict Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
                  advice.verdict === 'Buy Now'
                    ? 'bg-emerald-600 shadow-lg shadow-emerald-600/30'
                    : advice.verdict === 'Wait'
                    ? 'bg-amber-600 shadow-lg shadow-amber-600/30'
                    : 'bg-purple-600 shadow-lg shadow-purple-600/30'
                }`}
              >
                {advice.verdict === 'Buy Now' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : advice.verdict === 'Wait' ? (
                  <Clock className="w-6 h-6" />
                ) : (
                  <Lightbulb className="w-6 h-6" />
                )}
              </div>

              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                  Gemini AI Verdict
                </span>
                <span className="text-2xl font-black text-white">{advice.verdict}</span>
              </div>
            </div>

            {/* Deal Rating Badge */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl px-5 py-3 text-center">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Deal Value Rating</span>
              <span className="text-2xl font-black text-amber-400">
                {advice.dealRating} <span className="text-xs text-slate-500">/ 10</span>
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Executive Summary</span>
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {advice.summary}
            </p>
          </div>

          {/* Market Reasons */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white">Market & Price Factor Analysis</h4>
            <ul className="space-y-2">
              {advice.reasons.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Forecast */}
          {advice.predictedNextPriceDrop && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-amber-400">
                <Clock className="w-4 h-4" />
                <span>Predicted Price Drop Forecast</span>
              </div>
              <p>{advice.predictedNextPriceDrop}</p>
            </div>
          )}

          {/* Recommended Competitor Alternatives */}
          {advice.recommendedAlternatives && advice.recommendedAlternatives.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-sm font-bold text-white">Suggested Competitor Alternatives</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {advice.recommendedAlternatives.map((alt, idx) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                    <div className="flex justify-between items-center font-bold text-white">
                      <span>{alt.name}</span>
                      <span className="text-cyan-400">{formatPrice(alt.price, currency)}</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{alt.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
