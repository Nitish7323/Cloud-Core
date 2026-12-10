import React from 'react';

export default function QuickActionsGrid() {
  const actions = [
    {
      name: 'Reboot Nodes',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1927f0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw-icon lucide-rotate-ccw"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>,
      bgClass: 'bg-blue-50 text-brand-blue',
    },
    {
      name: 'Cloud Backup',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#85ffaf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-upload-icon lucide-cloud-upload"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>,
      bgClass: 'bg-cyan-50 text-brand-cyan',
    },
    {
      name: 'Firewall Rules',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffbc05" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-icon lucide-shield"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>,
      bgClass: 'bg-amber-50 text-amber-600',
    },
    {
      name: 'Upgrade Plan',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9771fe" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-plus-icon lucide-square-plus"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>,
      bgClass: 'bg-indigo-50 text-indigo-600',
    },
  ];

  return (
    <section className="glass-card shadow-lg rounded-2xl p-6">
      <h4 className="font-bold text-on-surface mb-6">Quick Actions</h4>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, idx) => (
          <button
            key={idx}
            className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-surface-container-high transition-colors group"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform ${action.bgClass}`}>
              <span className="material-symbols-outlined">{action.icon}</span>
            </div>
            <span className="text-xs font-bold text-on-surface">{action.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}