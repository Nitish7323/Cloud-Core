import React from 'react';

export default function ResourceAndServices() {

  const quickServices = [
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e3cff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building2-icon lucide-building-2"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>, title: 'Business Hosting' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e3cff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe-icon lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>, title: 'WP Hosting' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e3cff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail-icon lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>, title: 'Business Email' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e3cff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-lock-icon lucide-user-lock"><path d="M19 16v-2a2 2 0 0 0-4 0v2"/><path d="M9.5 15H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><rect x="13" y="16" width="8" height="5" rx=".899"/></svg>, title: 'SSL Certificate' }
  ];

  return (
    <div className="grid grid-cols-1  md:grid-cols-2 gap-6">
      {/* Resource Analytics Sparkline Chart Container */}
      <section className="bg-white/90 shadow-lg backdrop-blur-md border border-outline-variant rounded-2xl p-6 ">
        <div className="flex items-center justify-between mb-6">
          <h4 className="font-bold text-on-surface">Resource Usage</h4>
          <select className="text-xs border-none bg-surface-container-low rounded-lg focus:ring-0">
            <option>Last 24 Hours</option>
            <option>Last 7 Days</option>
          </select>
        </div>
        <div className="h-32 w-full relative mb-4">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
            <path d="M0 35 L10 32 L20 38 L30 20 L40 25 L50 15 L60 18 L70 5 L80 12 L90 8 L100 10" fill="none" stroke="#2563EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke"></path>
            <path d="M0 35 L10 32 L20 38 L30 20 L40 25 L50 15 L60 18 L70 5 L80 12 L90 8 L100 10 V 40 H 0 Z" fill="url(#blueGradient)" opacity="0.1"></path>
            <defs>
              <linearGradient id="blueGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#2563EB', stopOpacity: 1 }}></stop>
                <stop offset="100%" style={{ stopColor: '#2563EB', stopOpacity: 0 }}></stop>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">Avg</p>
            <p className="text-lg font-bold text-on-surface">41%</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">Peak</p>
            <p className="text-lg font-bold text-brand-blue">76%</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">Current</p>
            <p className="text-lg font-bold text-emerald-500">42%</p>
          </div>
        </div>
      </section>

      {/* Services Sub-grid */}
      <section className="bg-white/90 backdrop-blur-md border border-outline-variant rounded-2xl p-6 shadow-sm">
        <h4 className="font-bold text-on-surface mb-6">My Services</h4>
        <div className="grid grid-cols-2 gap-3">
          {quickServices.map((srv, idx) => (
            <div key={idx} className="p-3 border border-outline-variant rounded-xl bg-white hover:border-brand-blue transition-colors cursor-pointer group">
              <span className="material-symbols-outlined text-brand-blue mb-2 block group-hover:scale-110 transition-transform">{srv.icon}</span>
              <p className="text-xs font-bold truncate">{srv.title}</p>
              <p className="text-[10px] text-on-surface-variant mt-1">Active</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}