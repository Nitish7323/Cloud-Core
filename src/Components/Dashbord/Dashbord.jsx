import React from 'react';
import Header from './Header';
import StatsRow from './StatsRow';
import ActiveServers from './ActiveServers';
import ResourceAndServices from './ResourceAndServices';
import RecentInvoices from './RecentInvoices';
import SidebarNavigation from './SidebarNavigation';
import QuickActionsGrid from './QuickActionsGrid';
import BillingSummary from './BillingSummary';
import RecentNotifications from './RecentNotifi';
import SupportTickets from './SupportTickets';

export default function DashboardLayout() {
  return (
    <div className="text-on-surface bg-brand-bg min-h-screen font-sans">
      
      {/* 1. Sidebar Navigation Element */}
      <SidebarNavigation /> 

      {/* 2. Main content container compensates layout spacing with ml-64 */}
      <main className="ml-64 min-h-screen flex flex-col relative">
        <Header />
        
        {/* Page Canvas View */}
        <div className="p-6 lg:p-10 space-y-6">
          
          {/* Welcome Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">Welcome back, Rahul!</h2>
              <p className="text-on-surface-variant text-sm mt-1">Here is what's happening with your infrastructure today.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-outline-variant rounded-lg font-medium text-sm text-on-surface hover:bg-surface-container-low transition-colors">
                <span className="material-symbols-outlined text-[20px] flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-round-arrow-left-icon lucide-user-round-arrow-left w-5 h-5"><path d="m19 16-3 3"/><path d="M2 21a8 8 0 0 1 12.664-6.5"/><path d="M22 19h-6l3 3"/><circle cx="10" cy="8" r="5"/></svg>
                </span>
                Contact Support
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-700/80 text-white rounded-lg font-medium text-sm shadow-sm hover:opacity-95 transition-opacity">
                <span className="material-symbols-outlined text-[20px]">add</span>
                Add New Service
              </button>
            </div>
          </div>

          {/* Account Alert Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-4 animate-pulse">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbfbf9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert-icon lucide-triangle-alert w-5 h-5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900">Subscription Renewal Required</p>
              <p className="text-xs text-amber-700">Your VPS Business plan will expire in 7 days. Renew now to avoid service interruption.</p>
            </div>
            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700 transition-colors whitespace-nowrap">
              Renew Plan
            </button>
          </div>

          {/* Infrastructure Metrics Strip */}
          <StatsRow />

          {/* Integrated Dynamic Content Mesh Area */}
          <div className="grid grid-cols-12 gap-6 items-start">
            
            {/* Main Primary Operations Stream (Left 8-Column Grid Block) */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <ActiveServers />
              <ResourceAndServices />
              <RecentInvoices />
              
            </div>

            {/* Contextual Utilities Sidebar Stream (Right 4-Column Grid Block) */}
            <div className="col-span-12  lg:col-span-4 space-y-6">
              <QuickActionsGrid />
              <BillingSummary/>
              <RecentNotifications />
              <SupportTickets />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

