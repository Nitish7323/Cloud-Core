import React from 'react'

const TabsNav = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div>
      <div className="flex border-b border-[#c5c6ce] gap-8 overflow-x-auto scrollbar-none pt-4">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`pb-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              isActive
                ? "text-[#0051d5] border-b-2 border-[#0051d5] font-bold"
                : "text-[#44474d] hover:text-[#0051d5]"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
    </div>
  )
}

export default TabsNav
