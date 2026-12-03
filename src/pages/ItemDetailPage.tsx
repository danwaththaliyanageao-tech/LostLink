import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MapPin, Calendar, Clock, ShieldAlert, Flag, CheckCircle2, AlertTriangle, ShieldCheck, Tag } from 'lucide-react';

export const ItemDetailPage: React.FC = () => {
  const { routeParam, items, navigate, reportConcern, initiatePotentialMatch, currentUserId, currentUser } = useApp();
  const [showConcernModal, setShowConcernModal] = useState(false);
  const [concernReason, setConcernReason] = useState('Suspicious information or fraud concern');
  const [concernSubmitted, setConcernSubmitted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const item = items.find((i) => i.id === routeParam) || items[0];

  if (!item) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Item report not found</h2>
        <button
          onClick={() => navigate('/browse')}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Return to search directory
        </button>
      </div>
    );
  }

  const isLost = item.type === 'lost';
  const isCreator = item.createdBy === currentUserId || (currentUserId === 'user-a' && item.id === 'l-201') || (currentUserId === 'user-b' && item.id === 'f-101');

  const handleMatchClick = () => {
    try {
      const match = initiatePotentialMatch(item.id);
      navigate(`/match/${match.id}`);
    } catch {
      navigate(`/match/${item.id}`);
    }
  };

  const handleConcernSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reportConcern(item.id, concernReason);
    setConcernSubmitted(true);
    setTimeout(() => {
      setShowConcernModal(false);
      setConcernSubmitted(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/browse')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Lost &amp; Found Directory</span>
        </button>
      </div>

      {/* Main Details Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Image Asset */}
          <div className="md:col-span-6 bg-slate-100 relative min-h-[300px] flex items-center justify-center">
            {/* Type badge */}
            <div className="absolute top-4 left-4 z-10">
              {isLost ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold tracking-wider rounded-md uppercase bg-rose-600 text-white shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  LOST BELONGING
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold tracking-wider rounded-md uppercase bg-emerald-600 text-white shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  FOUND BELONGING
                </span>
              )}
            </div>

            <div className="absolute top-4 right-4 z-10">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/80 text-white">
                DEMO DATA
              </span>
            </div>

            {item.imageUrl && !imageError ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover max-h-[460px]"
              />
            ) : (
              <div className="p-8 text-center space-y-2">
                <Tag className="w-12 h-12 mx-auto text-slate-300 stroke-1" />
                <div className="text-xs font-semibold text-slate-500">{item.category}</div>
                <p className="text-[11px] text-slate-400 max-w-xs">
                  Photo placeholder for privacy-conscious demonstration.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Details & Actions */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Unboxed metadata with · */}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span>Ref: #{item.id}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-blue-700">{item.status}</span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-900 leading-snug">
                {item.title}
              </h1>

              <div className="space-y-3 py-3 border-y border-slate-100 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">General Location</span>
                    <span>{item.generalLocation} ({item.district} District)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Date Reported</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Approx. Time</span>
                      <span>{item.approxTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Description
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Privacy Safeguard Note */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  Personal contact info is protected. Verification details are exchanged privately in secured connection mode.
                </span>
              </div>
            </div>

            {/* Primary Action Button Box */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              {isCreator ? (
                <div className="space-y-2">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 font-medium text-center">
                    This is your report filed under {currentUser.displayName} ({currentUser.roleLabel}).
                  </div>
                  <button
                    onClick={() => navigate(isLost ? '/browse?type=found' : '/browse?type=lost')}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
                  >
                    <span>{isLost ? 'SEARCH FOUND ITEMS FOR MATCH' : 'SEARCH LOST ITEMS FOR MATCH'}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleMatchClick}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
                >
                  <span>
                    {isLost
                      ? 'I FOUND AN ITEM MATCHING THIS REPORT'
                      : 'I THINK THIS MAY BE MY ITEM'}
                  </span>
                </button>
              )}
              <p className="text-[11px] text-center text-slate-500 leading-tight">
                This creates a potential match. LostLink does not determine legal ownership.
              </p>

              {/* Report Concern Link */}
              <div className="text-center pt-2">
                <button
                  onClick={() => setShowConcernModal(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>REPORT CONCERN</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Concern Modal */}
      {showConcernModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Report Concern for Listing #{item.id}</span>
              </div>
              <button
                onClick={() => setShowConcernModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs"
              >
                Cancel
              </button>
            </div>

            {concernSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <div className="text-sm font-semibold text-slate-900">Concern Received</div>
                <p className="text-xs text-slate-500">
                  Our demo moderation log has been updated. Thank you for protecting the community.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConcernSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Reason for concern
                  </label>
                  <select
                    value={concernReason}
                    onChange={(e) => setConcernReason(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    <option value="Exposed sensitive NIC, bank card, or personal data">
                      Exposed sensitive NIC, bank card, or personal data
                    </option>
                    <option value="Suspicious information or fraud concern">
                      Suspicious information or fraud concern
                    </option>
                    <option value="Duplicate or spam entry">
                      Duplicate or spam entry
                    </option>
                    <option value="Inappropriate content">
                      Inappropriate content
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1.5">
                    Additional note (optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Briefly describe the issue..."
                    className="w-full p-2 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors"
                >
                  Submit Concern
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
