import React from 'react'

const Header = ({}) => {
  return (
    <div>
       <header className="sticky top-0 bg-white border-b border-[#c5c6ce] z-40 px-6 lg:px-10 h-16 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-6 lg:hidden">
        <span className="material-symbols-outlined cursor-pointer">menu</span>
        <span className="text-xl font-bold text-[#141b2c]">CloudCore</span>
      </div>

      <div className="hidden lg:flex items-center gap-4 bg-[#f1f3ff] px-4 py-2 rounded-full w-96">
        <span className="material-symbols-outlined text-[#75777e]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0c0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
        </span>
        <input
          className="bg-transparent border-none focus:outline-none w-full text-sm text-[#141b2c]"
          placeholder="Search servers, assets, documentation..."
          type="text"
        />
      </div>

      <div className="flex items-center gap-3 lg:gap-6">
        <div className="hidden md:flex gap-6 mr-6">
          <a className="text-sm font-semibold text-[#44474d] hover:text-[#0051d5]" href="#">
            Hosting
          </a>
          <a className="text-sm font-bold text-[#0051d5] border-b-2 border-[#0051d5] pb-1" href="#">
            Servers
          </a>
          <a className="text-sm font-semibold text-[#44474d] hover:text-[#0051d5]" href="#">
            Security
          </a>
          <a className="text-sm font-semibold text-[#44474d] hover:text-[#0051d5]" href="#">
            Help Center
          </a>
        </div>

        <div className="relative cursor-pointer hover:bg-[#e0e8ff] p-2 rounded-full transition-colors">
          <span className="material-symbols-outlined text-[#44474d]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d0c0c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell-icon lucide-bell"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>
          </span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
        </div>

        <button className="hidden sm:block text-sm font-semibold px-5 py-2 border border-[#c5c6ce] rounded-full text-[#141b2c] hover:bg-[#f1f3ff] transition-colors">
          Contact Sales
        </button>

        <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:opacity-80 transition-opacity">
          Client Portal
        </button>
      </div>
    </header>
    </div>
  )
}

export default Header;
