import React from 'react';
import servers from './ActiveServersData'

export default function ActiveServers() {
 

  return (
    <section className="bg-white/90 backdrop-blur-md  border-outline-variant rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 shadow border-outline-variant flex items-center justify-between">
        <h4 className="font-display text-lg font-bold text-on-surface">Active Servers</h4>
        <button className="text-brand-blue text-sm font-medium hover:underline">View all nodes</button>
      </div>
      <div className="divide-y divide-outline-variant">
        {servers.map((server, idx) => (
          <div key={idx} className="p-6 flex flex-col md:flex-row md:items-center gap-6 group hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-4 flex-1">
              <div className={`w-[48px] h-[48px] rounded-xl flex items-center justify-center shrink-0 ${server.iconBg}`}>
                <span className="material-symbols-outlined text-3xl">{server.icon}</span>
              </div>
              <div className="min-w-0">
                <h5 className="font-bold text-on-surface truncate">{server.name}</h5>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className={`w-2 h-2 rounded-full ${server.statusColor}`}></span>
                  {server.type} • {server.ip}
                </div>
              </div>
            </div>
            
            <div className={`flex items-center gap-8 flex-1 ${server.isMaintenance ? 'opacity-50' : ''}`}>
              <div className="flex-1 min-w-[100px]">
                <div className="flex justify-between text-[10px] mb-1 font-bold">
                  <span>CPU</span>
                  <span>{server.isMaintenance ? '--' : `${server.cpu}%`}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-blue rounded-full" style={{ width: `${server.cpu}%` }}></div>
                </div>
              </div>
              <div className="flex-1 min-w-[100px]">
                <div className="flex justify-between text-[10px] mb-1 font-bold">
                  <span>RAM</span>
                  <span>{server.isMaintenance ? '--' : `${server.ram}%`}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-cyan rounded-full" style={{ width: `${server.ram}%` }}></div>
                </div>
              </div>
            </div>
            <button className="px-4 py-2 border border-outline-variant rounded-lg text-xs font-bold bg-white hover:shadow-sm transition-shadow">
              Manage Server
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}