import React from "react";

export default function BackupsCard({ backup, onCreateSnapshot }) {
  if (!backup) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-label-md font-bold">Backups</h4>
        <button aria-label="Backup Settings">
          <span className="material-symbols-outlined text-on-surface-variant">
            settings
          </span>
        </button>
      </div>
      <div className="flex items-center gap-3 p-3 border border-green-200 bg-green-50 rounded-xl mb-4">
        <span className="material-symbols-outlined text-green-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ff6e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-check-icon lucide-cloud-check"><path d="m17 15-5.5 5.5L9 18"/><path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"/></svg>
        </span>
        <div>
          <p className="text-xs font-bold text-green-800">{backup.status}</p>
          <p className="text-[10px] text-green-600">
            {backup.timestamp} ({backup.size})
          </p>
        </div>
      </div>
      <button
        onClick={onCreateSnapshot}
        className="w-full py-2 bg-secondary text-black rounded-lg text-xs font-bold shadow-md shadow-secondary/10"
      >
        Create Snapshot Now
      </button>
    </div>
  );
}