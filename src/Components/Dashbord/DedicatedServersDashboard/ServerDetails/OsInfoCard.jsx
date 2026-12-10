import React from "react";

export default function OsInfoCard({ os }) {
  if (!os) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-surface-container rounded-xl flex items-center justify-center">
          <img alt={`${os.name} Logo`} className="w-6 h-6" src={os.logoUrl} />
        </div>
        <div>
          <h4 className="font-label-md font-bold">{os.name}</h4>
          <p className="text-xs text-on-surface-variant">{os.version}</p>
        </div>
      </div>
      <div className="space-y-2 border-t border-outline-variant pt-4">
        <div className="flex justify-between text-xs">
          <span className="text-on-surface-variant">Architecture</span>
          <span className="font-medium">{os.architecture}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-on-surface-variant">Kernel</span>
          <span className="font-medium">{os.kernel}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-on-surface-variant">Updated</span>
          <span className="font-medium">{os.updated}</span>
        </div>
      </div>
    </div>
  );
}