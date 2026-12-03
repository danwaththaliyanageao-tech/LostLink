import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DemoUserId } from '../types';
import { ChevronDown, Check, Bell, ArrowRightLeft } from 'lucide-react';

export const DemoUserSwitcher: React.FC = () => {
  const { currentUserId, currentUser, switchDemoUser, notificationBadges } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id: DemoUserId) => {
    switchDemoUser(id);
    setIsOpen(false);
  };

  const handleQuickToggle = () => {
    const nextId: DemoUserId = currentUserId === 'user-a' ? 'user-b' : 'user-a';
    switchDemoUser(nextId);
  };

  return (
    <div className="relative inline-flex items-center gap-1.5 text-left" ref={containerRef}>
      {/* Main Switcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="bg-amber-400/20 text-amber-300 font-mono text-[10px] px-1.5 py-0.2 rounded border border-amber-400/30 font-bold uppercase tracking-wider">
          DEMO MODE
        </span>
        <span className="text-slate-300">
          Current user: <strong className="text-white font-bold">{currentUser.displayName}</strong>
        </span>
        <span className="text-slate-400 text-[11px]">({currentUser.roleLabel})</span>

        {notificationBadges.connections > 0 && (
          <span className="inline-flex items-center justify-center min-w-[18px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold animate-pulse">
            {notificationBadges.connections}
          </span>
        )}

        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {/* Quick 1-Click Toggle for easy presentation */}
      <button
        type="button"
        onClick={handleQuickToggle}
        className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors cursor-pointer"
        title={`Switch to ${currentUserId === 'user-a' ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)'}`}
      >
        <ArrowRightLeft className="w-3 h-3 text-slate-400" />
        <span>Switch to {currentUserId === 'user-a' ? 'User B' : 'User A'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 top-full w-80 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2.5 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2.5 py-2 text-[11px] text-slate-400 border-b border-slate-800 mb-2 leading-snug">
            <span className="font-bold text-amber-400 block mb-0.5 tracking-wide uppercase font-mono text-[10px]">
              DEMO MODE · TWO-SIDED PERSPECTIVE
            </span>
            Switch between Person A (who lost an item) and Person B (finder) to test the two-sided journey on this computer.
          </div>

          <div className="space-y-1.5">
            {/* Option: Demo User A */}
            <button
              onClick={() => handleSelect('user-a')}
              className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                currentUserId === 'user-a'
                  ? 'bg-blue-950/80 border border-blue-500/60 text-white'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <div className="space-y-0.5">
                <div className="font-bold flex items-center gap-1.5 text-slate-100">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <span>Demo User A — Lost Item</span>
                </div>
                <div className="text-[11px] text-slate-400 pl-3.5">
                  Role: Person who lost an item
                </div>
              </div>
              <div className="flex items-center gap-2">
                {notificationBadges.userANotifications > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500/90 text-white text-[10px] font-bold">
                    {notificationBadges.userANotifications} new
                  </span>
                )}
                {currentUserId === 'user-a' && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
              </div>
            </button>

            {/* Option: Demo User B */}
            <button
              onClick={() => handleSelect('user-b')}
              className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                currentUserId === 'user-b'
                  ? 'bg-blue-950/80 border border-blue-500/60 text-white'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <div className="space-y-0.5">
                <div className="font-bold flex items-center gap-1.5 text-slate-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Demo User B — Finder</span>
                </div>
                <div className="text-[11px] text-slate-400 pl-3.5">
                  Role: Finder
                </div>
              </div>
              <div className="flex items-center gap-2">
                {notificationBadges.userBNotifications > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500/90 text-white text-[10px] font-bold">
                    {notificationBadges.userBNotifications} new
                  </span>
                )}
                {currentUserId === 'user-b' && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
              </div>
            </button>
          </div>

          {notificationBadges.actionRequired && (
            <div className="mt-2.5 pt-2 border-t border-slate-800 px-2 py-1 text-[11px] text-amber-300 flex items-center gap-1.5 font-medium bg-amber-500/10 rounded-md">
              <Bell className="w-3.5 h-3.5 shrink-0 text-amber-400" />
              <span>Action required: {notificationBadges.actionLabel || 'Check your connections!'}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
