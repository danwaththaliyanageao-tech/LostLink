import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Search, PlusCircle, MessageSquare, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { currentRoute, navigate, notificationBadges, t } = useApp();

  const isCurrent = (path: string) => {
    if (path === '/' && currentRoute === '/') return true;
    if (path !== '/' && currentRoute.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-2">
        <button
          onClick={() => navigate('/')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors ${
            isCurrent('/') && currentRoute === '/' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-label={t('home', 'Home')}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 truncate max-w-[60px] text-center">{t('home', 'Home')}</span>
        </button>

        <button
          onClick={() => navigate('/browse')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors ${
            isCurrent('/browse') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-label={t('search', 'Search')}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 truncate max-w-[60px] text-center">{t('search', 'Search')}</span>
        </button>

        <button
          onClick={() => navigate('/select')}
          className="flex flex-col items-center justify-center min-h-[44px] min-w-[44px] text-blue-600 hover:text-blue-700 transition-colors"
          aria-label={t('report', 'Report')}
        >
          <div className="bg-blue-600 text-white rounded-full p-1.5 shadow-sm hover:bg-blue-700 transition-colors">
            <PlusCircle className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-semibold text-blue-700 mt-0.5 truncate max-w-[60px] text-center">{t('report', 'Report')}</span>
        </button>

        <button
          onClick={() => navigate('/connections')}
          className={`relative flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors ${
            isCurrent('/connections') || isCurrent('/connect') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-label={t('connections', 'Connections')}
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5" />
            {notificationBadges.connections > 0 && (
              <span className="absolute -top-1 -right-2 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white animate-pulse">
                {notificationBadges.connections}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium mt-1 truncate max-w-[60px] text-center">{t('connections', 'Connections')}</span>
        </button>

        <button
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors ${
            isCurrent('/profile') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-label={t('profile', 'Profile')}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-1 truncate max-w-[60px] text-center">{t('profile', 'Profile')}</span>
        </button>
      </div>
    </nav>
  );
};
