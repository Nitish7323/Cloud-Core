import React, { useState } from 'react';
import ServerHealth from './ServerHealth';
import QuickAction from './QuickAction';
import Icon from './ActionsData'
import RecommendationBanner from './RecommendationBanner';



export default function ResourceMonitoring() {


  const [activeTab, setActiveTab] = useState('CPU');



  return (
    <div className="space-y-6 font-sans">
      {/* Top Section: Usage Chart & Health Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Usage Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-lg text-gray-900">
              Dedicated Infrastructure Usage
            </h4>
            
            {/* Filter Tabs */}
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {['CPU', 'RAM', 'Network'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                    activeTab === tab
                      ? 'bg-white shadow-sm text-blue-600'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Visualization Bars */}
          <div className="h-64 flex items-end gap-1 px-2 relative">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 text-[10px] text-gray-400">
              <div className="border-t border-dashed border-gray-200 w-full pt-1">100%</div>
              <div className="border-t border-dashed border-gray-200 w-full pt-1">75%</div>
              <div className="border-t border-dashed border-gray-200 w-full pt-1">50%</div>
              <div className="border-t border-dashed border-gray-200 w-full pt-1">25%</div>
              <div className="border-t border-dashed border-gray-200 w-full pt-1">0%</div>
            </div>

            <div className="flex-1 bg-blue-500/10 rounded-t h-[40%] hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[55%] hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[35%] hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[65%] hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[80%] hover:bg-blue-500/20 transition-colors border-t-2 border-blue-600"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[60%] hover:bg-blue-500/20 transition-colors"></div>
            <div className="flex-1 bg-blue-500/10 rounded-t h-[45%] hover:bg-blue-500/20 transition-colors"></div>
          </div>

          {/* Days Indicator */}
          <div className="flex justify-between mt-4 px-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        {/* Health Chart */}
        <ServerHealth/>

      </div>

      {/* Bottom Section: Server Actions & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Quick Actions Grid */}
        <QuickAction/>

        {/* Recommendations and Upgrades */}
        <div className="flex flex-col gap-6">
          
          {/* System Recommendation Banner */}
          <RecommendationBanner/>

        </div>

      </div>
    </div>
  );
}