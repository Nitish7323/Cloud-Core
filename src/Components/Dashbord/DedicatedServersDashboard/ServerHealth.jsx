import React from 'react'

const ServerHealth = () => {
  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col">
          <h4 className="font-bold text-lg text-gray-900 mb-6">Server Health</h4>
          <div className="flex-1 flex flex-col items-center justify-center">
            
            {/* Radial Donut Progress */}
            <div className="relative w-36 h-36">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  className="text-gray-100"
                  cx="72"
                  cy="72"
                  fill="transparent"
                  r="64"
                  stroke="currentColor"
                  strokeWidth="12"
                />
                <circle
                  className="text-green-500"
                  cx="72"
                  cy="72"
                  fill="transparent"
                  r="64"
                  stroke="currentColor"
                  strokeDasharray="402"
                  strokeDashoffset="60"
                  strokeWidth="12"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-3xl font-extrabold text-blue-900">85%</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">
                  Optimal
                </p>
              </div>
            </div>

            {/* Status Breakdowns */}
            <div className="w-full mt-8 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-600">Operational Servers</span>
                </div>
                <span className="text-sm font-bold text-gray-900">5</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm text-gray-600">Maintenance Mode</span>
                </div>
                <span className="text-sm font-bold text-gray-900">2</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-600">Critical Errors</span>
                </div>
                <span className="text-sm font-bold text-gray-900">1</span>
              </div>
            </div>

          </div>
        </div>
    </div>
  )
}

export default ServerHealth
