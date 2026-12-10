import React from 'react';

export default function BillingSummary() {
  return (
    <section className="glass-card shadow-lg rounded-2xl p-6">
      <h4 className="font-bold text-on-surface mb-6">Billing Summary</h4>
      <div className="space-y-4">
        
        {/* MTD Spend Row */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-on-surface-variant">Estimated Spend (MTD)</span>
          <span className="text-lg font-bold text-on-surface">₹18,450</span>
        </div>
        
        {/* Pending Amount Row */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-on-surface-variant">Pending Amount</span>
          <span className="text-sm font-bold text-error">₹24,780</span>
        </div>
        
        {/* Divider */}
        <div className="h-[1px] bg-outline-variant"></div>
        
        {/* Payment Method Row */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-outline-variant rounded flex items-center justify-center bg-white">
            <img 
              alt="Visa" 
              className="w-8" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5VAU-zFcSxc6SLEkK0yQLwqtCcjaA1UO8ewQ9kKpSegByCS0IDC-59UDCAycaM4sDZTnKb4swRXKZ-yPE10yEEVIy5sGgIhwkCjLSWTQ8JXKvcHgdmdSNtEYyj1UsKWA8M8P5RYu3vimRX82ncylICWwbhPY7tbVdD1PIm-lSAgc53m1fFvP0nGoYuXb9RQ0rX3eyRITP0cDGaHHNhbOwIItnGLrNQNTH8n5Hfe-fFHrM1JJVY7-AJPkoZc0Jk91VM97SsXxpAvM" 
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">Visa ending 4242</p>
            <p className="text-[10px] text-on-surface-variant uppercase">Expires 12/28</p>
          </div>
          <button className="text-brand-blue text-xs font-bold">Manage</button>
        </div>

      </div>
    </section>
  );
}