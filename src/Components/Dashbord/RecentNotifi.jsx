import React from 'react';

export default function RecentNotifications() {
  const notifications = [
    {
      id: 1,
      type: 'critical',
      title: 'High CPU Usage Alert',
      desc: 'Production VPS reached 92% capacity.',
      time: '10 mins ago',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fefa71" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert-icon lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>,
      iconBg: ' text-red-600',
    },
    {
      id: 2,
      type: 'warning',
      title: 'Backup Completed with Warnings',
      desc: 'WordPress Server partial backup generated.',
      time: '2 hours ago',
      icon:<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f2071f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert-icon lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      id: 3,
      type: 'info',
      title: 'System Maintenance Scheduled',
      desc: 'Enterprise Database cluster scheduled check.',
      time: '1 day ago',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d131c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings-icon lucide-settings"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>,
      iconBg: 'bg-blue-50 text-brand-blue',
    }
  ];

  return (
    <section className="glass-card shadow-lg rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-on-surface">Recent Notifications</h4>
        <button className="text-brand-blue text-xs hover:underline">Clear all</button>
      </div>
      <div className="space-y-4">
        {notifications.map((item) => (
          <div key={item.id} className="flex gap-4 p-3 rounded-xl hover:bg-surface-container-low transition-colors group relative cursor-pointer">
            <div className={`w-10 h-10 ${item.iconBg} rounded-xl flex items-center justify-center shrink-0`}>
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-on-surface truncate">{item.title}</p>
                <span className="text-[10px] text-on-surface-variant whitespace-nowrap">{item.time}</span>
              </div>
              <p className="text-[11px] text-on-surface-variant truncate mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}