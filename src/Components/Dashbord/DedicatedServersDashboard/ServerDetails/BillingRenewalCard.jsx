import React from "react";

export default function BillingRenewalCard({ billing, onManageBilling }) {
  if (!billing) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6 bg-surface-container-low/50">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-secondary border border-outline-variant shadow-sm">
            <span className="material-symbols-outlined text-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#291aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendars-icon lucide-calendars"><path d="M12 2v2"/><path d="M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2"/><path d="M18 2v2"/><path d="M2 13h2"/><path d="M8 8h14"/><rect x="8" y="3" width="14" height="14" rx="2"/></svg>
            </span>
          </div>
          <div>
            <h4 className="font-title-lg text-title-lg">Billing &amp; Renewal</h4>
            <p className="text-body-sm text-on-surface-variant">
              Your next billing cycle is on{" "}
              <span className="text-on-surface font-bold">
                {billing.nextCycleDate}
              </span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 md:gap-12">
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">
              Auto-Renewal
            </p>
            <p className="text-sm font-bold text-green-600 flex items-center gap-1 justify-center md:justify-start">
              <span className="material-symbols-outlined text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34ff1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              </span>{" "}
              {billing.autoRenewal ? "Enabled" : "Disabled"}
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">
              Monthly Total
            </p>
            <p className="text-xl font-bold">
              {billing.monthlyPrice}
              <span className="text-xs font-normal text-on-surface-variant">
                {" "}
                {billing.billingUnit}
              </span>
            </p>
          </div>
          <button
            onClick={onManageBilling}
            className="bg-primary text-black px-6 py-2.5 rounded-xl font-label-md hover:bg-primary-container transition-colors shadow-lg shadow-primary/20"
          >
            Manage Billing
          </button>
        </div>
      </div>
    </div>
  );
}