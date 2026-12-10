import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationData } from './navigationData';

export default function SidebarNavigation() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 mt-3 top-0 h-full w-64 bg-primary-container flex flex-col py-6 z-50 text-on-primary-container transition-all">
      {/* Brand Logo Header */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-lg"></span>
        </div>
        <div>
          <h1 className="font-title-lg text-title-lg font-bold text-white leading-tight">
            {/* Enter Brand Name Here */}
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-on-primary-container opacity-60">
            {/* Sub-label here */}
          </p>
        </div>
      </div>

      {/* Navigation Scrollable Body */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar space-y-1">
        
        {/* Core Dashboard Link */}
        {(() => {
          const isDashboardActive = location.pathname === '/dashboard' || location.pathname === '/';
          return (
            <Link
              to="/dashboard"
              className={`w-[calc(100%-16px)] flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-all text-left group ${
                isDashboardActive
                  ? 'text-black bg-blue-600/20 text-on-secondary-fixed scale-[0.98] font-semibold'
                  : 'text-on-primary-container hover:bg-on-primary-fixed-variant/20'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center text-current">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard">
                  <rect width="7" height="9" x="3" y="3" rx="1"/>
                  <rect width="7" height="5" x="14" y="3" rx="1"/>
                  <rect width="7" height="9" x="14" y="12" rx="1"/>
                  <rect width="7" height="5" x="3" y="16" rx="1"/>
                </svg>
              </div>
              <span className="font-label-md text-label-md">Dashboard</span>
            </Link>
          );
        })()}

        {/* Dynamic Mapping for Categories and Links */}
        {navigationData.map((item, index) => {
          if (item.type === 'category') {
            return (
              <div key={`cat-${index}`} className="mt-4 px-6 mb-2">
                <span className="text-[10px] font-bold uppercase text-on-primary-container opacity-50 tracking-wider">
                  {item.title}
                </span>
              </div>
            );
          }

          // Dynamic URL check
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path || index}
              to={item.path || '#'}
              className={`w-[calc(100%-16px)] flex items-center gap-3 px-4 py-3 rounded-lg mx-2 transition-all text-left group ${
                isActive
                  ? 'text-[#00174b] bg-[#dbe1ff] font-semibold scale-[0.98]' 
                  : 'text-on-primary-container hover:bg-on-primary-fixed-variant/20'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center text-current">
                {item.icon}
              </div>
              <span className="text-sm font-label-md text-label-md">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Footer Profile */}
      <div className="mt-auto px-4 pt-6 border-t border-white/10">
        <div className="flex items-center gap-3 p-2 bg-white/5 rounded-xl">
          <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary-container font-bold shrink-0">
            RS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Rahul Sharma</p>
            <p className="text-[10px] text-on-primary-container truncate">
              RS Digital Solutions
            </p>
          </div>
          <button 
            type="button" 
            aria-label="Logout" 
            className="flex items-center justify-center text-on-primary-container hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out">
                <path d="m16 17 5-5-5-5"/>
                <path d="M21 12H9"/>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}