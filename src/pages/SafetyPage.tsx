import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, ShieldAlert, Lock, AlertTriangle, Check, X, MapPin } from 'lucide-react';

export const SafetyPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 space-y-10">
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 text-blue-600" />
          <span>Public Safety &amp; Trust Guidelines</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Safety &amp; Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Clear operating principles, privacy protections, and user safety standards for the LostLink community across Sri Lanka.
        </p>
      </div>

      {/* Section 1: LostLink's Role */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          LostLink's Role
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          LostLink helps people discover and connect with potential lost-and-found matches. We provide a structured, privacy-preserving digital bridge so people who lost ordinary belongings can connect with community finders who want to do the right thing.
        </p>
      </section>

      {/* Section 2: What LostLink Does NOT Do */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          What LostLink Does Not Do
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          To maintain transparency and prevent confusion, LostLink operates within strictly defined non-legal boundaries:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">No Police Investigations</span>
              <span className="text-slate-600">We do not investigate crimes, track stolen goods, or replace official law enforcement reports.</span>
            </div>
          </div>

          <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">No Legal Ownership Decisions</span>
              <span className="text-slate-600">LostLink does not certify ownership, titles, or legal validity of claims.</span>
            </div>
          </div>

          <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">No Police Case Tracking</span>
              <span className="text-slate-600">We do not collect or monitor police station entry numbers or case progress.</span>
            </div>
          </div>

          <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">No Physical Item Handling</span>
              <span className="text-slate-600">LostLink never stores, couriers, or physically accepts lost belongings.</span>
            </div>
          </div>

          <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5 sm:col-span-2">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">No Dispute Resolution or Arbitrations</span>
              <span className="text-slate-600">In the event of disagreement or conflicting claims, parties must refer the matter to appropriate local civil or police authorities.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Protect Yourself */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <h2 className="text-xl font-bold text-slate-900">
            Protect Yourself
          </h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          When participating in conversations on LostLink, adhere to strict privacy safeguards:
        </p>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700">
          <div className="font-bold text-slate-900">Never share the following with anyone:</div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none pt-1">
            <li className="flex items-center gap-2 text-rose-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Passwords or account credentials</span>
            </li>
            <li className="flex items-center gap-2 text-rose-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>One-Time Passwords (OTPs)</span>
            </li>
            <li className="flex items-center gap-2 text-rose-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Bank card numbers, CVVs, or PINs</span>
            </li>
            <li className="flex items-center gap-2 text-rose-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Full National Identity Card (NIC) numbers</span>
            </li>
            <li className="flex items-center gap-2 text-rose-700 font-medium sm:col-span-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Exact private home addresses or personal schedules</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Section 4: Potential Matches & Return Arrangements */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          Potential Matches &amp; Verification
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          "LostLink does not determine legal ownership. Participants are responsible for appropriate verification and return arrangements."
        </p>
        <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 space-y-2 text-xs text-blue-950">
          <div className="font-bold flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Recommended Handover Protocols in Sri Lanka:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            <li>Arrange in-person handovers during daylight hours in populated public areas.</li>
            <li>Ideal venues include university security counters, passenger information desks at Colombo Fort or Kandy Railway Stations, or post office lobbies.</li>
            <li>Never send advance courier fees, money transfers, or cash deposits to anyone promising delivery.</li>
            <li>Inspect the item thoroughly on-site before confirming receipt.</li>
          </ul>
        </div>
      </section>

      {/* Section 5: Police & Authority Matters */}
      <section className="bg-amber-50 rounded-2xl border border-amber-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-700" />
          <h2 className="text-lg font-bold">
            Police / Authority Matters
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
          "For suspected theft, criminal matters, or situations requiring official intervention, follow the relevant police/authority process."
        </p>
        <p className="text-xs text-amber-900 leading-relaxed">
          If you believe an item was stolen rather than misplaced, or if you encounter suspicious or extortionate behavior, report the matter directly to the nearest Sri Lanka Police station or community policing desk.
        </p>

        <div className="pt-2">
          <button
            onClick={() => navigate('/notice')}
            className="px-4 py-2 rounded-lg bg-amber-900 text-amber-100 hover:bg-amber-950 text-xs font-semibold transition-colors"
          >
            Review Authority Notice
          </button>
        </div>
      </section>
    </div>
  );
};
