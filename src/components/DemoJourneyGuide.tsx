import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Compass,
  ArrowRight,
  FileText,
  Search,
  Sparkles,
  MessageSquare,
  Clock,
  CheckCircle2,
  Award,
  User,
} from 'lucide-react';

interface StepItem {
  step: number;
  title: string;
  persona: 'user-a' | 'user-b';
  personaLabel: string;
  actionDesc: string;
  route: string;
  icon: React.ReactNode;
}

export const DemoJourneyGuide: React.FC = () => {
  const { demoJourneyOpen, setDemoJourneyOpen, navigate, switchDemoUser, currentUserId, t } = useApp();

  if (!demoJourneyOpen) return null;

  const steps: StepItem[] = [
    {
      step: 1,
      title: 'Person A: Reports Lost Item',
      persona: 'user-a',
      personaLabel: 'Demo User A (Owner)',
      actionDesc: 'View the active lost report for Black Leather Bi-Fold Wallet filed by User A.',
      route: '/item/l-201',
      icon: <FileText className="w-4 h-4 text-rose-600" />,
    },
    {
      step: 2,
      title: 'Person B: Reports Found Item',
      persona: 'user-b',
      personaLabel: 'Demo User B (Finder)',
      actionDesc: 'View the matching found report at Colombo Fort Railway Station filed by User B.',
      route: '/item/f-101',
      icon: <FileText className="w-4 h-4 text-emerald-600" />,
    },
    {
      step: 3,
      title: 'Person A: Discovers Match in Directory',
      persona: 'user-a',
      personaLabel: 'Demo User A (Owner)',
      actionDesc: 'Browse the community directory with instant filters for Wallet and Colombo district.',
      route: '/browse?type=found',
      icon: <Search className="w-4 h-4 text-blue-600" />,
    },
    {
      step: 4,
      title: 'Potential Match Comparison',
      persona: 'user-a',
      personaLabel: 'Demo User A (Owner)',
      actionDesc: 'Side-by-side comparison of lost vs found report details and matching reasons.',
      route: '/match/pm-101-201',
      icon: <Sparkles className="w-4 h-4 text-amber-600" />,
    },
    {
      step: 5,
      title: 'Secure Connection & Chat',
      persona: 'user-a',
      personaLabel: 'Demo User A (Owner)',
      actionDesc: 'Exchange privacy-conscious messages to verify unique identifying details.',
      route: '/connect/conn-1',
      icon: <MessageSquare className="w-4 h-4 text-indigo-600" />,
    },
    {
      step: 6,
      title: 'Arrange Safe Public Handover',
      persona: 'user-b',
      personaLabel: 'Demo User B (Finder)',
      actionDesc: 'Participants agree to meet in daylight at Colombo Fort inquiries desk.',
      route: '/connect/conn-2',
      icon: <Clock className="w-4 h-4 text-purple-600" />,
    },
    {
      step: 7,
      title: 'Finder Return Confirmation',
      persona: 'user-b',
      personaLabel: 'Demo User B (Finder)',
      actionDesc: 'Finder marks item returned after the meeting. Status transitions to AWAITING OTHER CONFIRMATION.',
      route: '/confirmation/conn-2',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
    },
    {
      step: 8,
      title: 'Owner Receipt Confirmation',
      persona: 'user-a',
      personaLabel: 'Demo User A (Owner)',
      actionDesc: 'Owner inspects belonging and confirms receipt. Status becomes RECONNECTED.',
      route: '/confirmation/conn-2',
      icon: <CheckCircle2 className="w-4 h-4 text-blue-600" />,
    },
    {
      step: 9,
      title: 'LostLink Verified Return',
      persona: 'user-b',
      personaLabel: 'Mutual Confirmation',
      actionDesc: 'View and share the official Verified Return Certificate (LL-VR-2026-0814).',
      route: '/verified-return/conn-3',
      icon: <Award className="w-4 h-4 text-emerald-600" />,
    },
  ];

  const handleJumpToStep = (item: StepItem) => {
    switchDemoUser(item.persona);
    navigate(item.route);
    setDemoJourneyOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm sm:text-base text-white">
                  LostLink Demo Journey Guide
                </h3>
                <span className="bg-amber-400/20 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                  9 STEPS
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                1-click guided walkthrough of the full two-sided lost-and-found connection journey
              </p>
            </div>
          </div>
          <button
            onClick={() => setDemoJourneyOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            aria-label="Close demo guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5 divide-y divide-slate-100 flex-1">
          {steps.map((item) => {
            const isCurrentPersona = currentUserId === item.persona;
            return (
              <div
                key={item.step}
                className="pt-2.5 first:pt-0 flex items-start justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors">
                    {item.step}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-semibold ${
                        item.persona === 'user-a'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {item.personaLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {item.actionDesc}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleJumpToStep(item)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 transition-all flex items-center gap-1 shrink-0 cursor-pointer shadow-2xs mt-1"
                >
                  <span>Go</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="text-[11px]">
            Uses current localStorage data · Safe to navigate anytime during pitch
          </div>
          <button
            onClick={() => setDemoJourneyOpen(false)}
            className="px-3 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-medium cursor-pointer"
          >
            {t('close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
