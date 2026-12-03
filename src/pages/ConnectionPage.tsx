import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Send, ShieldAlert, CheckCircle, ArrowRight, Lock, User, Info, ArrowRightLeft } from 'lucide-react';

export const ConnectionPage: React.FC = () => {
  const { routeParam, connections, sendMessage, markReturnArranged, navigate, currentUserId, currentUser, switchDemoUser } = useApp();
  const [inputText, setInputText] = useState('');

  const connection = connections.find((c) => c.id === routeParam) || connections[0];

  if (!connection) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Connection not found</h2>
        <button
          onClick={() => navigate('/connections')}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          View all connections
        </button>
      </div>
    );
  }

  const isLostOwner = currentUserId === 'user-a';
  const otherPartyDisplay = isLostOwner ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)';
  const otherPartyRole = isLostOwner ? 'Finder' : 'Person who lost the item';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(connection.id, inputText);
    setInputText('');
  };

  const handleArrangeReturn = () => {
    markReturnArranged(connection.id);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      {/* Demo Perspective Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-amber-400/20 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
            DEMO MODE
          </span>
          <span className="text-slate-300">
            Active sender: <strong className="text-white font-bold">{currentUser.displayName}</strong> ({currentUser.roleLabel})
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

      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/connections')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Connections</span>
        </button>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono bg-blue-50 text-blue-700 font-semibold mb-1">
              STATUS: {connection.status}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Potential Match Connection
            </h1>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              You are communicating as <strong className="text-blue-700">{currentUser.displayName}</strong> ({currentUser.roleLabel}).
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Connecting for <strong className="text-slate-700">{connection.lostItemTitle}</strong> ↔ <strong className="text-slate-700">{connection.foundItemTitle}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(connection.status === 'CONNECTED' || connection.status === 'POTENTIAL MATCH') && (
              <button
                onClick={handleArrangeReturn}
                className="px-3.5 py-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-semibold text-xs transition-colors cursor-pointer"
              >
                Mark Return Arranged
              </button>
            )}
            <button
              onClick={() => navigate(`/confirmation/${connection.id}`)}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <span>Return Confirmation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Explanation & Safety Notice */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>Privacy-Conscious Conversation</span>
          </div>
          <p className="leading-relaxed">
            You believe this report may be related to your lost/found item. Discuss the potential match privately. You can describe an identifying detail that was not publicly listed. LostLink does not claim legal ownership has been verified.
          </p>
          {connection.status === 'RETURN ARRANGED' && (
            <div className="p-2.5 bg-purple-50 rounded-lg border border-purple-200 text-purple-900 font-medium">
              <strong>Return Process: </strong> Participants can arrange an appropriate return process themselves. LostLink does not physically handle items, conduct investigations, or determine legal ownership.
            </div>
          )}
          <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 font-medium">
            <strong>Safety Reminder:</strong> Do not share passwords, OTPs, banking information, or unnecessary sensitive information. Never transfer advance courier fees to strangers.
          </div>
        </div>
      </div>

      {/* Chat Thread Interface */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[480px] overflow-hidden">
        {/* Chat Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs">
              <User className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">{otherPartyDisplay}</div>
              <div className="text-[11px] text-slate-500">{otherPartyRole} · Contact masked for privacy</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium">
              Active Channel
            </span>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
          {connection.messages.map((msg) => {
            const isMe =
              (currentUserId === 'user-a' && msg.sender === 'lost_person') ||
              (currentUserId === 'user-b' && msg.sender === 'finder');
            const isSystem = msg.sender === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} className="max-w-md mx-auto my-2 text-center">
                  <div className="inline-block p-3 rounded-xl bg-slate-100 border border-slate-200 text-[11px] text-slate-600 leading-normal">
                    <ShieldAlert className="w-3.5 h-3.5 text-blue-600 inline mr-1" />
                    {msg.text}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="text-[10px] text-slate-400 font-medium mb-1 px-1">
                  {isMe ? 'You' : msg.senderName} · {msg.timestamp}
                </div>
                <div
                  className={`max-w-xs sm:max-w-md px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? 'bg-blue-600 text-white rounded-br-xs shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            placeholder={`Type as ${currentUser.displayName} (e.g. verify detail or arrange meeting)...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Safe Handover Guidance Box */}
      <div className="bg-slate-100 rounded-xl p-4 border border-slate-200 text-xs text-slate-600 space-y-1">
        <span className="font-bold text-slate-800 block">Recommended Safe Handover Practice:</span>
        <p>
          Meet in daylight at a well-known public facility such as a university security desk, railway station inquiries counter, or public library foyer. Do not arrange handovers in isolated private locations.
        </p>
      </div>
    </div>
  );
};
