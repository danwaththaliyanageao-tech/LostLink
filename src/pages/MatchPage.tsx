import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Check, X, ShieldAlert, ArrowRight, Sparkles, MapPin, Calendar } from 'lucide-react';

export const MatchPage: React.FC = () => {
  const { routeParam, items, potentialMatches, navigate, requestConnection, dismissPotentialMatch, currentUserId, currentUser } = useApp();

  // 1. Try finding potential match by ID first
  const match = potentialMatches.find((m) => m.id === routeParam);

  let yourReport = items[1]; // default fallback
  let possibleMatch = items[0]; // default fallback
  let matchId = match?.id || 'pm-default';
  let matchReasons = match?.matchScoreReasons || [
    'Same category: Wallet',
    'Geographic proximity in Colombo Fort area',
    'Reported around the same time window',
  ];
  let similarityLabel = match?.similarityLabel || 'Potential Match (Moderate Similarity)';

  if (match) {
    const lostItem = items.find((i) => i.id === match.lostReportId);
    const foundItem = items.find((i) => i.id === match.foundReportId);
    if (lostItem && foundItem) {
      yourReport = lostItem;
      possibleMatch = foundItem;
    }
  } else {
    // routeParam might be an item ID
    const targetItem = items.find((i) => i.id === routeParam) || items[0];
    const complementaryItem =
      items.find((i) => i.type !== targetItem.type && (i.isUserSubmission || i.category === targetItem.category)) ||
      items.find((i) => i.type !== targetItem.type) ||
      items[1];

    yourReport = targetItem.type === 'lost' ? targetItem : complementaryItem;
    possibleMatch = targetItem.type === 'found' ? targetItem : complementaryItem;
  }

  const isUserLostOwner = currentUserId === 'user-a';

  const handleRequestConnection = () => {
    const connId = requestConnection(yourReport.id, possibleMatch.id, matchId);
    navigate(`/connect/${connId}`);
  };

  const handleNotAMatch = () => {
    if (match) {
      dismissPotentialMatch(match.id);
    } else {
      navigate('/browse');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(`/item/${possibleMatch.id}`)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Item Details</span>
        </button>
      </div>

      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>{similarityLabel}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          This may be a potential match.
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Comparing as <strong>{currentUser.displayName}</strong> ({currentUser.roleLabel}). Review the reported characteristics below.
        </p>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: LOST REPORT */}
        <div className={`bg-white rounded-2xl border-2 p-6 shadow-xs space-y-4 relative ${
          isUserLostOwner ? 'border-rose-400 ring-2 ring-rose-400/20' : 'border-rose-200'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-1 rounded">
              🔴 LOST REPORT {isUserLostOwner ? '(YOUR REPORT)' : ''}
            </span>
            <span className="text-[11px] font-mono text-slate-400">Ref: #{yourReport.id}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900">
            {yourReport.title}
          </h3>

          <div className="space-y-2 text-xs text-slate-600 py-3 border-y border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Category:</span>
              <span className="font-semibold text-slate-900">{yourReport.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">General Location:</span>
              <span className="font-semibold text-slate-900 text-right">{yourReport.generalLocation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">District:</span>
              <span className="font-semibold text-slate-900">{yourReport.district}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Date:</span>
              <span className="font-semibold text-slate-900">{yourReport.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Time:</span>
              <span className="font-semibold text-slate-900">{yourReport.approxTime}</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed italic">
            "{yourReport.description}"
          </p>
        </div>

        {/* Card 2: FOUND REPORT */}
        <div className={`bg-white rounded-2xl border-2 p-6 shadow-xs space-y-4 relative ${
          !isUserLostOwner ? 'border-emerald-400 ring-2 ring-emerald-400/20' : 'border-emerald-200'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
              🟢 FOUND REPORT {!isUserLostOwner ? '(YOUR REPORT)' : ''}
            </span>
            <span className="text-[11px] font-mono text-slate-400">Ref: #{possibleMatch.id}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900">
            {possibleMatch.title}
          </h3>

          <div className="space-y-2 text-xs text-slate-600 py-3 border-y border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Category:</span>
              <span className="font-semibold text-slate-900">{possibleMatch.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">General Location:</span>
              <span className="font-semibold text-slate-900 text-right">{possibleMatch.generalLocation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">District:</span>
              <span className="font-semibold text-slate-900">{possibleMatch.district}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Date:</span>
              <span className="font-semibold text-slate-900">{possibleMatch.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Time:</span>
              <span className="font-semibold text-slate-900">{possibleMatch.approxTime}</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed italic">
            "{possibleMatch.description}"
          </p>
        </div>
      </div>

      {/* Matching Characteristics Checklist */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Matching Characteristics Observed
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {matchReasons.map((reason, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-slate-800">{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Critical Legal Disclaimer */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold block">Important Notice:</span>
          <p className="leading-relaxed">
            LostLink does NOT claim "This is your item." This may only be a potential match. Participants are responsible for verifying unique details and ensuring safe return arrangements.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <button
          onClick={handleRequestConnection}
          className="flex-1 py-3.5 px-6 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
        >
          <span>REQUEST CONNECTION</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={handleNotAMatch}
          className="py-3.5 px-6 rounded-xl font-semibold text-sm bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
        >
          <X className="w-4 h-4 text-slate-400" />
          <span>NOT A MATCH</span>
        </button>
      </div>
    </div>
  );
};
