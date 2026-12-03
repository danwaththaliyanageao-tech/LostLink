import React from 'react';
import { useApp } from '../context/AppContext';
import { Language } from '../types';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { language, setLanguage } = useApp();

  const languages: { code: Language; label: string; shortLabel: string }[] = [
    { code: 'en', label: 'English', shortLabel: 'EN' },
    { code: 'si', label: 'සිංහල', shortLabel: 'සිං' },
    { code: 'ta', label: 'தமிழ்', shortLabel: 'தமிழ்' },
  ];

  if (variant === 'full') {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          <span>භාෂාව / Language / மொழி</span>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold text-center transition-all cursor-pointer ${
                language === lang.code
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Compact segmented toggle: EN | සිං | தமிழ்
  return (
    <div
      className={`inline-flex items-center p-0.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs font-medium text-slate-300 ${className}`}
      aria-label="Language selector"
    >
      {languages.map((lang, index) => {
        const isSelected = language === lang.code;
        return (
          <React.Fragment key={lang.code}>
            <button
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`px-2 py-0.5 rounded-md text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'bg-blue-600 text-white font-bold shadow-2xs'
                  : 'hover:text-white hover:bg-slate-700/60 text-slate-300'
              }`}
              title={lang.label}
              aria-pressed={isSelected}
            >
              {lang.shortLabel}
            </button>
            {index < languages.length - 1 && (
              <span className="text-slate-600 text-[10px] select-none mx-0.5">|</span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
