import React from 'react'

const OverviewCardsGrid = ({cards}) => {
  return (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white border border-[#E4E7EC] rounded-2xl p-6 shadow-sm hover:-translate-y-0.5 transition-transform"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-[#44474d] text-xs font-medium">{card.title}</span>
            {card.icon === "pulse" ? (
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></div>
            ) : (
              <span className="material-symbols-outlined text-[#0051d5]">{card.icon}</span>
            )}
          </div>

          {card.percentage ? (
            <div className="flex items-center gap-4">
              <h4 className="text-2xl font-bold">{card.value}</h4>
              <div className="flex-grow bg-[#e9edff] h-2 rounded-full overflow-hidden">
                <div className={`${card.color} h-full rounded-full`} style={{ width: `${card.percentage}%` }}></div>
              </div>
            </div>
          ) : (
            <h4 className="text-2xl font-bold">{card.value}</h4>
          )}

          <p className="text-[#44474d] text-xs mt-1">{card.subtitle}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default OverviewCardsGrid
