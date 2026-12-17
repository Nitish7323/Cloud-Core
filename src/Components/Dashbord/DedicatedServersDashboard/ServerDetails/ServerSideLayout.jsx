import React from "react";
import { serverSideData } from "./ServerDetailsData";

import OsInfoCard from "./OsInfoCard";
import StorageHealthCard from "./StorageHealthCard";
import ServerSecurityCard from "./ServerSecurityCard";
import BackupsCard from "./BackupsCard";
import ActivityTimelineCard from "./ActivityTimelineCard";
import BillingRenewalCard from "./BillingRenewalCard";
import SupportBanner from "./SupportBanner";

// Right Sidebar Stacked Cards
export function ServerSideRightColumn() {
  return (
    <div className="space-y-6">
      <OsInfoCard os={serverSideData.osInfo} />
      <StorageHealthCard storage={serverSideData.storageHealth} />
      <ServerSecurityCard security={serverSideData.security} />
      <BackupsCard backup={serverSideData.backups} />
      <ActivityTimelineCard activities={serverSideData.activities} />
    </div>
  );
}

// Full-Width Bottom Cards
export function ServerSideBottomSection() {
  return (
    <div className="space-y-6 pt-2">
      <BillingRenewalCard billing={serverSideData.billing} />
      <SupportBanner support={serverSideData.support} />
    </div>
  );
}
