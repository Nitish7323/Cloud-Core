import React from 'react';
import stats from './StatsRowData'

export default function StatsRow() {
 

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white/90 backdrop-blur-md border border-outline-variant rounded-2xl p-6 relative overflow-hidden group shadow-sm">
          {stat.active && <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue/5 rounded-bl-full group-hover:scale-110 transition-transform"></div>}
          <p className="text-sm text-on-surface-variant">{stat.title}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="text-3xl font-bold text-on-surface">{stat.value}</h3>
            {stat.change && <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${stat.active ? 'text-emerald-600 bg-emerald-50' : 'text-on-surface-variant bg-surface-container'}`}>{stat.change}</span>}
          </div>
          <div className="mt-4 flex items-center gap-2">
            {stat.badge ? (
              <span className="text-xs text-error font-medium">{stat.badge}</span>
            ) : (
              <>
                <span className={`material-symbols-outlined text-[18px] ${i === 1 ? 'text-brand-cyan' : 'text-brand-blue'}`}>{stat.footerIcon}</span>
                <span className="text-xs font-semibold text-on-surface-variant">{stat.footerText}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}