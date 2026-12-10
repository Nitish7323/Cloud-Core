import React from 'react';

export default function RecentInvoices() {
  const invoices = [
    { id: 'INV-2026-071', date: 'Aug 12, 2026', amount: '₹8,450', status: 'Pending', statusClass: 'bg-amber-50 text-amber-700' },
    { id: 'INV-2026-068', date: 'Jul 12, 2026', amount: '₹12,400', status: 'Paid', statusClass: 'bg-emerald-50 text-emerald-700' },
    { id: 'INV-2026-064', date: 'Jun 12, 2026', amount: '₹3,930', status: 'Paid', statusClass: 'bg-emerald-50 text-emerald-700' }
  ];

  return (
    <section className="bg-white/90 backdrop-blur-md  border-outline-variant rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 border-b border-outline-variant flex items-center justify-between">
        <h4 className="font-bold text-on-surface">Recent Invoices</h4>
        <button className="text-brand-blue text-sm font-medium hover:underline">View Ledger</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-low border-b border-outline-variant">
            <tr>
              <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Invoice ID</th>
              <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Due Date</th>
              <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Amount</th>
              <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Status</th>
              <th className="px-6 py-3 w-16"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {invoices.map((inv, idx) => (
              <tr key={idx} className="hover:bg-surface-container-low transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-on-surface">{inv.id}</td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">{inv.date}</td>
                <td className="px-6 py-4 text-sm font-bold text-on-surface">{inv.amount}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${inv.statusClass}`}>
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button type="button" className="text-brand-blue hover:text-blue-700 flex items-center justify-center" aria-label="Download Invoice">
                    <span className="material-symbols-outlined cursor-pointer">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0066ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download-icon lucide-download"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}