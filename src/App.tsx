/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { NotificationToast } from './components/NotificationToast';

import { HomePage } from './pages/HomePage';
import { NoticePage } from './pages/NoticePage';
import { SelectPage } from './pages/SelectPage';
import { ReportLostPage } from './pages/ReportLostPage';
import { ReportFoundPage } from './pages/ReportFoundPage';
import { BrowsePage } from './pages/BrowsePage';
import { ItemDetailPage } from './pages/ItemDetailPage';
import { MatchPage } from './pages/MatchPage';
import { ConnectionPage } from './pages/ConnectionPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { VerifiedReturnPage } from './pages/VerifiedReturnPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { ConnectionsPage } from './pages/ConnectionsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SafetyPage } from './pages/SafetyPage';

const AppContent: React.FC = () => {
  const { currentRoute } = useApp();

  const renderCurrentView = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage />;
      case '/notice':
        return <NoticePage />;
      case '/select':
        return <SelectPage />;
      case '/report/lost':
        return <ReportLostPage />;
      case '/report/found':
        return <ReportFoundPage />;
      case '/browse':
        return <BrowsePage />;
      case '/item':
        return <ItemDetailPage />;
      case '/match':
        return <MatchPage />;
      case '/connect':
        return <ConnectionPage />;
      case '/confirmation':
        return <ConfirmationPage />;
      case '/verified-return':
        return <VerifiedReturnPage />;
      case '/my-reports':
        return <MyReportsPage />;
      case '/connections':
        return <ConnectionsPage />;
      case '/profile':
        return <ProfilePage />;
      case '/safety':
        return <SafetyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="dark-theme min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {renderCurrentView()}
      </main>
      <Footer />
      <MobileNav />
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
