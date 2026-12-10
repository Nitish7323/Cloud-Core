import React from 'react'
import serverStats from "./ServerStatsData";

const ServerStats = () => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {serverStats.map((stat) => (
    <div 
      key={stat.id} 
      className="bg-white p-6 rounded-xl border border-[#c5c6ce] shadow-[0px_4px_20px_rgba(0,0,0,0.05)] flex flex-col justify-between"
    >
      <p className="text-[#44474d] text-xs font-semibold uppercase tracking-wider font-['Inter']">
        {stat.title}
      </p>
      
      <div className="flex items-end justify-between mt-2">
        <h3 className={`text-3xl font-bold font-['Plus_Jakarta_Sans'] ${stat.valueColor}`}>
          {stat.value}
        </h3>
        
        <div className={`${stat.iconColor} ${stat.iconBg} p-2 rounded-lg`}>
          <span className="material-symbols-outlined text-[24px]">
            {stat.icon}
          </span>
        </div>
      </div>
    </div>
  ))}
</div>
    </div>
  )
}

export default ServerStats
