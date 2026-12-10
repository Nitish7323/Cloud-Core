import React from 'react'

const HardwareConfigCard = ({hardware}) => {
  return (
    <div>
      <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 shadow-sm">
      <h4 className="text-xs text-[#44474d] mb-4 uppercase tracking-wider font-bold">Hardware Configuration</h4>
      <ul className="space-y-4">
        {hardware.map((item, index) => (
          <li key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#75777e] text-lg">{item.icon}</span>
              <span className="text-sm text-[#141b2c]">{item.label}</span>
            </div>
            <span className="text-sm font-bold">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default HardwareConfigCard
