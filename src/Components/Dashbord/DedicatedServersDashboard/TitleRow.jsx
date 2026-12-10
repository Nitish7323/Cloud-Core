import React from 'react'

const TitleRow = () => {
  return (
    <div>
      <nav className="flex items-center gap-2 text-[#44474d] text-xs mb-4 font-['Inter']">
            <span className="hover:text-[#000000] cursor-pointer">Dashboard</span>
            <span className="material-symbols-outlined text-[14px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
            </span>
            <span className="text-[#000000] font-semibold">Dedicated Servers</span>
          </nav>

          {/* Title Row */}
          <div className="flex flex-col mb-5 md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#141b2c] tracking-tight font-['Plus_Jakarta_Sans']">Dedicated Servers</h2>
              <p className="text-[#44474d] text-sm mt-1 font-['Inter']">View, monitor and manage all your dedicated server infrastructure from one place.</p>
            </div>
            <div className="flex items-center gap-3 font-['Inter']">
              <button className="flex items-center gap-2 px-5 py-3 border border-[#c5c6ce] bg-white text-[#141b2c] rounded-lg text-sm hover:bg-[#f1f3ff] transition-colors shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
                <span className="material-symbols-outlined shadow-lg text-[20px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings-icon lucide-settings"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>
                </span>
                Configure Custom Server
              </button>
              <button className="flex items-center  gap-2 px-5 py-3 bg-[#2563EB] text-white rounded-lg text-sm hover:opacity-90 transition-all shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
                <span className="material-symbols-outlined text-[20px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fcfcfc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </span>
                Deploy New Server
              </button>
            </div>
          </div>

          {/* Expiry Warning Callout */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between font-['Inter']">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-700">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffae00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert-icon lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                </span>
              </div>
              <div>
                <p className="font-bold text-amber-900 text-sm">Server Renewal Required</p>
                <p className="text-amber-800 text-xs mt-0.5">Your server <span className="font-bold text-amber-900 uppercase">DS-IND-204</span> is expiring in 5 days (Nov 24, 2024).</p>
              </div>
            </div>
            <button className="bg-amber-700 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-amber-800 transition-colors">
              Renew Now
            </button>
          </div>
    </div>
  )
}

export default TitleRow
