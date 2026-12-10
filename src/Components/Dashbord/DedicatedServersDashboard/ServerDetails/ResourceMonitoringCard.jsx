import React, { useState } from 'react'


const ResourceMonitoringCard = () => {
    const [metric, setMetric] = useState("CPU");
  return (
    <div>
    <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-cyan-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1afff0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-no-axes-combined-icon lucide-chart-no-axes-combined"><path d="M12 16v5"/><path d="M16 14.639V21"/><path d="M20 10.656V21"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18.463V21"/><path d="M8 14.656V21"/></svg>
          </span>
          Resource Monitoring
        </h3>
        <div className="flex bg-[#f1f3ff] p-1 rounded-xl gap-1">
          {["CPU", "RAM", "Disk", "Network"].map((item) => (
            <button
              key={item}
              onClick={() => setMetric(item)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                metric === item
                  ? "bg-white text-[#0051d5] shadow-sm"
                  : "text-[#44474d] hover:text-[#141b2c]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full relative mb-6">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 200">
          <defs>
            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,150 Q50,140 100,160 T200,130 T300,100 T400,140 T500,80 T600,110 T700,150 T800,100 T900,40 T1000,120 L1000,200 L0,200 Z"
            fill="url(#chartGradient)"
          />
          <path
            d="M0,150 Q50,140 100,160 T200,130 T300,100 T400,140 T500,80 T600,110 T700,150 T800,100 T900,40 T1000,120"
            fill="none"
            stroke="#2563EB"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <circle cx="900" cy="40" fill="#2563EB" r="6" />
          <circle cx="900" cy="40" fill="#2563EB" fillOpacity="0.1" r="12" />
        </svg>

        <div className="absolute top-[30px] left-[88%] transform -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded shadow-lg">
          Peak: 78%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 p-4 bg-[#f1f3ff]/50 rounded-2xl">
        <div className="text-center">
          <p className="text-[#44474d] text-xs font-medium">Current</p>
          <p className="text-2xl font-bold text-[#141b2c]">38%</p>
        </div>
        <div className="text-center border-x border-[#c5c6ce]">
          <p className="text-[#44474d] text-xs font-medium">Avg (24h)</p>
          <p className="text-2xl font-bold text-[#141b2c]">42%</p>
        </div>
        <div className="text-center">
          <p className="text-[#44474d] text-xs font-medium">Peak (24h)</p>
          <p className="text-2xl font-bold text-[#ba1a1a]">78%</p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default ResourceMonitoringCard
