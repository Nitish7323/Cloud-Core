import React from 'react'
import Icon from './ActionsData'

const RecommendationBanner = () => {
  return (
    <div>
      <div className="bg-gradient-to-br mb-5 from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="auto_awesome" className="w-5 h-5 text-white" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                  System Recommendation
                </span>
              </div>
              <h4 className="font-bold text-lg mb-2">Performance Upgrade Available</h4>
              <p className="text-sm opacity-90 mb-4">
                "Virtualization Host" (DS-USA-112) is consistently operating at 81% RAM capacity. Adding 128GB extra memory will reduce host swapping and improve VM stability.
              </p>
              <button className="bg-white text-blue-700 px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-opacity-90 transition-all shadow-sm">
                Review Upgrade Options
              </button>
            </div>
            {/* Background Memory Watermark Icon */}
            <div className="absolute -bottom-8 -right-8 text-white/10 pointer-events-none">
              <Icon name="memory" className="w-40 h-40" />
            </div>
          </div>

          {/* Dark Infrastructure CTA */}
          <div className="bg-slate-900 rounded-xl p-6 text-white flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h4 className="font-bold text-lg mb-2">Need More Dedicated Infrastructure?</h4>
              <p className="text-sm text-slate-300 mb-4">
                Scale your enterprise workloads with our next-gen bare metal servers. Custom builds available with 24-hour provisioning.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Icon name="verified" className="w-4 h-4 text-green-400" />
                  <span className="text-xs font-medium">99.99% Uptime SLA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="verified" className="w-4 h-4 text-green-400" />
                  <span className="text-xs font-medium">No Setup Fees</span>
                </div>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-xs whitespace-nowrap hover:bg-blue-700 transition-colors shadow-sm">
              Build Custom Server
            </button>
          </div>
    </div>
  )
}

export default RecommendationBanner
