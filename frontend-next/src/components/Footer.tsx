'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldAlert,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Landmark,
} from 'lucide-react';

export default function Footer() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  return (
    <footer className="bg-civic-forest text-civic-sage mt-auto border-t border-civic-green/40">
      {/* Top Civic Principles Ribbon */}
      <div className="border-b border-civic-green/40 bg-[#12332A] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-xs">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-civic-forest border border-civic-green text-civic-saffron shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5">
                  {isHi ? 'à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨' : 'Deterministic Rule Engine'}
                </span>
                <span className="text-civic-sage/70">
                  {isHi
                    ? 'à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤†à¤•à¤²à¤¨ à¤¨à¤¿à¤¯à¤®à¥‹à¤‚ à¤ªà¤° à¤†à¤§à¤¾à¤°à¤¿à¤¤ à¤¹à¥ˆ'
                    : 'Zero-hallucination logic matching verified criteria'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-civic-forest border border-civic-green text-civic-saffron shrink-0">
                <Landmark className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5">
                  {isHi ? 'à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¸à¥à¤°à¥‹à¤¤' : 'Official Portals'}
                </span>
                <span className="text-civic-sage/70">
                  {isHi
                    ? 'myScheme à¤µ à¤®à¤‚à¤¤à¥à¤°à¤¾à¤²à¤¯à¥‹à¤‚ à¤¸à¥‡ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤'
                    : 'Grounded in myScheme and Ministerial Gazettes'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-civic-forest border border-civic-green text-civic-saffron shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5">
                  {isHi ? 'à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¡à¤¿à¤œà¤¿à¤Ÿà¤² à¤¸à¥‡à¤µà¤¾' : 'Public Digital Good'}
                </span>
                <span className="text-civic-sage/70">
                  {isHi
                    ? 'à¤¨à¤¿à¤ƒà¤¶à¥à¤²à¥à¤• à¤µ à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ à¤¸à¥‚à¤šà¤¨à¤¾ à¤¸à¥‡à¤µà¤¾'
                    : 'Non-commercial public information service'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-civic-forest border border-civic-green text-civic-saffron shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block mb-0.5">
                  {isHi ? 'à¤ªà¥‚à¤°à¥à¤£ à¤¡à¥‡à¤Ÿà¤¾ à¤¸à¤‚à¤ªà¥à¤°à¤­à¥à¤¤à¤¾' : 'Citizen Privacy'}
                </span>
                <span className="text-civic-sage/70">
                  {isHi
                    ? 'à¤•à¥‹à¤ˆ à¤µà¥à¤¯à¤•à¥à¤¤à¤¿à¤—à¤¤ à¤¡à¥‡à¤Ÿà¤¾ à¤¬à¥‡à¤šà¤¾ à¤¨à¤¹à¥€à¤‚ à¤œà¤¾à¤¤à¤¾'
                    : 'No tracking or monetization of personal data'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-civic-green text-white flex items-center justify-center font-bold text-sm">
                à¤¯M
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block">
                  Yojana<span className="text-civic-saffron">Mitra</span>
                </span>
                <span className="text-[11px] text-civic-sage/70">
                  {isHi ? 'à¤°à¤¾à¤·à¥à¤Ÿà¥à¤°à¥€à¤¯ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾ à¤¸à¥‚à¤šà¤¨à¤¾ à¤®à¤‚à¤š' : 'National Welfare Guidance Platform'}
                </span>
              </div>
            </div>
            <p className="text-civic-sage/80 text-xs sm:text-sm leading-relaxed max-w-md">
              {isHi
                ? 'à¤¯à¥‹à¤œà¤¨à¤¾à¤®à¤¿à¤¤à¥à¤° à¤­à¤¾à¤°à¤¤ à¤•à¥‡ à¤¨à¤¾à¤—à¤°à¤¿à¤•à¥‹à¤‚ à¤•à¥‹ à¤•à¥‡à¤‚à¤¦à¥à¤° à¤à¤µà¤‚ à¤°à¤¾à¤œà¥à¤¯ à¤¸à¤°à¤•à¤¾à¤°à¥‹à¤‚ à¤•à¥€ à¤•à¤²à¥à¤¯à¤¾à¤£à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¥€ à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¥€ à¤µ à¤¸à¤Ÿà¥€à¤• à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤ªà¥à¤°à¤¦à¤¾à¤¨ à¤•à¤°à¤¤à¤¾ à¤¹à¥ˆà¥¤'
                : 'YojanaMitra assists citizens in discovering welfare benefits and evaluating deterministic eligibility across verified Indian Central and State Government schemes.'}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-civic-saffron mb-3">
              {isHi ? 'à¤¤à¥à¤µà¤°à¤¿à¤¤ à¤²à¤¿à¤‚à¤•' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs text-civic-sage/80">
              <li>
                <Link href="/" className="hover:text-white transition">
                  {t('navHome')}
                </Link>
              </li>
              <li>
                <Link href="/schemes" className="hover:text-white transition">
                  {t('navSchemes')}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-white transition">
                  {t('navAssistant')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  {t('navAbout')}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition">
                  {t('navAdmin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-civic-saffron mb-3">
              {isHi ? 'à¤¸à¤‚à¤¬à¤¦à¥à¤§ à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤ªà¥‹à¤°à¥à¤Ÿà¤²' : 'Official Portals'}
            </h4>
            <ul className="space-y-2 text-xs text-civic-sage/80">
              <li>
                <a
                  href="https://www.myscheme.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span>myScheme Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.india.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://data.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span>Open Government Data</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://digitalindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span>Digital India</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer Box */}
        <div className="rounded-xl bg-[#12332A] border border-civic-green/50 p-4 mb-6 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-civic-saffron shrink-0 mt-0.5" />
          <div className="text-xs text-civic-sage/80 leading-relaxed">
            <span className="font-bold text-white block mb-0.5">{t('disclaimerTitle')}</span>
            {t('disclaimerText')}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-civic-green/30 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-civic-sage/60 gap-4">
          <p>Â© 2026 YojanaMitra. Grounded in Public Official Data.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-white transition">
              RTI & Transparency
            </Link>
            <span>â€¢</span>
            <Link href="/about" className="hover:text-white transition">
              Privacy Standards
            </Link>
            <span>â€¢</span>
            <span>Non-Commercial Civic Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
