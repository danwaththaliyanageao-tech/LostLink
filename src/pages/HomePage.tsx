import React from 'react';
import { useApp } from '../context/AppContext';
import { ItemCard } from '../components/ItemCard';
import { Search, ArrowRight, ShieldCheck, CheckCircle2, Award, Users, AlertCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate, items, noticeAccepted } = useApp();

  const handleLostClick = () => {
    if (!noticeAccepted) {
      navigate('/notice');
    } else {
      navigate('/report/lost');
    }
  };

  const handleFoundClick = () => {
    navigate('/report/found');
  };

  const recentItems = items.slice(0, 3);

  return (
    <div className="space-y-16 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-md border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Sri Lanka Civic Connection Platform
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                LOST<span className="text-blue-600">LINK</span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                Connecting people behind lost &amp; found belongings.
              </p>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Lost something? Found something? LostLink helps the people involved discover and connect with each other across Sri Lanka.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleLostClick}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 min-h-[48px] active:scale-98"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                <span>I LOST SOMETHING</span>
              </button>

              <button
                onClick={handleFoundClick}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 min-h-[48px] active:scale-98"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span>I FOUND SOMETHING</span>
              </button>

              <button
                onClick={() => navigate('/browse')}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors flex items-center justify-center gap-2 min-h-[48px]"
              >
                <Search className="w-4 h-4 text-slate-500" />
                <span>SEARCH LOST &amp; FOUND</span>
              </button>
            </div>

            {/* Trust disclaimer micro-note */}
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                Privacy-first prototype. No police case data, NIC, or banking credentials collected.
              </span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-16/10 lg:aspect-4/3 bg-slate-100">
              <img
                src="/src/assets/images/hero_community_return_1790927487152.jpg"
                alt="Community member returning an everyday item"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-5">
                <div className="text-white text-xs space-y-1">
                  <div className="font-semibold text-slate-100 flex items-center gap-1.5">
                    <span>Ordinary Belongings · Community Handover</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-snug">
                    Helping students, commuters, and everyday citizens discover matches and reunite safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Journey Flow Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600">
            The LostLink Journey
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How LostLink Works
          </p>
          <p className="text-sm text-slate-600">
            A simple, transparent 4-step path to reconnect people with their belongings.
          </p>
        </div>

        {/* Stepper Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Step 1 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">01. REPORT</span>
              <h3 className="text-base font-bold text-slate-900">Tell LostLink</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tell LostLink what was lost or found with general locations and non-sensitive details.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-rose-600">
              🔴 Lost / 🟢 Found Forms
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">02. DISCOVER</span>
              <h3 className="text-base font-bold text-slate-900">Search Reports</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Search reports by category, Sri Lankan location (Fort, Pettah, Kandy), and date.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-blue-600">
              🔎 Filterable Directory
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">03. CONNECT</span>
              <h3 className="text-base font-bold text-slate-900">Private Chat</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Find a potential match and connect with the other person without exposing phone numbers.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-indigo-600">
              💬 Privacy-Preserving
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">04. RECONNECT</span>
              <h3 className="text-base font-bold text-slate-900">Mutual Confirm</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Both participants confirm when the item has been returned to receive a Verified Return.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-emerald-600">
              🎉 2-Sided Confirmation
            </div>
          </div>
        </div>

        {/* Linear Stepper Representation */}
        <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 text-center font-mono text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
          REPORT <span className="text-slate-400">→</span> DISCOVER <span className="text-slate-400">→</span> CONNECT <span className="text-slate-400">→</span> RETURN <span className="text-slate-400">→</span> CONFIRM <span className="text-slate-400">→</span> RECONNECT
        </div>
      </section>

      {/* Why LostLink? Section */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Civic Mission
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Why LostLink?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900">One place to search</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Instead of checking multiple scattered social media posts, WhatsApp groups, and university notice boards, find structured reports in one Sri Lankan platform.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="text-base font-bold text-slate-900">Connect both sides</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Help people who lost belongings discover people who found them, enabling private, respectful verification without public doxxing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="text-base font-bold text-slate-900">Recognize helpful finders</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Successful confirmed returns can receive a community LostLink Verified Return recognition, honoring honest citizens who return items.
            </p>
          </div>
        </div>
      </section>

      {/* Two Direct Action Banners */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lost Box */}
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold text-rose-800 uppercase tracking-wider">
              🔴 Lost something?
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Search reported found items
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Browse items found in Fort, Pettah, bus terminals, and university grounds to see if someone has already posted yours.
            </p>
          </div>
          <button
            onClick={() => navigate('/browse?type=found')}
            className="w-full sm:w-auto self-start px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>SEARCH FOUND ITEMS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Found Box */}
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold text-emerald-800 uppercase tracking-wider">
              🟢 Found something?
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              Report it so the person has a way to find it
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Report it so the person who lost it has another way to find it. Keep identifying details private until you connect.
            </p>
          </div>
          <button
            onClick={handleFoundClick}
            className="w-full sm:w-auto self-start px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>REPORT FOUND ITEM</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Recent Activity Showcase */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Recent Activity
            </h2>
            <p className="text-2xl font-bold text-slate-900">
              Latest Demo Reports
            </p>
          </div>
          <button
            onClick={() => navigate('/browse')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <span>Browse all listings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Police Notice Highlight */}
      <section className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900">
            <span className="font-bold text-sm block mb-0.5">Important Public Disclaimer</span>
            LostLink only facilitates community connections. For stolen property, emergency matters, or legal issues, please notify Sri Lanka Police or the relevant authority.
          </div>
        </div>
        <button
          onClick={() => navigate('/notice')}
          className="shrink-0 px-4 py-2 text-xs font-semibold text-amber-950 bg-amber-200 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap"
        >
          Read Authority Notice
        </button>
      </section>
    </div>
  );
};
