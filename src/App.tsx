/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardView from './components/views/Dashboard';
import FacilitiesView from './components/views/Facilities';
import AnalyticsView from './components/views/Analytics';
import ReportingView from './components/views/Reporting';
import { View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'facilities':
        return <FacilitiesView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'reporting':
        return <ReportingView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-[#dde5d9] font-sans selection:bg-emerald-500 selection:text-neutral-900">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header currentView={currentView} />
        
        <main className="flex-1">
          {renderView()}
        </main>
      </div>

      {/* Decorative gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4" />
      </div>
    </div>
  );
}

