import React from 'react'

const ServerAccessCard = ({server}) => {
     const handleRevealPassword = () => {
    alert("Two-factor authentication required to reveal password.");
  };
  return (
    <div>
      <div className="bg-white border border-[#E4E7EC] rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#c5c6ce] flex justify-between items-center bg-[#f1f3ff]/30">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0051d5]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0011ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-key-round-icon lucide-key-round"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>
                </span>
                Server Access &amp; Credentials
              </h3>
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-lg font-bold">SSL Secure</span>
            </div>
      
            <div className="flex flex-col md:flex-row">
              <div className="p-6 md:w-2/3 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#44474d] block mb-1">Primary IPv4</label>
                    <div className="flex items-center justify-between bg-[#f1f3ff] p-3 rounded-xl">
                      <span className="font-mono text-sm font-bold">{server.ip}</span>
                      <span className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-files-icon lucide-files"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>
                      </span>
                    </div>
                  </div>
      
                  <div>
                    <label className="text-xs font-medium text-[#44474d] block mb-1">Hostname</label>
                    <div className="flex items-center justify-between bg-[#f1f3ff] p-3 rounded-xl">
                      <span className="text-sm font-medium truncate pr-2">{server.hostname}</span>
                      <div className="flex gap-2">
                        <span className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-files-icon lucide-files"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>
                        </span>
                        <span className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-icon lucide-pencil"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                        </span>
                      </div>
                    </div>
                  </div>
      
                  <div>
                    <label className="text-xs font-medium text-[#44474d] block mb-1">SSH Username</label>
                    <div className="flex items-center justify-between bg-[#f1f3ff] p-3 rounded-xl">
                      <span className="font-mono text-sm">{server.sshUser}</span>
                      <span className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-files-icon lucide-files"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>
                      </span>
                    </div>
                  </div>
      
                  <div>
                    <label className="text-xs font-medium text-[#44474d] block mb-1">Root Password</label>
                    <div className="flex items-center justify-between bg-[#f1f3ff] p-3 rounded-xl">
                      <span className="text-sm tracking-widest">• • • • • • • • • •</span>
                      <div className="flex gap-2">
                        <span
                          onClick={handleRevealPassword}
                          className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm"
                        >
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-icon lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
                        </span>
                        <span className="material-symbols-outlined text-[#75777e] cursor-pointer hover:text-[#0051d5] text-sm">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-cw-icon lucide-rotate-cw"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
      
                <div className="mt-4">
                  <label className="text-xs font-medium text-[#44474d] block mb-1">Quick SSH Login</label>
                  <div className="bg-[#091c35] p-4 rounded-xl relative group">
                    <code className="text-[#7484a3] font-mono text-xs block pr-8">ssh {server.sshUser}@{server.ip} -p 22</code>
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#7484a3]/40 hover:text-white cursor-pointer transition-colors text-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6e6f77" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-files-icon lucide-files"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>
                    </span>
                  </div>
                </div>
              </div>
      
              <div className="bg-[#f1f3ff] p-6 md:w-1/3 border-t md:border-t-0 md:border-l border-[#c5c6ce]">
                <h4 className="text-sm font-semibold text-[#44474d] mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-600 text-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1aff34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check-icon lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
                    </span> Access Security
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">2FA Status</span>
                    <span className="text-green-600 font-bold text-xs uppercase">Enabled</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Fail2Ban</span>
                    <span className="text-green-600 font-bold text-xs uppercase">Active</span>
                  </div>
                  <div className="pt-4 border-t border-[#c5c6ce]">
                    <p className="text-[10px] text-[#44474d] uppercase font-bold mb-1">Last Login Info</p>
                    <p className="text-xs font-semibold">IP: {server.lastLoginIp}</p>
                    <p className="text-[10px] text-[#44474d]">{server.lastLoginTime}</p>
                  </div>
                  <button className="w-full text-center py-2 text-[#0051d5] text-xs font-bold border border-[#0051d5]/20 rounded-lg hover:bg-[#0051d5]/5 transition-colors">
                    Manage Access Policies
                  </button>
                </div>
              </div>
            </div>
          </div>
    </div>
  )
}

export default ServerAccessCard
