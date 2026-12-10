import React from "react";
import { sidebarNavItems } from "./EmailDashboarData";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[250px] bg-[#091c35] shadow-md flex flex-col py-10 z-50">
      <div className="px-6 mb-16 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#316bf3] rounded-lg flex items-center justify-center text-white">
          <span className="material-symbols-outlined">cloud</span>
        </div>
        <div>
          <h1 className="font-bold text-lg text-white leading-none">CloudCore Pro</h1>
          <p className="text-[10px] text-[#7484a3] tracking-wider uppercase font-semibold mt-1">
            Enterprise Infrastructure
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {sidebarNavItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`flex items-center gap-6 px-6 py-3 rounded-lg transition-colors ${
              item.active
                ? "text-white border-l-4 border-[#316bf3] font-semibold bg-[#316bf3]/10"
                : "text-[#c5c6ce] hover:text-white hover:bg-[#dbe2f9]/10"
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto px-3 space-y-1 pt-10 border-t border-white/10">
        <button className="w-full flex items-center justify-center gap-2 bg-[#316bf3] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#0051d5] transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined text-[20px]">support_agent</span>
          Support Tickets
        </button>
        <a
          href="#"
          className="flex items-center gap-6 px-6 py-3 rounded-lg text-[#c5c6ce] hover:text-white transition-colors mt-4"
        >
          <span className="material-symbols-outlined">help</span>
          <span className="text-sm">Help Center</span>
        </a>
        <a
          href="#"
          className="flex items-center gap-6 px-6 py-3 rounded-lg text-[#c5c6ce] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">account_circle</span>
          <span className="text-sm">Account</span>
        </a>
      </div>
    </aside>
  );
}