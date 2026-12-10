import React, { useState } from "react";
import {
  serverDetails,
  bentoCardsData,
  tabItems,
  hardwareConfigs,
  networkConfigs,
} from "./ServerDetailsData";

import BreadCrumbHeader from "./BreadCrumbHeader";
import Header from "./Header";
import StatusBanner from "./StatusBanner";
import OverviewCardsGrid from "./OverviewCardsGrid";
import TabsNav from "./TabsNav";
import ServerAccessCard from "./ServerAccessCard";
import ResourceMonitoringCard from "./ResourceMonitoringCard";
import HardwareConfigCard from "./HardwareConfigCard";
import NetworkInfoCard from "./NetworkInfoCard";

// Import the separated layout exports
import {
  ServerSideRightColumn,
  ServerSideBottomSection,
} from "./ServerSideLayout";

export default function ServerDetailsPage() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F7FB] text-[#141b2c] font-sans">
      {/* Main Content Area */}
      <main className="flex-grow overflow-y-auto scroll-smooth">
        <Header />

        <div className="p-4 md:p-6 lg:p-10 max-w-[1280px] mx-auto space-y-6">
          {/* Top Navigation & Stats */}
          <BreadCrumbHeader server={serverDetails} />
          <StatusBanner />
          <OverviewCardsGrid cards={bentoCardsData} />

          <TabsNav
            tabs={tabItems}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Overview Tab Layout */}
          {activeTab === "Overview" && (
            <div className="space-y-6">
              
              {/* 12-Column Responsive Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Main Section (8 Columns) */}
                <div className="lg:col-span-8 space-y-6">
                  <ServerAccessCard server={serverDetails} />
                  <ResourceMonitoringCard />

                  {/* Hardware & Network Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <HardwareConfigCard hardware={hardwareConfigs} />
                    <NetworkInfoCard network={networkConfigs} />
                  </div>
                </div>

                {/* Right Sidebar Section (4 Columns) */}
                <div className="lg:col-span-4">
                  <ServerSideRightColumn />
                </div>
              </div>

              {/* Full-Width Bottom Section (Spans all 12 columns under the grid) */}
              <ServerSideBottomSection />
              
            </div>
          )}

          {/* Fallback for other tabs */}
          {activeTab !== "Overview" && (
            <div className="p-8 bg-white rounded-2xl shadow-sm text-center text-gray-500">
              Content for <span className="font-bold">{activeTab}</span> tab.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

