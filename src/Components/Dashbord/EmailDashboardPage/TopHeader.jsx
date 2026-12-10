import React from "react";

export default function TopHeader() {
  return (
    <header className="h-16 px-6 flex justify-between items-center bg-white border-b border-[#c5c6ce] sticky top-0 z-40">
      <div className="flex items-center gap-10">
        <nav className="flex items-center gap-1 text-sm">
          <span className="text-[#44474d]">Dashboard</span>
          <span className="material-symbols-outlined text-[#c5c6ce] text-[18px]">chevron_right</span>
          <span className="text-[#0051d5] font-bold">Email Services</span>
        </nav>
        <div className="hidden md:flex items-center bg-[#e9edff] rounded-full px-6 py-1.5 w-[320px] border border-[#c5c6ce]">
          <span className="material-symbols-outlined text-[#75777e]">search</span>
          <input
            type="text"
            placeholder="Search services..."
            className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm w-full placeholder:text-[#75777e] px-2"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 pr-6 border-r border-[#c5c6ce]">
          <button className="p-2 text-[#44474d] hover:bg-[#e0e8ff] rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
          </button>
          <button className="p-2 text-[#44474d] hover:bg-[#e0e8ff] rounded-full transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
        <button className="flex items-center gap-2 bg-[#0051d5] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#0051d5]/90 transition-all active:opacity-80">
          <span className="material-symbols-outlined">add</span>
          New Server
        </button>
        <div className="w-8 h-8 rounded-full bg-[#dbe2f9] border border-[#c5c6ce] overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2Z0oxa5Y6ttzBMDAkAtxfcy_mgghGZPlmmDHxRAGUJkeSBT4rQk1luX8c5Afn38RbkbboCDQ_0X9sUnESF6_rLKJEEQkOqcG1trPVWzUb12TVhP-OOvSPZ5eH4lJcIZMPpJ_7LMF-9mwUk6_uhAzEd-_6Ie8sHBe0HaO7-iCh5DwbrhOdYRjO12qe3hV_ooxeKLKLuYHt7_58DUlrCwHLf8op3wTaypP-l1AzgoluLd642Q1IriWGadctG208aDFRbqCrbbPuWP0"
            alt="Profile Avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}