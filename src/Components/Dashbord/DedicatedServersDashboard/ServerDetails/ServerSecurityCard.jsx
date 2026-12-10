import React from "react";

export default function ServerSecurityCard({ security, onRunScan }) {
  if (!security) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6">
      <h4 className="font-label-md font-bold mb-4 flex items-center justify-between">
        Server Security
        <span className="text-secondary text-sm">
          {security.score}/{security.maxScore}
        </span>
      </h4>
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-grow bg-surface-container h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-secondary h-full rounded-full transition-all duration-500"
            style={{ width: `${(security.score / security.maxScore) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="space-y-3">
        {security.statusList?.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="material-symbols-outlined text-green-600 text-lg">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ff6e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check-icon lucide-badge-check"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>
            </span>
            <span className="text-xs">{item}</span>
          </div>
        ))}
        <button
          onClick={onRunScan}
          className="w-full mt-2 py-2 text-xs font-bold bg-surface-container hover:bg-surface-container-high rounded-lg transition-colors"
        >
          Run Full Security Scan
        </button>
      </div>
    </div>
  );
}