import React from 'react';

export default function SupportTickets() {
  const tickets = [
    {
      id: '#TKT-9902',
      subject: 'SSL Certificate Renewal Error',
      category: 'Security',
      priority: 'High',
      priorityClass: 'text-rose-600 bg-rose-50 border-rose-100',
      status: 'Open',
      statusClass: 'bg-emerald-50 text-emerald-700'
    },
    {
      id: '#TKT-9871',
      subject: 'Database Replication Latency Spike',
      category: 'Infrastructure',
      priority: 'Normal',
      priorityClass: 'text-amber-600 bg-amber-50 border-amber-100',
      status: 'Customer Reply',
      statusClass: 'bg-brand-blue/10 text-brand-blue'
    }
  ];

  return (
    <section className="glass-card shadow-lg rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-outline-variant flex items-center justify-between">
        <h4 className="font-bold text-on-surface">Support Tickets</h4>
        <button className="text-brand-blue  font-medium text-blue-700/90 hover:underline">New Ticket</button>
      </div>
      <div className="divide-y divide-outline-variant">
        {tickets.map((ticket, idx) => (
          <div key={idx} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-brand-blue">{ticket.id}</span>
                <span className="text-[10px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">
                  {ticket.category}
                </span>
              </div>
              <h5 className="font-semibold text-sm text-on-surface truncate">{ticket.subject}</h5>
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${ticket.priorityClass}`}>
                {ticket.priority}
              </span>
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${ticket.statusClass}`}>
                {ticket.status}
              </span>
              <button className="p-1 text-on-surface-variant hover:bg-white rounded border border-transparent hover:border-outline-variant transition-all">
                <span className="material-symbols-outlined text-sm block"></span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}