import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ItemReport } from '../types';
import { Plus, ArrowRight, MapPin, Calendar, Clock, MessageSquare, AlertCircle, ArrowRightLeft } from 'lucide-react';

export const MyReportsPage: React.FC = () => {
  const { items, navigate, currentUserId, currentUser, switchDemoUser } = useApp();
  const [tab, setTab] = useState<'all' | 'lost' | 'found'>('all');

  // Filter items for the active demo user
  const myReports = items.filter((item) => {
    if (currentUserId === 'user-a') {
      return (
        item.createdBy === 'user-a' ||
        (item.isUserSubmission && item.createdBy !== 'user-b') ||
        item.id === 'l-201' ||
        item.id === 'l-203'
      );
    } else {
      return (
        item.createdBy === 'user-b' ||
        (item.isUserSubmission && item.createdBy === 'user-b') ||
        item.id === 'f-101' ||
        item.id === 'f-103' ||
        item.id === 'f-104'
      );
    }
  });

  const displayedReports = myReports.filter((item) => {
    if (tab === 'lost') return item.type === 'lost';
    if (tab === 'found') return item.type === 'found';
    return true;
  });

  const getStatusBadge = (status: ItemReport['status']) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'POTENTIAL MATCH':
        return 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
      case 'CONNECTED':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'RETURN ARRANGED':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'RECONNECTED':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-6">
      {/* Demo Perspective Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-amber-400/20 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
            DEMO MODE
          </span>
          <span className="text-slate-300">
            Showing reports filed by: <strong className="text-white font-bold">{currentUser.displayName}</strong> ({currentUser.roleLabel})
          </span>
        </div>
        <button
          onClick={() => switchDemoUser(currentUserId === 'user-a' ? 'user-b' : 'user-a')}
          className="text-amber-300 hover:text-white transition-colors font-medium flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Switch to {currentUserId === 'user-a' ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)'}</span>
        </button>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
            User Activity Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Track and manage your reported lost or found belongings in Sri Lanka.
          </p>
        </div>

        <button
          onClick={() => navigate('/select')}
          className="self-start sm:self-auto px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>New Report</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab('all')}
          className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
            tab === 'all'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          ALL ({myReports.length})
        </button>
        <button
          onClick={() => setTab('lost')}
          className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 ${
            tab === 'lost'
              ? 'bg-rose-600 text-white'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          LOST ({myReports.filter((r) => r.type === 'lost').length})
        </button>
        <button
          onClick={() => setTab('found')}
          className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 ${
            tab === 'found'
              ? 'bg-emerald-600 text-white'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          FOUND ({myReports.filter((r) => r.type === 'found').length})
        </button>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {displayedReports.length > 0 ? (
          displayedReports.map((report) => {
            const isLost = report.type === 'lost';
            return (
              <div
                key={report.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-5 shadow-xs transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    {isLost ? (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        🔴 LOST
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        🟢 FOUND
                      </span>
                    )}
                    <span className="text-xs font-mono text-slate-400">#{report.id}</span>
                    <span className="text-xs text-slate-500 font-medium">· {report.category}</span>
                  </div>

                  <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border self-start sm:self-auto ${getStatusBadge(report.status)}`}>
                    {report.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-8 space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-base">
                      {report.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {report.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {report.generalLocation}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {report.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {report.approxTime}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2 justify-end">
                    <button
                      onClick={() => navigate(`/item/${report.id}`)}
                      className="py-2 px-3 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 transition-colors flex items-center justify-center gap-1"
                    >
                      <span>View Public Listing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {report.status !== 'ACTIVE' && (
                      <button
                        onClick={() => navigate('/connections')}
                        className="py-2 px-3 text-xs font-semibold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>View Connection</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-800">
                {tab === 'lost'
                  ? "You haven't reported anything lost yet."
                  : tab === 'found'
                  ? 'No found items have been reported yet.'
                  : "You haven't reported any belongings yet."}
              </h3>
              <p className="text-xs text-slate-500">
                {tab === 'lost'
                  ? 'Create a lost report so finders can discover your item and initiate a connection.'
                  : tab === 'found'
                  ? 'Help someone find their belonging by reporting an item you found in your area.'
                  : 'Report an ordinary belonging to track potential matches and safe reunions.'}
              </p>
            </div>
            <div className="pt-2">
              {tab === 'lost' ? (
                <button
                  onClick={() => navigate('/report/lost')}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 transition-colors shadow-xs cursor-pointer"
                >
                  REPORT LOST ITEM
                </button>
              ) : tab === 'found' ? (
                <button
                  onClick={() => navigate('/report/found')}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
                >
                  REPORT FOUND ITEM
                </button>
              ) : (
                <button
                  onClick={() => navigate('/select')}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs cursor-pointer"
                >
                  REPORT AN ITEM
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
