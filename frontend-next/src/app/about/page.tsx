'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { fetchHealth } from '../../lib/api';
import type { HealthStatus } from '../../lib/types';
import {
  ShieldCheck,
  Server,
  Cpu,
  Database,
  ExternalLink,
  Code2,
  CheckCircle2,
  Activity,
  Layers,
  Landmark,
} from 'lucide-react';

export default function AboutPage() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    async function checkSystemHealth() {
      try {
        const res = await fetchHealth();
        setHealth(res);
      } catch (e) {
        console.warn('System health check failed:', e);
      }
    }
    checkSystemHealth();
  }, []);

  return (
    <div className="bg-civic-ivory min-h-screen py-10 sm:py-16 text-civic-text">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-civic-sage text-civic-forest border border-civic-border mb-2.5">
            <Landmark className="w-3.5 h-3.5 text-civic-green" />
            <span>{isHi ? 'à¤ªà¤°à¤¿à¤¯à¥‹à¤œà¤¨à¤¾ à¤ªà¤°à¤¿à¤šà¤¯ à¤à¤µà¤‚ à¤µà¤¾à¤¸à¥à¤¤à¥à¤•à¤²à¤¾' : 'Project Architecture & Standards'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-civic-text tracking-tight mb-3">
            {isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾à¤®à¤¿à¤¤à¥à¤°: à¤­à¤¾à¤°à¤¤ à¤•à¥‡ à¤²à¤¿à¤ à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤•à¤²à¥à¤¯à¤¾à¤£ à¤®à¤‚à¤š' : 'About YojanaMitra'}
          </h1>
          <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
            {isHi
              ? 'à¤¬à¥€.à¤Ÿà¥‡à¤• à¤•à¤‚à¤ªà¥à¤¯à¥‚à¤Ÿà¤° à¤¸à¤¾à¤‡à¤‚à¤¸ à¤à¤‚à¤¡ à¤‡à¤‚à¤œà¥€à¤¨à¤¿à¤¯à¤°à¤¿à¤‚à¤— (CSE) à¤•à¥ˆà¤ªà¤¸à¥à¤Ÿà¥‹à¤¨ à¤ªà¥à¤°à¥‹à¤œà¥‡à¤•à¥à¤Ÿ à¤•à¥‡ à¤°à¥‚à¤ª à¤®à¥‡à¤‚ à¤¨à¤¿à¤°à¥à¤®à¤¿à¤¤à¥¤ à¤‡à¤¸à¤•à¤¾ à¤‰à¤¦à¥à¤¦à¥‡à¤¶à¥à¤¯ à¤­à¤¾à¤°à¤¤ à¤•à¥‡ à¤ªà¥à¤°à¤¤à¥à¤¯à¥‡à¤• à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¤à¤• à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤•à¤²à¥à¤¯à¤¾à¤£à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¥€ à¤¸à¤Ÿà¥€à¤• à¤µ à¤¨à¤¿à¤·à¥à¤ªà¤•à¥à¤· à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤ªà¤¹à¥à¤‚à¤šà¤¾à¤¨à¤¾ à¤¹à¥ˆà¥¤'
              : 'Built as a B.Tech Computer Science & Engineering capstone project. Designed to bridge the digital divide in Indian public welfare access through voice, natural language understanding, and grounded deterministic rule matching.'}
          </p>
        </div>

        {/* Live System Health Badge (Minimal Fintech card) */}
        {health && (
          <div className="bg-white rounded-xl border border-civic-border p-5 mb-8 shadow-xs">
            <div className="flex items-center justify-between mb-4 border-b border-civic-border pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-civic-text flex items-center gap-2">
                <Activity className="w-4 h-4 text-civic-green" />
                <span>{isHi ? 'à¤²à¤¾à¤‡à¤µ à¤¸à¤¿à¤¸à¥à¤Ÿà¤® à¤¸à¥à¤¥à¤¿à¤¤à¤¿' : 'Live System Health & Services'}</span>
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-civic-sage text-civic-forest border border-civic-border">
                API {health.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-civic-ivory rounded-lg p-3.5 border border-civic-border">
                <div className="font-bold text-civic-text flex items-center gap-1.5 mb-1">
                  <Server className="w-3.5 h-3.5 text-civic-muted" />
                  <span>Express API Server</span>
                </div>
                <div className="text-civic-muted font-mono text-[11px]">Uptime: {health.uptimeSeconds}s</div>
              </div>

              <div className="bg-civic-ivory rounded-lg p-3.5 border border-civic-border">
                <div className="font-bold text-civic-text flex items-center gap-1.5 mb-1">
                  <Database className="w-3.5 h-3.5 text-civic-muted" />
                  <span>PostgreSQL (Prisma)</span>
                </div>
                <div className={health.database.connected ? 'text-[#1B6A47] font-semibold text-[11px]' : 'text-[#9E6714] font-semibold text-[11px]'}>
                  {health.database.connected ? 'Connected' : 'Offline (Verified Cache Active)'}
                </div>
              </div>

              <div className="bg-civic-ivory rounded-lg p-3.5 border border-civic-border">
                <div className="font-bold text-civic-text flex items-center gap-1.5 mb-1">
                  <Cpu className="w-3.5 h-3.5 text-civic-muted" />
                  <span>Google Gemini AI</span>
                </div>
                <div className={health.ai.configured ? 'text-[#1B6A47] font-semibold text-[11px]' : 'text-[#9E6714] font-semibold text-[11px]'}>
                  {health.ai.configured ? `Configured (${health.ai.model})` : 'Offline Mode (Deterministic)'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold text-civic-text mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-civic-green" />
              <span>{isHi ? '1. à¤¶à¥‚à¤¨à¥à¤¯ à¤®à¤¤à¤¿à¤­à¥à¤°à¤® à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨' : '1. Deterministic Rule Engine'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
              {isHi
                ? 'à¤à¤²à¤à¤²à¤à¤® à¤•à¤­à¥€ à¤­à¥€ à¤…à¤‚à¤¤à¤¿à¤® à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤•à¤¾ à¤¨à¤¿à¤°à¥à¤£à¤¯ à¤¨à¤¹à¥€à¤‚ à¤²à¥‡à¤¤à¤¾à¥¤ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤•à¤¾ à¤®à¥‚à¤²à¥à¤¯à¤¾à¤‚à¤•à¤¨ à¤à¤• à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤•à¤¿à¤¯à¤¾ à¤œà¤¾à¤¤à¤¾ à¤¹à¥ˆ à¤œà¤¿à¤¸à¤®à¥‡à¤‚ eq, neq, gte, gt, lte, lt, in, exists à¤‘à¤ªà¤°à¥‡à¤Ÿà¤°à¥à¤¸ à¤•à¤¾ à¤‰à¤ªà¤¯à¥‹à¤— à¤¹à¥‹à¤¤à¤¾ à¤¹à¥ˆà¥¤'
                : 'The LLM never makes the final eligibility determination. All decisions are evaluated deterministically using rigorous rule operations (eq, neq, gte, lte, in, exists). Unknown attributes never count as eligible.'}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold text-civic-text mb-2 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-civic-green" />
              <span>{isHi ? '2. à¤•à¥‡à¤µà¤² à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¸à¥à¤°à¥‹à¤¤' : '2. Verified Government Sources'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
              {isHi
                ? 'à¤¸à¤­à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤à¤‚ à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¥à¤°à¥‹à¤¤à¥‹à¤‚ (myScheme, india.gov.in, data.gov.in) à¤”à¤° à¤¸à¤‚à¤¬à¤‚à¤§à¤¿à¤¤ à¤®à¤‚à¤¤à¥à¤°à¤¾à¤²à¤¯à¥‹à¤‚ à¤•à¥‡ à¤°à¤¾à¤œà¤ªà¤¤à¥à¤°à¥‹à¤‚ à¤¸à¥‡ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤•à¥€ à¤œà¤¾à¤¤à¥€ à¤¹à¥ˆà¤‚à¥¤ à¤¬à¤¿à¤¨à¤¾ à¤…à¤¨à¥à¤®à¤¤à¤¿ à¤•à¥‡ à¤•à¥‹à¤ˆ à¤…à¤¨à¤§à¤¿à¤•à¥ƒà¤¤ à¤µà¥‡à¤¬ à¤¸à¥à¤•à¥à¤°à¥ˆà¤ªà¤¿à¤‚à¤— à¤¨à¤¹à¥€à¤‚ à¤•à¥€ à¤œà¤¾à¤¤à¥€à¥¤'
                : 'All scheme records are curated and verified against official portals (myScheme.gov.in, National Portal of India, OGD Platform India). Unauthorized web scraping is strictly disallowed.'}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold text-civic-text mb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-civic-green" />
              <span>{isHi ? '3. à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• @google/genai à¤à¤¸à¤¡à¥€à¤•à¥‡' : '3. Official @google/genai SDK'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
              {isHi
                ? 'à¤¨à¤µà¥€à¤¨à¤¤à¤® à¤œà¥‡à¤®à¤¿à¤¨à¥€ 2.5 à¤«à¥à¤²à¥ˆà¤¶ à¤®à¥‰à¤¡à¤² à¤•à¤¾ à¤‰à¤ªà¤¯à¥‹à¤— à¤•à¥‡à¤µà¤² à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤­à¤¾à¤·à¤¾ à¤•à¥‹ à¤¸à¤®à¤à¤¨à¥‡ à¤”à¤° à¤ªà¥à¤·à¥à¤Ÿ à¤µà¥à¤¯à¤¾à¤–à¥à¤¯à¤¾ à¤¤à¥ˆà¤¯à¤¾à¤° à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤•à¤¿à¤¯à¤¾ à¤œà¤¾à¤¤à¤¾ à¤¹à¥ˆà¥¤'
                : 'Google Gemini 2.5 Flash is integrated via the official @google/genai SDK solely for bilingual extraction of stated citizen facts and for generating empathetic explanations grounded in rule verdicts.'}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold text-civic-text mb-2 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-civic-green" />
              <span>{isHi ? '4. à¤†à¤§à¥à¤¨à¤¿à¤• à¤µà¤¾à¤¸à¥à¤¤à¥à¤•à¤²à¤¾' : '4. Modern Scalable Stack'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-civic-muted leading-relaxed font-normal">
              {isHi
                ? 'à¤°à¤¿à¤à¤•à¥à¤Ÿ à¤à¤¸à¤ªà¥€à¤ (à¤Ÿà¤¾à¤‡à¤ªà¤¸à¥à¤•à¥à¤°à¤¿à¤ªà¥à¤Ÿ, à¤Ÿà¥‡à¤²à¤µà¤¿à¤‚à¤¡ à¤¸à¥€à¤à¤¸à¤à¤¸), à¤¨à¥‹à¤¡.à¤œà¥‡à¤à¤¸ à¤à¤•à¥à¤¸à¤ªà¥à¤°à¥‡à¤¸ à¤¬à¥ˆà¤•à¤à¤‚à¤¡, à¤”à¤° à¤ªà¥‹à¤¸à¥à¤Ÿà¤—à¥à¤°à¥‡à¤à¤¸à¤•à¥à¤¯à¥‚à¤à¤² à¤ªà¥à¤°à¤¿à¤œà¥à¤®à¤¾ à¤“à¤†à¤°à¤à¤® à¤•à¥‡ à¤¸à¤¾à¤¥ à¤¨à¤¿à¤°à¥à¤®à¤¿à¤¤à¥¤'
                : 'React SPA and Next.js App Router frontends with TypeScript & Tailwind CSS; decoupled Node.js Express REST API, PostgreSQL with Prisma ORM, and automated Node test suites on the backend.'}
            </p>
          </div>
        </div>

        {/* Official Data Sources References */}
        <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
          <h2 className="text-base font-bold text-civic-text mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-civic-green" />
            <span>{isHi ? 'à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¤‚à¤¦à¤°à¥à¤­ à¤à¤µà¤‚ à¤®à¤¾à¤¨à¥à¤¯à¤¤à¤¾ à¤ªà¥à¤°à¤¾à¤ªà¥à¤¤ à¤ªà¥‹à¤°à¥à¤Ÿà¤²' : 'Official Portals & Verification Citations'}</span>
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-civic-muted">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-civic-green shrink-0" />
              <a
                href="https://www.myscheme.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-civic-forest font-semibold hover:underline"
              >
                myScheme Portal (Government of India)
              </a>
              <span className="text-civic-muted">â€¢ National Public Services Platform</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-civic-green shrink-0" />
              <a
                href="https://www.india.gov.in/my-government/schemes"
                target="_blank"
                rel="noopener noreferrer"
                className="text-civic-forest font-semibold hover:underline"
              >
                National Portal of India
              </a>
              <span className="text-civic-muted">â€¢ Single window access to government services</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-civic-green shrink-0" />
              <a
                href="https://www.data.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-civic-forest font-semibold hover:underline"
              >
                Open Government Data (OGD) Platform India
              </a>
              <span className="text-civic-muted">â€¢ Department of Electronics & IT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
