import React from 'react'

const NetworkInfoCard = ({network}) => {
  return (
    <div>
      <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 shadow-sm">
      <h4 className="text-xs text-[#44474d] mb-4 uppercase tracking-wider font-bold">Network Information</h4>
      <ul className="space-y-4">
        {network.map((item, index) => (
          <li key={index} className="flex items-center justify-between">
            <span className="text-sm text-[#141b2c]">{item.label}</span>
            <span
              className={`text-sm font-bold ${
                item.isAction ? "text-[#0051d5] cursor-pointer hover:underline" : ""
              }`}
            >
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default NetworkInfoCard
