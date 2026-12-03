import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, RotateCcw, ShieldCheck, User } from 'lucide-react';
import { LostLinkLogo } from './LostLinkLogo';
import { DemoUserSwitcher } from './DemoUserSwitcher';
import { LanguageSelector } from './LanguageSelector';

export const Navbar: React.FC = () => {
  const { currentRoute, navigate, resetDemoData, currentUser, notificationBadges, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (route: string) => {
    if (route === '/' && currentRoute === '/') return true;
    if (route !== '/' && currentRoute.startsWith(route)) return true;
    return false;
  };

  const handleNav = (route: string) => {
    navigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Demo Banner with User Switcher & Language Selector */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="bg-amber-500/20 text-amber-300 font-mono text-[11px] px-2 py-0.5 rounded border border-amber-500/30 font-semibold tracking-wide">
            LOSTLINK DEMO
          </span>
          <span className="hidden sm:inline text-slate-300">
            University prototype · Two-Sided Platform Simulation
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Selector in Top Bar */}
          <LanguageSelector variant="compact" />

          {/* Unobtrusive Desktop Demo Switcher */}
          <div className="hidden sm:block">
            <DemoUserSwitcher />
          </div>

          <a
            href="/LostLink_Prototype_Screens_Slide5.pdf"
            download="LostLink_Prototype_Screens_Slide5.pdf"
            className="flex items-center gap-1.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/40 px-2 py-0.5 rounded transition-colors text-[11px] font-semibold cursor-pointer"
            title="Download LostLink_Prototype_Screens_Slide5.pdf (8-Page Pitch Deck Screens)"
          >
            <span>⬇ Slide 5 PDF</span>
          </a>

          <button
            onClick={resetDemoData}
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors text-[11px] font-medium cursor-pointer"
            title="Reset to initial sample data"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t('reset_demo', 'Reset Demo')}</span>
          </button>

          <button
            onClick={() => handleNav('/notice')}
            className="hidden md:flex items-center gap-1 text-slate-400 hover:text-slate-200 text-[11px]"
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{t('police_notice', 'Police Notice')}</span>
          </button>
        </div>
      </div>

      {/* Main Nav (Top Bar Contract: 3 Zones) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center">
            <button
              onClick={() => handleNav('/')}
              className="flex items-center text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1 cursor-pointer"
            >
              <LostLinkLogo size="md" />
            </button>
          </div>

          {/* Zone 2: 4-6 Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button
              onClick={() => handleNav('/')}
              className={`transition-colors pb-1 cursor-pointer ${
                isActive('/') && currentRoute === '/'
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('home', 'Home')}
            </button>
            <button
              onClick={() => handleNav('/browse')}
              className={`transition-colors pb-1 cursor-pointer ${
                isActive('/browse')
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('search', 'Search')}
            </button>
            <button
              onClick={() => handleNav('/select')}
              className={`transition-colors pb-1 cursor-pointer ${
                isActive('/select') || isActive('/report')
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('report', 'Report')}
            </button>
            <button
              onClick={() => handleNav('/my-reports')}
              className={`transition-colors pb-1 cursor-pointer ${
                isActive('/my-reports')
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('my_reports', 'My Reports')}
            </button>
            <button
              onClick={() => handleNav('/connections')}
              className={`transition-colors pb-1 flex items-center gap-1.5 cursor-pointer ${
                isActive('/connections') || isActive('/connect') || isActive('/confirmation')
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{t('connections', 'Connections')}</span>
              {notificationBadges.connections > 0 && (
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-600 text-white animate-pulse">
                  {notificationBadges.connections}
                </span>
              )}
            </button>
            <button
              onClick={() => handleNav('/safety')}
              className={`transition-colors pb-1 cursor-pointer ${
                isActive('/safety')
                  ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('safety', 'Safety')}
            </button>
          </nav>

          {/* Zone 3: Primary Action & Profile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('/profile')}
              className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition-colors cursor-pointer"
              title="View current profile"
            >
              <User className="w-3.5 h-3.5 text-slate-500" />
              <span>{currentUser.displayName}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-medium">
                {currentUser.roleLabel}
              </span>
            </button>
            <button
              onClick={() => handleNav('/select')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors whitespace-nowrap min-h-[40px] flex items-center cursor-pointer"
            >
              {t('report_item', 'Report Item')}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {/* Mobile Language Selector */}
          <LanguageSelector variant="full" />

          {/* Mobile Demo User Switcher */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {t('demo_mode', 'DEMO MODE')}
            </div>
            <DemoUserSwitcher />
          </div>

          <div className="space-y-1">
            <button
              onClick={() => handleNav('/')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/') && currentRoute === '/' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('home', 'Home')}
            </button>
            <button
              onClick={() => handleNav('/browse')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/browse') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('search_lost_found', 'Search Lost & Found')}
            </button>
            <button
              onClick={() => handleNav('/select')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/select') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('report_item', 'Report Item')}
            </button>
            <button
              onClick={() => handleNav('/my-reports')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/my-reports') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('my_reports', 'My Reports')}
            </button>
            <button
              onClick={() => handleNav('/connections')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                isActive('/connections') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{t('connections', 'Connections')}</span>
              {notificationBadges.connections > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-600 text-white">
                  {notificationBadges.connections}
                </span>
              )}
            </button>
            <button
              onClick={() => handleNav('/profile')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/profile') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('profile', 'Profile')} ({currentUser.displayName})
            </button>
            <button
              onClick={() => handleNav('/safety')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/safety') ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t('safety', 'Safety')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
