import React from 'react'

const BreadCrumbHeader = ({server}) => {
  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <nav className="flex items-center gap-2 text-[#44474d] mb-2 text-xs font-medium">
          <span className="hover:text-[#0051d5] cursor-pointer">Dashboard</span>
          <span className="material-symbols-outlined text-xs">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0c0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
          </span>
          <span className="hover:text-[#0051d5] cursor-pointer">Dedicated Servers</span>
          <span className="material-symbols-outlined text-xs">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0c0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
          </span>
          <span className="font-bold text-[#141b2c]">{server.id}</span>
        </nav>

        <h2 className="text-2xl lg:text-3xl font-semibold flex items-center gap-3">
          {server.name}
          <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1">
            <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
            {server.status}
          </span>
        </h2>

        <p className="text-[#44474d] text-sm mt-1">
          Server ID: <span className="text-[#141b2c] font-semibold">{server.id}</span> | Plan:{" "}
          <span className="text-[#141b2c] font-semibold">{server.plan}</span> | Location:{" "}
          <span className="text-[#141b2c] font-semibold">{server.location}</span>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="bg-white border border-[#c5c6ce] px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f1f3ff] transition-colors">
          Open Support Ticket
        </button>
        <button className="p-2.5 border border-[#c5c6ce] rounded-xl hover:bg-[#f1f3ff] transition-colors">
          <span className="material-symbols-outlined flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0c0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ellipsis-vertical-icon lucide-ellipsis-vertical"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </span>
        </button>
      </div>
    </div>
    </div>
  )
}

export default BreadCrumbHeader

