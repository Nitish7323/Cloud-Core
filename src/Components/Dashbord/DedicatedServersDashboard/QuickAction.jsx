import React from 'react'
import Icon from './ActionsData'


const QuickAction = () => {


    const actions = [
    { label: 'Manage IPs', icon: 'dns' },
    { label: 'CloudShield', icon: 'security' },
    { label: 'Action Logs', icon: 'history' },
    { label: 'Private Network', icon: 'lan' },
    { label: 'Performance', icon: 'analytics' },
    { label: 'Snapshots', icon: 'backup' },
  ];
  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-lg text-gray-900 mb-4">Dedicated Server Actions</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {actions.map((act, idx) => (
              <button
                key={idx}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all group"
              >
                <Icon
                  name={act.icon}
                  className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform"
                />
                <span className="text-xs font-bold mt-2 text-gray-900">{act.label}</span>
              </button>
            ))}
          </div>
        </div>
    </div>
  )
}

export default QuickAction
