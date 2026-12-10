import React, { useState } from 'react';
import SidebarNavigation from '../SidebarNavigation';
import  Header  from "../Header";
import TitleRow from './TitleRow';
import ServerStats from './ServerStats';
import FiltersToolbaar from './FiltersToolbaar';
import ServerTable from './GridTable'
import ResourceMonitoring from './ResourceMonitoring';


export default function DedicatedServersDashboard() {
 
  const [expandedServers, setExpandedServers] = useState({
    'DS-IND-204': true,
    'DS-GER-902': false,
    'DS-USA-112': false,
  });

  const toggleServerExpand = (id) => {
    setExpandedServers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="text-[#141b2c] antialiased overflow-x-hidden min-h-screen bg-[#F5F7FB] font-['Plus_Jakarta_Sans',sans-serif] flex">

      <aside className="fixed left-0 top-0 h-full w-64 bg-[#091c35]/0 text-[#7484a3] flex flex-col py-6 z-50 shadow-sm overflow-y-auto scrollbar-hide">
        <SidebarNavigation />
      </aside>

      <main className="ml-64 min-h-screen min-w-100 flex-1 flex flex-col bg-[#F5F7FB]">
        
        {/* HEADER BLOCK */}
       <Header/>

        {/* PAGE CANVAS WORKSPACE */}
        <div className="p-6 lg:p-10 space-y-6 flex-1">
          
          {/* Breadcrumbs */}
          <TitleRow/>

          {/* Infrastructure Metrics Cards Strip */}
          <ServerStats/>

          {/* Main Server Explorer Canvas Container */}
          <div className="bg-white border border-[#c5c6ce] rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
            
            {/* Control Table Filters Toolbar */}
            <FiltersToolbaar/>

            {/* Matrix Data Grid Table View */}
            <ServerTable/>

          </div>
           <ResourceMonitoring/>
        </div>
      </main>
    </div>
  );
}