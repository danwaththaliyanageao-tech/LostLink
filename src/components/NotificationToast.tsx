import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, X } from 'lucide-react';

export const NotificationToast: React.FC = () => {
  const { notificationMessage, dismissNotification } = useApp();

  if (!notificationMessage) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-800 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-sm font-medium flex-1 leading-snug">
          {notificationMessage}
        </div>
        <button
          onClick={dismissNotification}
          className="text-slate-400 hover:text-white p-1 -mr-1 transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
