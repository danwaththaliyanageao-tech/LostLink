import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Clock, Award, ArrowRight, ShieldCheck, ArrowLeft, RefreshCw } from 'lucide-react';

export const ConfirmationPage: React.FC = () => {
  const { routeParam, connections, toggleConfirmation, navigate, currentUserId, currentUser, switchDemoUser } = useApp();

  const connection = connections.find((c) => c.id === routeParam) || connections[0];

  if (!connection) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Connection not found</h2>
        <button
          onClick={() => navigate('/connections')}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Back to Connections
        </button>
      </div>
    );
  }

  const { finderConfirmed, receiverConfirmed, status } = connection;
  const bothConfirmed = finderConfirmed && receiverConfirmed;

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-12 px-4 space-y-6">
      {/* Demo Perspective Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-amber-400/20 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
            DEMO MODE
          </span>
          <span className="text-slate-300">
            Confirming as: <strong className="text-white font-bold">{currentUser.displayName}</strong> ({currentUser.roleLabel})
          </span>
        </div>
        <button
          onClick={() => switchDemoUser(currentUserId === 'user-a' ? 'user-b' : 'user-a')}
          className="text-amber-300 hover:text-white transition-colors font-medium flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Switch to {currentUserId === 'user-a' ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)'}</span>
        </button>
      </div>

      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(`/connect/${connection.id}`)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Conversation</span>
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-8">
        <div className="space-y-2 text-center max-w-lg mx-auto">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
            Two-Sided Community Verification
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Has the item been returned?
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            LostLink marks the item as successfully reconnected only after both participants confirm.
          </p>
        </div>

        {/* Item context banner */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs text-slate-700 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>
            <span className="font-bold text-slate-900">{connection.lostItemTitle}</span>
            <span className="text-slate-500 block">Matched with: {connection.foundItemTitle}</span>
          </div>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-semibold">
            Status: {status}
          </span>
        </div>

        {/* Two-Sided Confirmation Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Side 1: Finder (Demo User B) */}
          <div className={`p-6 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-4 ${
            finderConfirmed
              ? 'border-emerald-500 bg-emerald-50/50'
              : currentUserId === 'user-b'
              ? 'border-blue-400 bg-blue-50/20'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Role: Finder
                </span>
                {currentUserId === 'user-b' && (
                  <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                    YOUR ACCOUNT
                  </span>
                )}
              </div>
              <h2 className="text-base font-bold text-slate-900">
                Demo User B (Finder)
              </h2>
              <p className="text-xs text-slate-600">
                Confirm when you have handed over the item to the rightful owner.
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => toggleConfirmation(connection.id, 'finder')}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 min-h-[46px] cursor-pointer ${
                  finderConfirmed
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : currentUserId === 'user-b'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                }`}
              >
                {finderConfirmed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>I RETURNED THE ITEM (CONFIRMED)</span>
                  </>
                ) : (
                  <span>I RETURNED THE ITEM</span>
                )}
              </button>

              {currentUserId === 'user-a' && !finderConfirmed && (
                <button
                  type="button"
                  onClick={() => switchDemoUser('user-b')}
                  className="w-full text-center text-[11px] text-blue-600 hover:underline font-medium cursor-pointer"
                >
                  Switch to Demo User B to confirm this step →
                </button>
              )}
            </div>
          </div>

          {/* Side 2: Person who lost it (Demo User A) */}
          <div className={`p-6 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-4 ${
            receiverConfirmed
              ? 'border-emerald-500 bg-emerald-50/50'
              : currentUserId === 'user-a'
              ? 'border-blue-400 bg-blue-50/20'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Role: Person Who Lost It
                </span>
                {currentUserId === 'user-a' && (
                  <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                    YOUR ACCOUNT
                  </span>
                )}
              </div>
              <h2 className="text-base font-bold text-slate-900">
                Demo User A (Owner)
              </h2>
              <p className="text-xs text-slate-600">
                Confirm once you have received and inspected your returned belonging.
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => toggleConfirmation(connection.id, 'receiver')}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 min-h-[46px] cursor-pointer ${
                  receiverConfirmed
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : currentUserId === 'user-a'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                }`}
              >
                {receiverConfirmed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>I RECEIVED THE ITEM (CONFIRMED)</span>
                  </>
                ) : (
                  <span>I RECEIVED THE ITEM</span>
                )}
              </button>

              {currentUserId === 'user-b' && !receiverConfirmed && (
                <button
                  type="button"
                  onClick={() => switchDemoUser('user-a')}
                  className="w-full text-center text-[11px] text-blue-600 hover:underline font-medium cursor-pointer"
                >
                  Switch to Demo User A to confirm receipt →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* State Display: Either waiting or RECONNECTED */}
        {!bothConfirmed && (finderConfirmed || receiverConfirmed) && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-800">
              <Clock className="w-4 h-4 animate-spin text-amber-600" />
              <span>Waiting for the other participant</span>
            </div>
            <p className="text-xs text-amber-700">
              One confirmation recorded ({finderConfirmed ? 'Finder confirmed' : 'Receiver confirmed'}). Status is currently <strong>AWAITING OTHER CONFIRMATION</strong>. Once both confirm, the item will be marked as RECONNECTED.
            </p>
          </div>
        )}

        {bothConfirmed && (
          <div className="p-6 bg-emerald-50 border-2 border-emerald-400 rounded-2xl text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-3xl">🎉</div>
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-emerald-950">
                ITEM RECONNECTED
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800 font-medium">
                Both participants confirmed that the item was returned.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate(`/verified-return/${connection.id}`)}
                className="py-3 px-6 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>VIEW VERIFIED RETURN</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Prototype explanation note */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700 block mb-1">Prototype Testing Affordance:</span>
          In this interactive demonstration, you can switch between <strong>Demo User A</strong> and <strong>Demo User B</strong>, or toggle either side directly, to demonstrate the full return verification loop on a single device.
        </div>
      </div>
    </div>
  );
};
