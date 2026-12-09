'use client';

import Link from 'next/link';
import type { Scheme } from '../lib/types';
import { useLanguage } from '../context/LanguageContext';
import {
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Landmark,
} from 'lucide-react';

interface SchemeCardProps {
  scheme: Scheme;
}

export default function SchemeCard({ scheme }: SchemeCardProps) {
  const { language } = useLanguage();

  const isHi = language === 'hi';
  const primaryTitle = isHi ? scheme.titleHi : scheme.titleEn;
  const secondaryTitle = isHi ? scheme.titleEn : scheme.titleHi;
  const summary = isHi ? scheme.summaryHi : scheme.summaryEn;
  const benefits = isHi ? scheme.benefitsHi : scheme.benefitsEn;

  return (
    <div className="bg-white rounded-xl border border-civic-border shadow-xs hover:border-civic-green/50 hover:shadow-sm transition-all duration-150 flex flex-col justify-between group overflow-hidden">
      <div className="p-5 sm:p-6">
        {/* Top Badges & Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-civic-sage text-civic-forest border border-civic-border">
              {scheme.category}
            </span>
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-civic-ivory text-civic-muted border border-civic-border">
              {scheme.code}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-civic-forest">
            <Landmark className="w-3.5 h-3.5 text-civic-green" />
            <span>
              {scheme.level === 'CENTRAL'
                ? isHi
                  ? 'à¤•à¥‡à¤‚à¤¦à¥à¤°à¥€à¤¯ à¤¸à¤°à¤•à¤¾à¤°'
                  : 'Central Gov'
                : scheme.state || 'State'}
            </span>
          </div>
        </div>

        {/* Scheme Titles */}
        <Link href={`/schemes/${encodeURIComponent(scheme.code || scheme.id)}`}>
          <h3 className="text-base sm:text-lg font-bold text-civic-text group-hover:text-civic-forest transition-colors leading-snug mb-1">
            {primaryTitle}
          </h3>
        </Link>
        <p className="text-xs text-civic-muted mb-3 line-clamp-1 font-normal">
          {secondaryTitle}
        </p>

        {/* Short Summary */}
        <p className="text-xs sm:text-sm text-civic-text/90 line-clamp-2 mb-4 leading-relaxed font-normal">
          {summary}
        </p>

        {/* Key Benefits Highlight Box (Clean warm ivory surface, no gradient) */}
        {benefits && (
          <div className="bg-civic-ivory border border-civic-border rounded-lg p-3 mb-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-civic-forest flex items-center gap-1.5 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-civic-green" />
              <span>{isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤²à¤¾à¤­' : 'Verified Benefit'}</span>
            </div>
            <p className="text-xs text-civic-text font-medium line-clamp-2 leading-relaxed">
              {benefits}
            </p>
          </div>
        )}

        {/* Eligibility Criteria count */}
        {scheme.criteria && scheme.criteria.length > 0 && (
          <div className="text-xs text-civic-muted flex items-center gap-2 pt-1">
            <span className="font-medium text-civic-text flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-civic-green" />
              {scheme.criteria.length} {isHi ? 'à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¨à¤¿à¤¯à¤®' : 'Criteria Rules'}
            </span>
            <span>â€¢</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-civic-muted" />
              {isHi ? 'à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤—à¤œà¤Ÿ à¤¸à¥‡ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤' : 'Official Guidelines'}
            </span>
          </div>
        )}
      </div>

      {/* Card Actions Footer */}
      <div className="bg-civic-ivory/60 px-5 sm:px-6 py-3 border-t border-civic-border flex items-center justify-between text-xs">
        <a
          href={scheme.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-civic-muted hover:text-civic-forest flex items-center gap-1 font-medium transition"
        >
          <span>{isHi ? 'à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤ªà¥‹à¤°à¥à¤Ÿà¤²' : 'Official Portal'}</span>
          <ExternalLink className="w-3 h-3" />
        </a>

        <Link
          href={`/schemes/${encodeURIComponent(scheme.code || scheme.id)}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-civic-forest hover:bg-civic-green text-white font-semibold text-xs transition"
        >
          <span>{isHi ? 'à¤µà¤¿à¤µà¤°à¤£ à¤µ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾' : 'View Details'}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
