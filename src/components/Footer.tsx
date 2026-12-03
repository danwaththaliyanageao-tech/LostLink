import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, ExternalLink, Heart } from 'lucide-react';
import { LostLinkLogo } from './LostLinkLogo';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-24 md:pb-12 mt-16 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <LostLinkLogo size="md" variant="light" showTagline={true} />
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Connecting people behind lost &amp; found belongings across Sri Lanka. A university startup prototype helping communities reconnect people with everyday items safely.
            </p>
            <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700/80 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                <span>Notice on Official Authority & Boundaries</span>
              </div>
              <p className="text-slate-400 leading-normal">
                LostLink is a connection tool only. It does not handle police reports, legal investigations, official property holding, or ownership disputes.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => navigate('/browse')}
                  className="hover:text-white transition-colors"
                >
                  Search Lost & Found
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/report/lost')}
                  className="hover:text-white transition-colors text-rose-300"
                >
                  Report Lost Belonging
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/report/found')}
                  className="hover:text-white transition-colors text-emerald-300"
                >
                  Report Found Belonging
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/my-reports')}
                  className="hover:text-white transition-colors"
                >
                  My Active Reports
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/connections')}
                  className="hover:text-white transition-colors"
                >
                  Connection Messages
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Legal Guidance */}
          <div>
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Trust & Guidelines
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => navigate('/notice')}
                  className="hover:text-white transition-colors text-amber-300 flex items-center gap-1"
                >
                  <span>Police / Authority Notice</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/safety')}
                  className="hover:text-white transition-colors"
                >
                  Safety & Privacy Guidelines
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/verified-return/conn-3')}
                  className="hover:text-white transition-colors"
                >
                  Verified Return Sample
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/profile')}
                  className="hover:text-white transition-colors"
                >
                  User Profile
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            © {new Date().getFullYear()} LostLink Prototype · Built for Sri Lankan University Startup Presentation.
          </p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Community-driven public-service platform</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline mx-1" />
            <span>Sri Lanka</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
