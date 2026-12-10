import React, { useState } from "react";
import serversData from './GridTableData'
import { Link } from 'react-router-dom';

export default function ServerTable() {
  const [expandedServers, setExpandedServers] = useState({});

  const toggleServerExpand = (id) => {
    setExpandedServers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="overflow-x-auto mb-5 font-bold">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#f1f3ff] text-[#44474d] text-xs font-bold uppercase tracking-wider font-['Inter']">
            <th className="px-6 py-4">Server</th>
            <th className="px-6 py-4">Configuration</th>
            <th className="px-6 py-4">IP &amp; Location</th>
            <th className="px-6 py-4">OS</th>
            <th className="px-6 py-4 min-w-[160px]">Resource Usage</th>
            <th className="px-6 py-4">Renewal</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#c5c6ce] font-['Inter']">
          {serversData.map((server) => {
            const isExpanded = !!expandedServers[server.id];
            const isProvisioning = server.status === 'Provisioning';

            return (
              <React.Fragment key={server.id}>
                {/* SERVER ROW */}
                <tr
                  className={`transition-colors ${
                    isExpanded ? 'bg-blue-50/30' : 'bg-white hover:bg-[#f1f3ff]/50'
                  }`}
                >
                  {/* Server Name & Expand Button */}
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      {isProvisioning ? (
                        <span className="material-symbols-outlined text-[#75777e] mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        </span>
                      ) : (
                        <button
                          onClick={() => toggleServerExpand(server.id)}
                          className="mt-1 text-[#2563EB]"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#090806"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>
                      )}
                     <div>
                     <p className="font-bold text-[#000000]">{server.name}</p>
                     <Link
                     to="/serverdetailsPage"
                     className="text-[12px] text-[#2563EB] hover:underline font-mono inline-block"
                     >
                     {server.id}
                    </Link>
                    </div>
                    </div>
                  </td>

                  {/* Configuration */}
                  <td className="px-6 py-4">
                    <p className="text-xs font-semibold text-[#141b2c]">{server.cpuName}</p>
                    <p className="text-[12px] text-[#44474d]">{server.specs}</p>
                  </td>

                  {/* IP & Location */}
                  <td className="px-6 py-4">
                    <p className={`text-xs font-mono ${isProvisioning ? 'italic text-[#44474d]' : 'text-[#141b2c]'}`}>
                      {server.ip}
                    </p>
                    <div className="flex items-center gap-1 text-[12px] text-[#44474d]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                      {server.location}
                    </div>
                  </td>

                  {/* OS */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-orange-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f2a202" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>
                      </span>
                      <span className="text-xs text-[#141b2c]">{server.os}</span>
                    </div>
                  </td>

                  {/* Resource Usage */}
                  <td className="px-6 py-4">
                    {isProvisioning ? (
                      <div className="w-full bg-[#c5c6ce]/30 h-2 rounded-full max-w-[140px]">
                        <div
                          className="bg-[#2563EB] h-2 rounded-full animate-pulse"
                          style={{ width: `${server.provisioningProgress}%` }}
                        ></div>
                      </div>
                    ) : (
                      <div className="space-y-2 max-w-[140px]">
                        <div className="flex justify-between text-[10px] font-bold uppercase text-[#44474d]">
                          <span>CPU</span>
                          <span>{server.cpuUsage}%</span>
                        </div>
                        <div className="w-full bg-[#c5c6ce]/30 h-1 rounded-full">
                          <div
                            className="bg-[#2563EB] h-1 rounded-full"
                            style={{ width: `${server.cpuUsage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[10px] font-bold uppercase text-[#44474d]">
                          <span>RAM</span>
                          <span>{server.ramUsage}%</span>
                        </div>
                        <div className="w-full bg-[#c5c6ce]/30 h-1 rounded-full">
                          <div
                            className={`h-1 rounded-full ${
                              server.ramUsage > 80 ? 'bg-amber-500' : 'bg-[#2563EB]'
                            }`}
                            style={{ width: `${server.ramUsage}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </td>

                  {/* Renewal */}
                  <td className="px-6 py-4">
                    {isProvisioning ? (
                      <span className="text-xs text-[#44474d]">--</span>
                    ) : (
                      <>
                        <div className="text-amber-700 font-semibold text-xs">{server.renewalDate}</div>
                        {server.renewalDaysLeft && (
                          <div className="text-[11px] text-amber-600 bg-amber-50 px-2 rounded-full inline-block mt-1">
                            {server.renewalDaysLeft}
                          </div>
                        )}
                      </>
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    {isProvisioning ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold bg-blue-50 text-[#2563EB]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-ping"></span>
                        Provisioning
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold bg-green-100 text-green-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        Running
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        disabled={isProvisioning}
                        className={`p-2 rounded-lg text-[#44474d] ${
                          isProvisioning
                            ? 'opacity-40 cursor-not-allowed'
                            : 'hover:bg-[#e0e8ff]'
                        }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#100e09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>
                      </button>
                      <button className="p-2 hover:bg-[#e0e8ff] rounded-lg text-[#44474d]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#100e09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>

                {/* EXPANDABLE DRAWER PANEL */}
                {isExpanded && server.details && (
                  <DrawerPanel details={server.details} />
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// 2. Reusable Drawer Panel Component
function DrawerPanel({ details }) {
  return (
    <tr className="bg-[#ffffff]">
      <td className="p-6 border-b border-[#c5c6ce] shadow-inner" colSpan="8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Hardware Specs */}
          <div className="bg-white p-4 rounded-lg border border-[#c5c6ce]">
            <h4 className="text-xs font-bold text-[#000000] uppercase mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100e09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>
              Hardware Specs
            </h4>
            <ul className="space-y-2 text-xs text-[#44474d]">
              {details.hardware.map((item, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{item.label}:</span>
                  <span className="text-[#000000] font-medium">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Network Settings */}
          <div className="bg-white p-4 rounded-lg border border-[#c5c6ce]">
            <h4 className="text-xs font-bold text-[#000000] uppercase mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100e09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"/><path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/></svg>
              Network Settings
            </h4>
            <ul className="space-y-2 text-xs text-[#44474d]">
              {details.network.map((item, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{item.label}:</span>
                  <span className={item.isStatus ? "text-green-600 font-medium" : "text-[#000000] font-medium"}>
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Management */}
          <div className="bg-white p-4 rounded-lg border border-[#c5c6ce]">
            <h4 className="text-xs font-bold text-[#000000] uppercase mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100e09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/></svg>
              Management
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {['REBOOT', 'RESCUE', 'IPMI/KVM', 'REINSTALL'].map((action) => (
                <button
                  key={action}
                  className="p-2 border border-[#c5c6ce] rounded text-[11px] font-bold text-center hover:bg-[#f1f3ff] transition-colors text-[#141b2c]"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Billing Details */}
          <div className="bg-white p-4 rounded-lg border border-[#c5c6ce] flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-[#000000] uppercase mb-1">Billing Details</h4>
              <p className="text-xl font-bold text-[#000000]">
                {details.price}
                <span className="text-xs text-[#44474d] font-normal">/mo</span>
              </p>
            </div>
            <button className="w-full bg-[#2563EB] text-white py-2 rounded font-bold text-xs mt-4 hover:bg-blue-700 transition-colors">
              RENEW SERVER NOW
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}