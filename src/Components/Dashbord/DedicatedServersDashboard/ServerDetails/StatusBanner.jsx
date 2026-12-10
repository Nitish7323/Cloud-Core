import React from 'react'

const StatusBanner = () => {
      const metrics = [
    { label: "Uptime", value: "99.99%" },
    { label: "Last Reboot", value: "18 days ago" },
    { label: "Monitoring", value: "Active" },
    { label: "DDoS Protection", value: "Enabled" },
  ];
  return (
    <div>
         <div className="bg-green-50 border  border-green-200 rounded-2xl px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
          <span className="material-symbols-outlined">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ff4c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-green-800">Server is running normally</p>
          <p className="text-xs text-green-600">All systems operational. No active threats detected.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:flex lg:items-center gap-x-8 gap-y-2">
        {metrics.map((item, index) => (
          <div key={index}>
            <p className="text-[10px] uppercase font-bold text-green-600/70">{item.label}</p>
            <p className="text-sm font-bold text-green-800">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default StatusBanner

