import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, CheckSquare, Square, ArrowRight, Info, AlertTriangle } from 'lucide-react';

export const NoticePage: React.FC = () => {
  const { navigate, setNoticeAccepted, t } = useApp();
  const [understood, setUnderstood] = useState(false);

  const handleContinue = () => {
    if (!understood) return;
    setNoticeAccepted(true);
    navigate('/select');
  };

  return (
    <div className="max-w-2xl mx-auto py-8 sm:py-12 px-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-8">
        {/* Header with visual trust icon */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md text-xs font-semibold">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>{t('police_notice', 'Official Process Notice')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('notice_title', 'Before you continue')}
          </h1>
          <p className="text-sm font-medium text-slate-700 leading-relaxed">
            {t('notice_police_first', 'Please report the lost/found item to the relevant police station first.')}
          </p>
        </div>

        {/* Clear Scope & Boundaries */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-xs sm:text-sm text-slate-700">
          <p className="font-semibold text-slate-900">
            {t('notice_connection_only', 'LostLink only helps connect people who lost belongings with people who found them.')}
          </p>
          <p className="leading-relaxed">
            {t('notice_no_investigation', 'LostLink does not handle police reports, investigations, ownership disputes, or legal procedures.')}
          </p>
        </div>

        {/* What LostLink is NOT */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {t('what_lostlink_is_not', 'Key Boundaries to Know')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
            <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>{t('safety_not_police', 'Not a police investigation platform')}</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>{t('safety_not_legal', 'Not a legal authority or ownership adjudicator')}</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>{t('safety_not_storage', 'Not an official property holding storage')}</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>{t('safety_not_tracking', 'Not a stolen property tracking bureau')}</span>
            </div>
          </div>
        </div>

        {/* Privacy Assurance */}
        <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-900 leading-relaxed">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Privacy First</span>
            We do not ask for police report numbers, police case IDs, police station names, or national identity card (NIC) numbers.
          </div>
        </div>

        {/* Mandatory Checkbox */}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setUnderstood(!understood)}
            className="flex items-start gap-3 text-left w-full group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-2 -ml-2"
          >
            <div className="mt-0.5 shrink-0 text-blue-600">
              {understood ? (
                <CheckSquare className="w-5 h-5 fill-blue-600 text-white" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
              )}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-blue-900">
              {t('notice_checkbox', 'I understand and want to continue')}
            </span>
          </button>
        </div>

        {/* Action Button */}
        <div className="space-y-3">
          <button
            onClick={handleContinue}
            disabled={!understood}
            className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 min-h-[48px] ${
              understood
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm cursor-pointer'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            <span>{t('notice_ack_button', 'I HAVE REPORTED IT — CONTINUE')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-center">
            <button
              onClick={() => navigate('/browse')}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              {t('search_lost_found', 'Or browse already reported items without submitting')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
