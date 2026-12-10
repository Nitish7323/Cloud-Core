import React from "react";

export default function StorageHealthCard({ storage }) {
  if (!storage) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6">
      <h4 className="font-label-md font-bold mb-4">{storage.title}</h4>
      <div className="space-y-4">
        {storage.drives?.map((drive, idx) => (
          <div key={idx} className="p-3 bg-surface-container-low rounded-xl">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold">{drive.id}</span>
              <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">
                {drive.status}
              </span>
            </div>
            <p className="text-[10px] text-on-surface-variant">{drive.model}</p>
          </div>
        ))}
        <div className="flex justify-between items-center px-1">
          <span className="text-xs">RAID Mirror Sync</span>
          <span className="text-xs font-bold">{storage.raidSync}</span>
        </div>
      </div>
    </div>
  );
}