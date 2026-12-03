import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Search, FileText } from 'lucide-react';

export const SelectPage: React.FC = () => {
  const { navigate, noticeAccepted, t } = useApp();

  const handleLost = () => {
    if (!noticeAccepted) {
      navigate('/notice');
    } else {
      navigate('/report/lost');
    }
  };

  const handleFound = () => {
    navigate('/report/found');
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-10">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {t('select_title', 'What happened?')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t('select_subtitle', 'Choose an option below to create a report or find a potential match.')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Lost */}
        <div className="bg-white rounded-2xl border-2 border-rose-100 hover:border-rose-400 p-8 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6 group">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 font-bold text-xs uppercase tracking-wider rounded-md border border-rose-200">
              <span className="w-2 h-2 rounded-full bg-rose-600" />
              🔴 {t('lost', 'Lost Item')}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
              {t('select_lost_title', 'I LOST SOMETHING')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('select_lost_desc', 'Report something you lost so a finder can connect with you.')}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <button
              onClick={handleLost}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
            >
              <span>{t('select_lost_btn', 'REPORT LOST ITEM')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-slate-400">
              Takes ~2 minutes · Category, location &amp; approximate date
            </p>
          </div>
        </div>

        {/* Card 2: Found */}
        <div className="bg-white rounded-2xl border-2 border-emerald-100 hover:border-emerald-400 p-8 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6 group">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs uppercase tracking-wider rounded-md border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              🟢 {t('found', 'Found Item')}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              {t('select_found_title', 'I FOUND SOMETHING')}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t('select_found_desc', 'Report an item you found in public so the rightful owner can recognize it.')}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <button
              onClick={handleFound}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
            >
              <span>{t('select_found_btn', 'REPORT FOUND ITEM')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-slate-400">
              Do not share full IDs or cards · Keep community safe
            </p>
          </div>
        </div>
      </div>

      {/* Auxiliary Nav Links */}
      <div className="bg-slate-100 rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <FileText className="w-4 h-4 text-slate-500" />
          <span className="font-semibold">Already reported something?</span>
          <span className="text-slate-500">Check current statuses in your dashboard.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/my-reports')}
            className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            {t('my_reports', 'My Reports')}
          </button>
          <span className="text-slate-300">|</span>
          <button
            onClick={() => navigate('/browse')}
            className="font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span>{t('search_lost_found', 'Browse Lost & Found')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
