'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import {
  Compass,
  Bot,
  Info,
  ShieldCheck,
  Menu,
  X,
  Languages,
  CheckCircle,
} from 'lucide-react';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: t('navHome') },
    { href: '/schemes', label: t('navSchemes'), icon: Compass },
    { href: '/assistant', label: t('navAssistant'), icon: Bot, isAssistant: true },
    { href: '/about', label: t('navAbout'), icon: Info },
    { href: '/admin', label: t('navAdmin'), icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-civic-border shadow-xs">
      {/* Subtle National Tricolor Hairline */}
      <div className="tricolor-hairline w-full" />

      {/* Official Civic Ribbon */}
      <div className="bg-civic-forest text-civic-sage text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-civic-saffron" />
            <span className="font-medium tracking-wide">
              {language === 'hi'
                ? 'à¤­à¤¾à¤°à¤¤ à¤¸à¤°à¤•à¤¾à¤° à¤à¤µà¤‚ à¤°à¤¾à¤œà¥à¤¯ à¤¸à¤°à¤•à¤¾à¤°à¥‹à¤‚ à¤•à¥€ à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¤¾ à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¸à¥‚à¤šà¤¨à¤¾ à¤®à¤‚à¤š'
                : 'National Civic Welfare Platform â€¢ Grounded in Official Portals'}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-civic-sage/80 text-[11px]">
            <span className="flex items-center gap-1 font-semibold text-civic-sage">
              <CheckCircle className="w-3.5 h-3.5 text-civic-saffron" />
              {language === 'hi' ? '100% à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¿à¤¤ à¤¨à¤¿à¤¯à¤®' : 'Verified Rule-Engine'}
            </span>
            <span className="text-civic-sage/40">|</span>
            <span>myScheme â€¢ data.gov.in</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Civic Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-civic-forest text-white flex items-center justify-center font-bold text-base shadow-xs group-hover:bg-civic-green transition-colors">
              <span className="tracking-tight">à¤¯M</span>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-civic-text">
                  Yojana<span className="text-civic-forest">Mitra</span>
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-civic-sage text-civic-forest border border-civic-border">
                  {language === 'hi' ? 'à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¸à¥‡à¤µà¤¾' : 'Civic Portal'}
                </span>
              </div>
              <span className="text-[11px] text-civic-muted font-normal hidden sm:block">
                {language === 'hi'
                  ? 'à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¯à¥‹à¤œà¤¨à¤¾à¤“à¤‚ à¤•à¥€ à¤¸à¤¹à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€, à¤†à¤¸à¤¾à¤¨à¥€ à¤¸à¥‡'
                  : 'Transparent Public Welfare Discovery'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-civic-sage text-civic-forest font-semibold'
                      : 'text-civic-muted hover:text-civic-text hover:bg-civic-ivory'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-2.5">
            {/* AI Voice Assistant CTA */}
            <Link
              href="/assistant"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-civic-forest hover:bg-civic-green active:scale-98 transition shadow-xs"
            >
              <Bot className="w-3.5 h-3.5 text-civic-saffron" />
              <span>{language === 'hi' ? 'à¤µà¥‰à¤‡à¤¸ à¤µ à¤à¤†à¤ˆ à¤¸à¤¹à¤¾à¤¯à¤•' : 'Voice Assistant'}</span>
            </Link>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-civic-border bg-white hover:bg-civic-ivory text-civic-text text-xs font-semibold transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-civic-green" />
              <span>{language === 'hi' ? 'English' : 'à¤¹à¤¿à¤‚à¤¦à¥€'}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-civic-text hover:bg-civic-ivory transition"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-civic-border bg-white px-4 pt-3 pb-5 space-y-1 shadow-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-civic-sage text-civic-forest font-semibold'
                    : 'text-civic-text hover:bg-civic-ivory'
                }`}
              >
                <span>{link.label}</span>
                {link.isAssistant && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-civic-sage text-civic-forest">
                    Voice AI
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
