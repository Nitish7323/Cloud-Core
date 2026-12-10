import React from 'react'

const FiltersToolbaar = () => {
  return (
    <div>
      <div className="p-5    border-[#c5c6ce] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 font-['Inter']">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#44474d] text-[18px]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#090806" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg> </span>
                  <input 
                    className="border border-[#c5c6ce] rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-[#2563EB] focus:border-[#2563EB] outline-none w-64 text-[#141b2c]" 
                    placeholder="Filter servers..." 
                    type="text" 
                  />
                </div>
                <select className="border border-[#c5c6ce] rounded-lg py-2 px-4 text-sm bg-white focus:ring-[#2563EB] text-[#141b2c] outline-none">
                  <option>All Status</option>
                  <option>Running</option>
                  <option>Provisioning</option>
                  <option>Suspended</option>
                </select>
                <select className="border border-[#c5c6ce] rounded-lg py-2 px-4 text-sm bg-white focus:ring-[#2563EB] text-[#141b2c] outline-none">
                  <option>All Locations</option>
                  <option>Ashburn, VA</option>
                  <option>Frankfurt, DE</option>
                  <option>Mumbai, IN</option>
                </select>
                <button className="flex items-center gap-1 text-[#44474d] hover:text-[#000000] text-xs font-bold ml-2">
                  <span className="material-symbols-outlined text-[18px]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#090806" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-filter-icon lucide-list-filter"><path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/></svg>
                  </span>
                  More Filters
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex border border-[#c5c6ce] rounded-lg overflow-hidden">
                  <button className="px-3 py-2 bg-[#dbe1ff] text-[#00174b]">
                    <span className="material-symbols-outlined text-[18px] flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#090806" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-table-properties-icon lucide-table-properties"><path d="M15 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/></svg>
                    </span>
                  </button>
                  <button className="px-3 py-2 bg-white text-[#44474d] hover:bg-[#f1f3ff] transition-colors">
                    <span className="material-symbols-outlined text-[18px] flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#090806" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
                    </span>
                  </button>
                </div>
                <div className="h-6 w-px bg-[#c5c6ce]"></div>
                <div className="flex items-center gap-2">
                  <span className="text-[#44474d] text-xs font-semibold">Sort:</span>
                  <select className="border-none bg-transparent text-xs font-bold text-[#000000] focus:ring-0 cursor-pointer outline-none">
                    <option>Status</option>
                    <option>Name A-Z</option>
                    <option>Renewal Date</option>
                  </select>
                </div>
              </div>
            </div>
    </div>
  )
}

export default FiltersToolbaar
