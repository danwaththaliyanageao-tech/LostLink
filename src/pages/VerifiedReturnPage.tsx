import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, Download, Share2, ArrowLeft, ShieldCheck, CheckCircle2, Copy } from 'lucide-react';
import { LostLinkLogo } from '../components/LostLinkLogo';

export const VerifiedReturnPage: React.FC = () => {
  const { routeParam, connections, verifiedReturns, navigate } = useApp();
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const connection = connections.find((c) => c.id === routeParam) || connections[2] || connections[0];
  const vrRecord = verifiedReturns.find((vr) => vr.connectionId === connection?.id) || verifiedReturns[0];

  const certificateId = connection?.certificateId || vrRecord?.certificateId || 'LL-VR-2026-0001';
  const finderName = connection?.otherPartyName || vrRecord?.finderDisplayName || 'Tharindu K.';
  const returnedDate = vrRecord?.confirmedDate || '28 September 2026';

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleShare = () => {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-12 px-4 space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/connections')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Connections</span>
        </button>
      </div>

      {/* Certificate Frame */}
      <div className="bg-white rounded-3xl border-4 border-slate-900 shadow-xl p-8 sm:p-12 relative overflow-hidden text-center space-y-8">
        {/* Top bar with official Logo */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <LostLinkLogo size="sm" showTagline={false} />
          <span className="text-xs font-mono font-semibold text-slate-500">
            DEMO RECOGNITION RECORD
          </span>
        </div>

        {/* Certificate Title */}
        <div className="space-y-3">
          <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 mx-auto flex items-center justify-center border-2 border-amber-300">
            <Award className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            🏆 LOSTLINK VERIFIED RETURN
          </h1>
          <p className="text-sm sm:text-base font-semibold text-slate-800 max-w-md mx-auto">
            Successfully helped return a lost item through LostLink.
          </p>
          <p className="text-xs text-slate-500 font-medium">
            Confirmed by both participants.
          </p>
        </div>

        {/* Recipient & Metadata Grid */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 max-w-lg mx-auto space-y-4 text-xs">
          <div className="space-y-1">
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
              Finder Recognition Awarded To
            </span>
            <div className="text-lg font-bold text-slate-900">
              {finderName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
            <div>
              <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold block">
                Date of Mutual Confirmation
              </span>
              <span className="font-semibold text-slate-800">{returnedDate}</span>
            </div>
            <div>
              <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold block">
                Certificate ID
              </span>
              <span className="font-mono font-bold text-blue-700">{certificateId}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 text-slate-500 text-[11px]">
            Recognizing the safe return of <strong>{connection?.foundItemTitle || 'Personal Belonging'}</strong> in Sri Lanka.
          </div>
        </div>

        {/* Non-Legal Explicit Disclaimer */}
        <div className="max-w-lg mx-auto p-4 bg-slate-100 rounded-xl text-[11px] text-slate-600 leading-relaxed text-center">
          <strong>Non-Legal Acknowledgment Notice:</strong> This document represents a community recognition issued upon mutual digital confirmation by two participants. It does not constitute legal proof of title, ownership verification, or official police clearance.
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={handleDownload}
            className="py-3 px-6 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            <span>{downloadSuccess ? 'CERTIFICATE PDF DOWNLOADED' : 'DOWNLOAD CERTIFICATE'}</span>
          </button>

          <button
            onClick={handleShare}
            className="py-3 px-6 rounded-xl font-semibold text-xs bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            <span>{shareSuccess ? 'LINK COPIED TO CLIPBOARD' : 'SHARE RECOGNITION'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
