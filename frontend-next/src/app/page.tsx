'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { fetchSchemes, fetchCategories } from '../lib/api';
import type { Scheme } from '../lib/types';
import SchemeCard from '../components/SchemeCard';
import {
  Mic,
  Search,
  ArrowRight,
  ShieldCheck,
  Bot,
  Wheat,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Baby,
  Home,
  CheckCircle2,
  Landmark,
  Scale,
  Languages,
  FileText,
} from 'lucide-react';

export default function HomePage() {
  const { language, t } = useLanguage();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [featuredSchemes, setFeaturedSchemes] = useState<Scheme[]>([]);
  const [, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalSchemes, setTotalSchemes] = useState(0);

  const isHi = language === 'hi';

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [schemesRes, catsRes] = await Promise.all([
          fetchSchemes({ limit: 6 }),
          fetchCategories(),
        ]);
        setFeaturedSchemes(schemesRes.schemes || []);
        setTotalSchemes(schemesRes.total || 0);
        setCategories(catsRes.categories || []);
      } catch (err) {
        console.warn('Could not load schemes from API:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/schemes?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/schemes');
    }
  };

  const civicCategories = [
    {
      id: 'Agriculture',
      name: isHi ? 'à¤•à¥ƒà¤·à¤¿ à¤à¤µà¤‚ à¤•à¤¿à¤¸à¤¾à¤¨ à¤•à¤²à¥à¤¯à¤¾à¤£' : 'Agriculture',
      desc: isHi ? 'à¤•à¤¿à¤¸à¤¾à¤¨ à¤†à¤¯, à¤«à¤¸à¤² à¤¬à¥€à¤®à¤¾ à¤”à¤° à¤¸à¤¿à¤‚à¤šà¤¾à¤ˆ à¤…à¤¨à¥à¤¦à¤¾à¤¨' : 'Farmer income support, crop insurance & subsidies',
      icon: Wheat,
    },
    {
      id: 'Education',
      name: isHi ? 'à¤¶à¤¿à¤•à¥à¤·à¤¾ à¤à¤µà¤‚ à¤›à¤¾à¤¤à¥à¤°à¤µà¥ƒà¤¤à¥à¤¤à¤¿' : 'Education',
      desc: isHi ? 'à¤›à¤¾à¤¤à¥à¤°à¤µà¥ƒà¤¤à¥à¤¤à¤¿, à¤‰à¤šà¥à¤š à¤¶à¤¿à¤•à¥à¤·à¤¾ à¤¶à¥à¤²à¥à¤• à¤›à¥‚à¤Ÿ à¤”à¤° à¤«à¤¼à¥‡à¤²à¥‹à¤¶à¤¿à¤ª' : 'Pre/post-matric scholarships & fee concessions',
      icon: GraduationCap,
    },
    {
      id: 'Employment',
      name: isHi ? 'à¤°à¥‹à¤œà¤—à¤¾à¤° à¤à¤µà¤‚ à¤•à¥Œà¤¶à¤²' : 'Employment',
      desc: isHi ? 'à¤¯à¥à¤µà¤¾ à¤•à¥Œà¤¶à¤² à¤ªà¥à¤°à¤¶à¤¿à¤•à¥à¤·à¤£ à¤”à¤° à¤¸à¥à¤µà¤°à¥‹à¤œà¤—à¤¾à¤° à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚' : 'Skill development, apprenticeships & job loans',
      icon: Briefcase,
    },
    {
      id: 'Women & Child',
      name: isHi ? 'à¤®à¤¹à¤¿à¤²à¤¾ à¤à¤µà¤‚ à¤¬à¤¾à¤² à¤µà¤¿à¤•à¤¾à¤¸' : 'Women & Child',
      desc: isHi ? 'à¤®à¤¾à¤¤à¥ƒà¤¤à¥à¤µ à¤ªà¥‹à¤·à¤£, à¤¬à¤¾à¤²à¤¿à¤•à¤¾ à¤¸à¤®à¥ƒà¤¦à¥à¤§à¤¿ à¤µ à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾' : 'Maternity benefits, girl child savings & nutrition',
      icon: Baby,
    },
    {
      id: 'Housing',
      name: isHi ? 'à¤†à¤µà¤¾à¤¸ à¤à¤µà¤‚ à¤¶à¤¹à¤°à¥€ à¤µà¤¿à¤•à¤¾à¤¸' : 'Housing',
      desc: isHi ? 'à¤ªà¤•à¥à¤•à¥‡ à¤®à¤•à¤¾à¤¨ à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£ à¤µ à¤—à¥à¤°à¤¾à¤®à¥€à¤£ à¤†à¤µà¤¾à¤¸ à¤…à¤¨à¥à¤¦à¤¾à¤¨' : 'Pucca housing grants for rural & urban families',
      icon: Home,
    },
    {
      id: 'Healthcare',
      name: isHi ? 'à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ à¤à¤µà¤‚ à¤šà¤¿à¤•à¤¿à¤¤à¥à¤¸à¤¾' : 'Healthcare',
      desc: isHi ? 'à¤¨à¤¿à¤ƒà¤¶à¥à¤²à¥à¤• à¤šà¤¿à¤•à¤¿à¤¤à¥à¤¸à¤¾ à¤¬à¥€à¤®à¤¾ à¤”à¤° à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤•à¤¾à¤°à¥à¤¡' : 'Universal medical coverage & cashless treatment',
      icon: HeartPulse,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-civic-ivory text-civic-text">
      {/* Editorial Civic Hero */}
      <section className="border-b border-civic-border py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-civic-sage border border-civic-border text-civic-forest text-xs font-semibold mb-6">
            <Landmark className="w-3.5 h-3.5 text-civic-green" />
            <span>
              {isHi
                ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¡à¥‡à¤Ÿà¤¾à¤¬à¥‡à¤¸ â€¢ à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¥à¤°à¥‹à¤¤à¥‹à¤‚ à¤¸à¥‡ à¤¸à¤‚à¤°à¥‡à¤–à¤¿à¤¤'
                : 'National Citizen Welfare Platform â€¢ Grounded in Official Portals'}
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-civic-text tracking-tight leading-tight mb-4">
            {isHi
              ? 'à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¥€ à¤¸à¤¹à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€, à¤…à¤¬ à¤”à¤° à¤­à¥€ à¤†à¤¸à¤¾à¤¨à¥¤'
              : 'Government schemes made easier to find.'}
          </h1>

          <p className="text-base sm:text-lg text-civic-muted max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            {isHi
              ? 'à¤…à¤ªà¤¨à¥€ à¤ªà¥à¤°à¥‹à¤«à¤¾à¤‡à¤², à¤†à¤µà¤¶à¥à¤¯à¤•à¤¤à¤¾ à¤”à¤° à¤°à¤¾à¤œà¥à¤¯ à¤•à¥‡ à¤…à¤¨à¥à¤¸à¤¾à¤° à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¤¾ à¤ªà¤¤à¤¾ à¤²à¤—à¤¾à¤à¤‚à¥¤ à¤¨à¤¿à¤·à¥à¤ªà¤•à¥à¤· à¤¨à¤¿à¤¯à¤®, à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤”à¤° à¤¸à¥€à¤§à¥‡ à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤†à¤µà¥‡à¤¦à¤¨ à¤²à¤¿à¤‚à¤•à¥¤'
              : 'Discover verified benefits tailored to your profile, needs, and state. Evaluated with transparent eligibility criteria grounded in official government gazettes.'}
          </p>

          {/* Primary Search Container (Minimal Fintech style) */}
          <div className="max-w-2xl mx-auto bg-white rounded-xl border border-civic-border p-2.5 sm:p-3 shadow-xs mb-6">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-civic-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isHi
                      ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¤¾ à¤¨à¤¾à¤®, à¤…à¤ªà¤¨à¥€ à¤¶à¥à¤°à¥‡à¤£à¥€ à¤¯à¤¾ à¤œà¤¼à¤°à¥‚à¤°à¤¤ à¤²à¤¿à¤–à¥‡à¤‚...'
                      : 'Search by scheme name, category, or need...'
                  }
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-civic-border bg-civic-ivory/40 text-civic-text placeholder:text-civic-muted focus:outline-none focus:border-civic-forest focus:bg-white text-sm transition"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-5 py-2.5 bg-civic-forest hover:bg-civic-green text-white font-semibold rounded-lg text-sm transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Search className="w-4 h-4" />
                  <span>{isHi ? 'à¤–à¥‹à¤œà¥‡à¤‚' : 'Search'}</span>
                </button>

                {/* Direct Voice Assistant Option */}
                <Link
                  href="/assistant"
                  className="px-3.5 py-2.5 bg-civic-sage hover:bg-[#dce8dc] text-civic-forest border border-civic-border rounded-lg text-sm font-semibold transition flex items-center gap-1.5"
                  title={isHi ? 'à¤†à¤µà¤¾à¤œ à¤¸à¥‡ à¤ªà¥‚à¤›à¥‡à¤‚' : 'Ask with Voice'}
                >
                  <Mic className="w-4 h-4 text-civic-saffron" />
                  <span className="hidden sm:inline">
                    {isHi ? 'à¤¬à¥‹à¤²à¤•à¤° à¤ªà¥‚à¤›à¥‡à¤‚' : 'Voice'}
                  </span>
                </Link>
              </div>
            </form>

            {/* Quick Filter Chips */}
            <div className="mt-2.5 pt-2.5 border-t border-civic-border flex flex-wrap items-center justify-center gap-1.5 text-xs text-civic-muted">
              <span className="font-medium text-civic-text mr-1">
                {isHi ? 'à¤²à¥‹à¤•à¤ªà¥à¤°à¤¿à¤¯ à¤–à¥‹à¤œà¥‡à¤‚:' : 'Quick shortcuts:'}
              </span>
              <Link
                href="/schemes?category=Agriculture"
                className="px-2.5 py-0.5 rounded-md bg-civic-ivory hover:bg-civic-sage text-civic-text border border-civic-border transition"
              >
                {isHi ? 'à¤•à¤¿à¤¸à¤¾à¤¨ (Agriculture)' : 'Farmers'}
              </Link>
              <Link
                href="/schemes?category=Education"
                className="px-2.5 py-0.5 rounded-md bg-civic-ivory hover:bg-civic-sage text-civic-text border border-civic-border transition"
              >
                {isHi ? 'à¤µà¤¿à¤¦à¥à¤¯à¤¾à¤°à¥à¤¥à¥€ (Students)' : 'Students'}
              </Link>
              <Link
                href="/schemes?category=Healthcare"
                className="px-2.5 py-0.5 rounded-md bg-civic-ivory hover:bg-civic-sage text-civic-text border border-civic-border transition"
              >
                {isHi ? 'à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ (Healthcare)' : 'Healthcare'}
              </Link>
              <Link
                href="/schemes?category=Women%20%26%20Child"
                className="px-2.5 py-0.5 rounded-md bg-civic-ivory hover:bg-civic-sage text-civic-text border border-civic-border transition"
              >
                {isHi ? 'à¤®à¤¹à¤¿à¤²à¤¾à¤à¤‚ (Women)' : 'Women'}
              </Link>
            </div>
          </div>

          {/* Civic Trust Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-left pt-4">
            <div className="bg-white p-3 rounded-lg border border-civic-border shadow-xs">
              <div className="flex items-center gap-1.5 text-civic-forest font-semibold text-xs mb-0.5">
                <Scale className="w-3.5 h-3.5 text-civic-green" />
                <span>{isHi ? 'à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¨à¤¿à¤¯à¤®' : 'Deterministic Rules'}</span>
              </div>
              <p className="text-[11px] text-civic-muted leading-tight">
                {isHi ? 'à¤¤à¤¾à¤°à¥à¤•à¤¿à¤• à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤®à¤¿à¤²à¤¾à¤¨' : 'Zero hallucination logic'}
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-civic-border shadow-xs">
              <div className="flex items-center gap-1.5 text-civic-forest font-semibold text-xs mb-0.5">
                <Landmark className="w-3.5 h-3.5 text-civic-green" />
                <span>{isHi ? 'à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¥à¤°à¥‹à¤¤' : 'Official Sources'}</span>
              </div>
              <p className="text-[11px] text-civic-muted leading-tight">
                {isHi ? 'myScheme à¤¸à¥‡ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤' : 'myScheme & Gazettes'}
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-civic-border shadow-xs">
              <div className="flex items-center gap-1.5 text-civic-forest font-semibold text-xs mb-0.5">
                <Languages className="w-3.5 h-3.5 text-civic-green" />
                <span>{isHi ? 'à¤¦à¥à¤µà¤¿à¤­à¤¾à¤·à¥€ à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾' : 'Bilingual Support'}</span>
              </div>
              <p className="text-[11px] text-civic-muted leading-tight">
                {isHi ? 'à¤¹à¤¿à¤‚à¤¦à¥€ à¤à¤µà¤‚ à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¥€' : 'Hindi & English'}
              </p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-civic-border shadow-xs">
              <div className="flex items-center gap-1.5 text-civic-forest font-semibold text-xs mb-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-civic-green" />
                <span>{isHi ? 'à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤—à¥‹à¤ªà¤¨à¥€à¤¯à¤¤à¤¾' : 'Privacy First'}</span>
              </div>
              <p className="text-[11px] text-civic-muted leading-tight">
                {isHi ? 'à¤¸à¥à¤°à¤•à¥à¤·à¤¿à¤¤ à¤µ à¤¨à¤¿à¤ƒà¤¶à¥à¤²à¥à¤•' : 'No tracking or data sales'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Shortcuts Section */}
      <section className="py-14 bg-white border-b border-civic-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-civic-forest mb-1">
                {isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤¶à¥à¤°à¥‡à¤£à¤¿à¤¯à¤¾à¤‚' : 'Category Shortcuts'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-civic-text tracking-tight">
                {isHi ? 'à¤…à¤ªà¤¨à¥€ à¤†à¤µà¤¶à¥à¤¯à¤•à¤¤à¤¾à¤¨à¥à¤¸à¤¾à¤° à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚ à¤–à¥‹à¤œà¥‡à¤‚' : 'Browse by Public Welfare Sector'}
              </h2>
            </div>
            <Link
              href="/schemes"
              className="inline-flex items-center gap-1 text-sm font-semibold text-civic-forest hover:text-civic-green transition"
            >
              <span>{t('viewAllSchemes')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {civicCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.id}
                  href={`/schemes?category=${encodeURIComponent(cat.id)}`}
                  className="p-5 rounded-xl border border-civic-border bg-white hover:bg-civic-ivory hover:border-civic-green/40 transition group flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-civic-sage text-civic-forest flex items-center justify-center shrink-0 group-hover:bg-civic-forest group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-civic-text group-hover:text-civic-forest text-base mb-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-civic-muted leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured / Popular Schemes */}
      <section className="py-14 bg-civic-ivory border-b border-civic-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-civic-forest mb-1">
                {isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚' : 'Featured Schemes'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-civic-text tracking-tight">
                {isHi ? 'à¤ªà¥à¤°à¤®à¥à¤– à¤•à¤²à¥à¤¯à¤¾à¤£à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚' : 'Popular Central & State Schemes'}
              </h2>
            </div>
            <Link
              href="/schemes"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-civic-border text-civic-text text-xs font-semibold hover:border-civic-forest transition"
            >
              <span>{t('viewAllSchemes')}</span>
              <span className="px-1.5 py-0.5 rounded bg-civic-sage text-civic-forest font-bold">
                {totalSchemes}
              </span>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-xl bg-white border border-civic-border animate-pulse p-5"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredSchemes.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Three-step How It Works Section */}
      <section className="py-16 bg-white border-b border-civic-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-civic-forest mb-1">
              {isHi ? 'à¤ªà¥à¤°à¤•à¥à¤°à¤¿à¤¯à¤¾' : 'How It Works'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-civic-text tracking-tight mb-2">
              {t('howItWorksTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-civic-muted leading-relaxed">
              {isHi
                ? 'à¤¸à¤°à¤², à¤¨à¤¿à¤·à¥à¤ªà¤•à¥à¤· à¤µ à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ 3 à¤šà¤°à¤£à¥‹à¤‚ à¤®à¥‡à¤‚ à¤…à¤ªà¤¨à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚ à¤–à¥‹à¤œà¥‡à¤‚à¥¤'
                : 'A transparent 3-step workflow ensuring accurate welfare discovery.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-civic-ivory border border-civic-border">
              <div className="w-8 h-8 rounded-lg bg-civic-forest text-white flex items-center justify-center font-bold text-sm mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-civic-text mb-2">{t('step1Title')}</h3>
              <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
                {t('step1Desc')}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-civic-ivory border border-civic-border">
              <div className="w-8 h-8 rounded-lg bg-civic-forest text-white flex items-center justify-center font-bold text-sm mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-civic-text mb-2">{t('step2Title')}</h3>
              <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
                {t('step2Desc')}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-civic-ivory border border-civic-border">
              <div className="w-8 h-8 rounded-lg bg-civic-forest text-white flex items-center justify-center font-bold text-sm mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-civic-text mb-2">{t('step3Title')}</h3>
              <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
                {t('step3Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust, Data Verification & Language Support Section */}
      <section className="py-14 bg-civic-ivory border-b border-civic-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-civic-forest">
                <FileText className="w-3.5 h-3.5 text-civic-green" />
                <span>{isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤•à¤¤à¤¾ à¤à¤µà¤‚ à¤¸à¥à¤°à¥‹à¤¤' : 'Data Integrity & Official Sources'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-civic-text tracking-tight">
                {isHi
                  ? 'à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤ªà¥‹à¤°à¥à¤Ÿà¤² à¤à¤µà¤‚ à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨'
                  : 'Grounded in Official Portals & Deterministic Rules'}
              </h2>
              <p className="text-xs sm:text-sm text-civic-muted leading-relaxed">
                {isHi
                  ? 'à¤¯à¥‹à¤œà¤¨à¤¾à¤®à¤¿à¤¤à¥à¤° à¤•à¥‡à¤µà¤² à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤—à¤œà¤Ÿ, myScheme.gov.in à¤à¤µà¤‚ à¤­à¤¾à¤°à¤¤ à¤¸à¤°à¤•à¤¾à¤° à¤•à¥‡ à¤®à¤‚à¤¤à¥à¤°à¤¾à¤²à¤¯à¥‹à¤‚ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤ªà¥à¤°à¤•à¤¾à¤¶à¤¿à¤¤ à¤¨à¤¿à¤¯à¤®à¥‹à¤‚ à¤ªà¤° à¤•à¤¾à¤® à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆà¥¤ à¤¹à¤® à¤•à¤¿à¤¸à¥€ à¤­à¥€ à¤…à¤¨à¥à¤®à¤¾à¤¨ à¤¯à¤¾ à¤®à¤¤à¤¿à¤­à¥à¤°à¤® à¤ªà¤° à¤†à¤§à¤¾à¤°à¤¿à¤¤ à¤¸à¤²à¤¾à¤¹ à¤¨à¤¹à¥€à¤‚ à¤¦à¥‡à¤¤à¥‡à¥¤'
                  : 'YojanaMitra relies strictly on verified criteria published in official ministry portals and gazette notifications. Our deterministic rule engine evaluates eligibility without hallucination.'}
              </p>

              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-civic-green" />
                  <span className="font-medium text-civic-text">
                    {isHi ? 'à¤¦à¥à¤µà¤¿à¤­à¤¾à¤·à¥€ à¤¸à¤®à¤°à¥à¤¥à¤¨ (à¤¹à¤¿à¤‚à¤¦à¥€ à¤”à¤° à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¥€)' : 'Native Bilingual Interface (Hindi & English)'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-civic-green" />
                  <span className="font-medium text-civic-text">
                    {isHi ? 'à¤ªà¥à¤°à¤¤à¥à¤¯à¥‡à¤• à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤®à¥‚à¤² à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤†à¤µà¥‡à¤¦à¤¨ à¤²à¤¿à¤‚à¤•' : 'Direct official application links for all schemes'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-civic-green" />
                  <span className="font-medium text-civic-text">
                    {isHi ? 'à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤¡à¤¿à¤œà¤¿à¤Ÿà¤² à¤¸à¥‡à¤µà¤¾ â€¢ à¤•à¥‹à¤ˆ à¤¶à¥à¤²à¥à¤• à¤¨à¤¹à¥€à¤‚' : 'Public Digital Good â€¢ 100% Free Information Service'}
                  </span>
                </div>
              </div>
            </div>

            {/* Civic Callout Card */}
            <div className="bg-civic-forest text-white rounded-2xl p-7 sm:p-9 border border-civic-green shadow-sm">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-civic-saffron mb-3">
                <Bot className="w-4 h-4 text-civic-saffron" />
                <span>{isHi ? 'à¤à¤†à¤ˆ à¤à¤µà¤‚ à¤µà¥‰à¤‡à¤¸ à¤¸à¤¹à¤¾à¤¯à¤•' : 'Interactive Assistant'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 text-white">
                {isHi
                  ? 'à¤¬à¥‹à¤²à¤•à¤° à¤¯à¤¾ à¤²à¤¿à¤–à¤•à¤° à¤…à¤ªà¤¨à¥€ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¤à¥à¤°à¤‚à¤¤ à¤œà¤¾à¤‚à¤šà¥‡à¤‚'
                  : 'Ask in plain language with voice or text.'}
              </h3>
              <p className="text-xs sm:text-sm text-civic-sage/80 mb-6 leading-relaxed">
                {isHi
                  ? 'à¤…à¤ªà¤¨à¥€ à¤‰à¤®à¥à¤°, à¤†à¤¯ à¤”à¤° à¤†à¤µà¤¶à¥à¤¯à¤•à¤¤à¤¾ à¤¬à¤¤à¤¾à¤à¤‚à¥¤ à¤¹à¤®à¤¾à¤°à¤¾ à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨ à¤¤à¥à¤°à¤‚à¤¤ à¤†à¤ªà¤•à¥‹ à¤¯à¥‹à¤—à¥à¤¯ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¥€ à¤¸à¥‚à¤šà¥€ à¤¦à¥‡à¤—à¤¾à¥¤'
                  : 'Speak naturally in Hindi or English to discover which welfare benefits your family qualifies for.'}
              </p>

              <Link
                href="/assistant"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-civic-ivory text-civic-forest font-semibold text-sm transition shadow-xs"
              >
                <span>{isHi ? 'à¤¸à¤¹à¤¾à¤¯à¤• à¤ªà¥à¤°à¤¾à¤°à¤‚à¤­ à¤•à¤°à¥‡à¤‚' : 'Open Scheme Assistant'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
