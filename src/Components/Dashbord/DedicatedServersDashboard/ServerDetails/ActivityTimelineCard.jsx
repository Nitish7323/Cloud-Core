import React from "react";

export default function ActivityTimelineCard({ activities, onViewLogs }) {
  if (!activities) return null;

  return (
    <div className="bento-card shadow-lg rounded-2xl p-6">
      <h4 className="font-label-md font-bold mb-6">Recent Activity</h4>
      <div className="relative space-y-6">
        <div className="absolute left-2.5 top-0 bottom-0 w-px bg-outline-variant"></div>
        {activities.map((act) => (
          <div
            key={act.id}
            className={`relative pl-8 ${act.opacityClass || ""}`}
          >
            <div
              className={`absolute left-0 top-0.5 w-5 h-5 bg-white border-2 ${act.colorClass} rounded-full z-10`}
            ></div>
            <p className="text-xs font-bold">{act.title}</p>
            <p className="text-[10px] text-on-surface-variant">{act.time}</p>
          </div>
        ))}
      </div>
      <button
        onClick={onViewLogs}
        className="w-full mt-6 text-secondary text-xs font-bold py-2 border border-secondary/10 rounded-lg hover:bg-secondary/5 transition-colors"
      >
        View Full Logs
      </button>
    </div>
  );
}