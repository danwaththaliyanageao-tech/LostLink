import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Calendar, Award, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { userProfile, navigate } = useApp();

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
          User Account
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Your community identity and participation record on LostLink.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-b border-slate-100 pb-6">
          <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center text-xl font-bold">
            {userProfile.displayName.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">
              {userProfile.displayName}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {userProfile.city}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Joined {userProfile.memberSince}
              </span>
            </div>
          </div>
        </div>

        {/* Contact info (masked for privacy) */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Masked Contact Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Email Address</span>
                <span className="font-mono font-medium text-slate-800">{userProfile.emailMasked}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Sri Lankan Mobile</span>
                <span className="font-mono font-medium text-slate-800">{userProfile.phoneMasked}</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-400">
            Contact information is masked to protect user identity and prevent unwanted solicitation.
          </p>
        </div>

        {/* Participation Stats Grid (No reputation scores or fake tier badges) */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Activity Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
              <span className="text-2xl font-mono font-extrabold text-slate-900 block tabular-nums">
                {userProfile.reportsCount}
              </span>
              <span className="text-xs font-semibold text-slate-600 block">
                Total Reports Filed
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
              <span className="text-2xl font-mono font-extrabold text-blue-600 block tabular-nums">
                {userProfile.successfulReunions}
              </span>
              <span className="text-xs font-semibold text-slate-600 block">
                Successful Reunions
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
              <span className="text-2xl font-mono font-extrabold text-emerald-600 block tabular-nums">
                {userProfile.verifiedReturnsCount}
              </span>
              <span className="text-xs font-semibold text-slate-600 block">
                Verified Returns
              </span>
            </div>
          </div>
        </div>

        {/* Community Standard Disclaimer */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 space-y-1">
          <span className="font-semibold text-slate-700 block">Privacy &amp; Reputation Standard:</span>
          <p>
            LostLink does NOT calculate gamified trust scores, credit scores, or badges such as "verified owner". Every participant must perform their own checks when verifying potential matches.
          </p>
        </div>

        {/* Quick Nav Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => navigate('/my-reports')}
            className="flex-1 py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>Manage My Reports</span>
          </button>
          <button
            onClick={() => navigate('/connections')}
            className="flex-1 py-2.5 px-4 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Check Active Chats</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
