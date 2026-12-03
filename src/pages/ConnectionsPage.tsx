import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, ArrowRight, CheckCircle2, Clock, Award, Shield, ArrowRightLeft, Bell } from 'lucide-react';

export const ConnectionsPage: React.FC = () => {
  const { connections, navigate, currentUserId, currentUser, switchDemoUser } = useApp();

  const getStateDescription = (status: string) => {
    switch (status) {
      case 'POTENTIAL MATCH':
        return 'Both parties have initiated contact. Use the private chat to verify identifying details.';
      case 'CONNECTED':
        return 'Active private conversation. Confirm safe handover details in a daylight public place.';
      case 'RETURN ARRANGED':
        return 'Handover arranged. Participants can meet safely and confirm return in the confirmation screen.';
      case 'AWAITING OTHER CONFIRMATION':
        return 'One participant has confirmed completion; waiting for mutual confirmation from both parties.';
      case 'RECONNECTED':
        return 'Reunion complete! Both participants confirmed. Verified Return certificate is ready.';
      default:
        return 'Active communication channel.';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'POTENTIAL MATCH':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'CONNECTED':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'RETURN ARRANGED':
      case 'AWAITING OTHER CONFIRMATION':
        return 'bg-purple-50 text-purple-800 border-purple-200';
      case 'RECONNECTED':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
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
            Viewing connections as: <strong className="text-white font-bold">{currentUser.displayName}</strong> ({currentUser.roleLabel})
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
      <div>
        <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
          Community Reunions
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My Connections
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Review potential matches, ongoing private discussions, and return confirmations.
        </p>
      </div>

      {/* Safety Notice Banner */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <Shield className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <p>
          All conversations protect phone numbers and personal contact information. Arrange handovers in public places (e.g. railway station counters, university foyers).
        </p>
      </div>

      {/* Connection Cards */}
      <div className="space-y-4">
        {connections.map((conn) => {
          const isReconnected = conn.status === 'RECONNECTED';

          // Perspective details
          const isLostOwner = currentUserId === 'user-a';
          const yourRoleLabel = isLostOwner ? 'Your role: Person who lost the item (Owner)' : 'Your role: Finder';
          const otherPartyDisplay = isLostOwner ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)';

          // Action required flags
          const needsUserAConfirmation = isLostOwner && conn.finderConfirmed && !conn.receiverConfirmed;
          const needsUserBConfirmation = !isLostOwner && (conn.status === 'RETURN ARRANGED' || conn.status === 'AWAITING OTHER CONFIRMATION') && !conn.finderConfirmed;
          const lastMsg = conn.messages[conn.messages.length - 1];
          const hasNewIncomingMsg = lastMsg && ((isLostOwner && lastMsg.sender === 'finder') || (!isLostOwner && lastMsg.sender === 'lost_person'));

          return (
            <div
              key={conn.id}
              className={`bg-white rounded-2xl border p-6 shadow-xs transition-all space-y-4 ${
                needsUserAConfirmation || needsUserBConfirmation
                  ? 'border-amber-400 ring-2 ring-amber-400/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${getStatusColor(conn.status)}`}>
                    {conn.status}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Ref: #{conn.id}</span>
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {yourRoleLabel}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  Last activity: {new Date(conn.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {/* Action Notification Banner on Card */}
              {needsUserAConfirmation && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 flex items-center justify-between gap-3 text-xs text-amber-900">
                  <div className="flex items-center gap-2 font-bold">
                    <Bell className="w-4 h-4 text-amber-600 animate-bounce" />
                    <span>Action Required: Demo User B has confirmed returning the item. Please confirm receipt!</span>
                  </div>
                  <button
                    onClick={() => navigate(`/confirmation/${conn.id}`)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-xs"
                  >
                    Confirm Receipt
                  </button>
                </div>
              )}

              {needsUserBConfirmation && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-300 flex items-center justify-between gap-3 text-xs text-amber-900">
                  <div className="flex items-center gap-2 font-bold">
                    <Bell className="w-4 h-4 text-amber-600 animate-bounce" />
                    <span>Action Required: Return arranged. Please confirm when you have returned the item!</span>
                  </div>
                  <button
                    onClick={() => navigate(`/confirmation/${conn.id}`)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-xs"
                  >
                    Confirm Return
                  </button>
                </div>
              )}

              {/* Items in Connection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className={`p-3 rounded-xl border space-y-1 ${
                  isLostOwner ? 'bg-rose-50/50 border-rose-200' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">
                    🔴 Lost Belonging {isLostOwner ? '(Your Item)' : ''}
                  </span>
                  <div className="font-bold text-slate-900 text-sm">
                    {conn.lostItemTitle}
                  </div>
                </div>

                <div className={`p-3 rounded-xl border space-y-1 ${
                  !isLostOwner ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">
                    🟢 Found Belonging {!isLostOwner ? '(Your Item)' : ''}
                  </span>
                  <div className="font-bold text-slate-900 text-sm">
                    {conn.foundItemTitle}
                  </div>
                </div>
              </div>

              {/* Connected With & State Explanation */}
              <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 text-xs text-slate-700 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div>
                    <strong>Connected with: </strong>
                    <span className="text-slate-900 font-semibold">{otherPartyDisplay}</span>
                  </div>
                  {hasNewIncomingMsg && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                      New message
                    </span>
                  )}
                </div>
                <div>
                  <strong>Status details: </strong>
                  {getStateDescription(conn.status)}
                </div>
                {conn.messages.length > 0 && (
                  <div className="text-[11px] text-slate-500 pt-1 border-t border-blue-100/60 truncate">
                    <strong>Latest message ({lastMsg.senderName}): </strong>
                    <span className="italic">"{lastMsg.text}"</span>
                  </div>
                )}
              </div>

              {/* Actions Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  <span>{conn.messages.length} messages in secure channel</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/connect/${conn.id}`)}
                    className="py-2 px-3.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Open Conversation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => navigate(`/confirmation/${conn.id}`)}
                    className="py-2 px-3.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Return Confirmation</span>
                  </button>

                  {isReconnected && (
                    <button
                      onClick={() => navigate(`/verified-return/${conn.id}`)}
                      className="py-2 px-3.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {connections.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
            <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-800">
                You don't have any connections yet.
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Search reported lost or found belongings to initiate a potential match connection.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => navigate('/browse')}
                className="px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs cursor-pointer"
              >
                SEARCH LOST &amp; FOUND
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
