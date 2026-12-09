'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { fetchSchemes, fetchCategories } from '../../lib/api';
import type { Scheme } from '../../lib/types';
import SchemeCard from '../../components/SchemeCard';
import {
  Search,
  RotateCcw,
  Landmark,
  SlidersHorizontal,
} from 'lucide-react';

function SchemesContent() {
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const initialSearch = searchParams?.get('search') || '';
  const initialCategory = searchParams?.get('category') || 'All';

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedState, setSelectedState] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const indianStates = [
    'All India',
    'Uttar Pradesh',
    'Bihar',
    'Madhya Pradesh',
    'Rajasthan',
    'Maharashtra',
    'West Bengal',
    'Gujarat',
    'Karnataka',
    'Tamil Nadu',
    'Punjab',
    'Haryana',
  ];

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetchCategories();
        setCategories(['All', ...res.categories]);
      } catch (e) {
        console.warn('Could not load categories:', e);
      }
    }
    loadCategories();
  }, []);

  useEffect(() => {
    async function loadSchemes() {
      setIsLoading(true);
      try {
        const res = await fetchSchemes({
          search: search.trim() || undefined,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          state: selectedState && selectedState !== 'All India' ? selectedState : undefined,
        });
        setSchemes(res.schemes || []);
        setTotalCount(res.total || 0);
      } catch (err) {
        console.warn('Failed to load schemes:', err);
      } finally {
        setIsLoading(false);
      }
    }

    const timer = setTimeout(loadSchemes, 250);
    return () => clearTimeout(timer);
  }, [search, selectedCategory, selectedState]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedState('');
  };

  return (
    <div className="bg-civic-ivory min-h-screen py-8 sm:py-12 text-civic-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-civic-sage text-civic-forest border border-civic-border mb-2.5">
            <Landmark className="w-3.5 h-3.5 text-civic-green" />
            <span>{isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¡à¥‡à¤Ÿà¤¾à¤¬à¥‡à¤¸' : 'Verified Welfare Directory'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-civic-text tracking-tight">
            {isHi ? 'à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾ à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶à¤¿à¤•à¤¾' : 'Government Welfare Schemes Directory'}
          </h1>
          <p className="text-xs sm:text-sm text-civic-muted mt-1.5 max-w-2xl font-normal leading-relaxed">
            {isHi
              ? 'à¤•à¥‡à¤‚à¤¦à¥à¤° à¤à¤µà¤‚ à¤°à¤¾à¤œà¥à¤¯ à¤¸à¤°à¤•à¤¾à¤°à¥‹à¤‚ à¤•à¥€ à¤¸à¤­à¥€ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¤¾ à¤…à¤¨à¥à¤µà¥‡à¤·à¤£ à¤•à¤°à¥‡à¤‚à¥¤ à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¨à¤¿à¤¯à¤® à¤µ à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤ªà¥‹à¤°à¥à¤Ÿà¤²à¥¤'
              : 'Explore verified welfare schemes across sectors with deterministic criteria and official government application links.'}
          </p>
        </div>

        {/* Minimal Fintech Filter Bar */}
        <div className="bg-white rounded-xl border border-civic-border p-3.5 sm:p-4 mb-6 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input (5 Cols) */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-civic-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isHi
                    ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤–à¥‹à¤œà¥‡à¤‚ (à¤‰à¤¦à¤¾: à¤•à¤¿à¤¸à¤¾à¤¨, à¤†à¤µà¤¾à¤¸, à¤ªà¥‡à¤‚à¤¶à¤¨)...'
                    : 'Search by scheme name, code, or keyword...'
                }
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-civic-border text-xs sm:text-sm focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white transition"
              />
            </div>

            {/* Category Filter (4 Cols) */}
            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs sm:text-sm focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white text-civic-text font-medium transition"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All'
                      ? isHi
                        ? 'à¤¸à¤­à¥€ à¤¶à¥à¤°à¥‡à¤£à¤¿à¤¯à¤¾à¤‚ (All Categories)'
                        : 'All Categories'
                      : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* State Filter (2 Cols) */}
            <div className="md:col-span-2">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs sm:text-sm focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white text-civic-text font-medium transition"
              >
                <option value="">{isHi ? 'à¤¸à¤­à¥€ à¤°à¤¾à¤œà¥à¤¯' : 'All States'}</option>
                {indianStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Button (1 Col) */}
            <div className="md:col-span-1 flex items-center">
              <button
                onClick={resetFilters}
                title={isHi ? 'à¤«à¤¼à¤¿à¤²à¥à¤Ÿà¤° à¤¹à¤Ÿà¤¾à¤à¤‚' : 'Reset Filters'}
                className="w-full h-full min-h-[38px] px-2 py-2 border border-civic-border bg-civic-ivory hover:bg-civic-sage text-civic-text rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="md:hidden">{isHi ? 'à¤°à¥€à¤¸à¥‡à¤Ÿ' : 'Reset'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Counter and Active Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs text-civic-muted">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-civic-text">
              {isLoading ? (
                isHi ? 'à¤–à¥‹à¤œ à¤œà¤¾à¤°à¥€ à¤¹à¥ˆ...' : 'Searching...'
              ) : (
                isHi
                  ? `${totalCount} à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¹à¥ˆà¤‚`
                  : `Showing ${totalCount} verified schemes`
              )}
            </span>
            {(search || selectedCategory !== 'All' || selectedState) && (
              <span className="px-2 py-0.5 rounded-md bg-civic-sage text-civic-forest font-semibold">
                {isHi ? 'à¤«à¤¼à¤¿à¤²à¥à¤Ÿà¤° à¤²à¤¾à¤—à¥‚' : 'Filtered'}
              </span>
            )}
          </div>

          {(search || selectedCategory !== 'All' || selectedState) && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-civic-forest hover:underline cursor-pointer"
            >
              {isHi ? 'à¤¸à¤­à¥€ à¤«à¤¼à¤¿à¤²à¥à¤Ÿà¤° à¤¸à¤¾à¤«à¤¼ à¤•à¤°à¥‡à¤‚' : 'Clear all filters'}
            </button>
          )}
        </div>

        {/* Schemes Results Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-72 rounded-xl bg-white border border-civic-border animate-pulse p-5"
              />
            ))}
          </div>
        ) : schemes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-civic-border p-8 max-w-lg mx-auto">
            <SlidersHorizontal className="w-10 h-10 text-civic-muted mx-auto mb-3" />
            <h3 className="text-base font-bold text-civic-text mb-1">
              {isHi ? 'à¤•à¥‹à¤ˆ à¤¯à¥‹à¤œà¤¨à¤¾ à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€' : 'No matching schemes found'}
            </h3>
            <p className="text-xs text-civic-muted mb-4">
              {isHi
                ? 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤…à¤ªà¤¨à¥‡ à¤–à¥‹à¤œ à¤¶à¤¬à¥à¤¦à¥‹à¤‚ à¤¯à¤¾ à¤«à¤¼à¤¿à¤²à¥à¤Ÿà¤° à¤•à¥‹ à¤¬à¤¦à¤²à¤•à¤° à¤ªà¥à¤¨à¤ƒ à¤ªà¥à¤°à¤¯à¤¾à¤¸ à¤•à¤°à¥‡à¤‚à¥¤'
                : 'Try adjusting your search query, selecting another category, or clearing state filters.'}
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-civic-forest hover:bg-civic-green text-white font-semibold rounded-lg text-xs transition cursor-pointer"
            >
              {isHi ? 'à¤¸à¤­à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚ à¤¦à¥‡à¤–à¥‡à¤‚' : 'View all schemes'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {schemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SchemesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-civic-ivory p-8 text-center text-xs text-civic-muted">Loading...</div>}>
      <SchemesContent />
    </Suspense>
  );
}
