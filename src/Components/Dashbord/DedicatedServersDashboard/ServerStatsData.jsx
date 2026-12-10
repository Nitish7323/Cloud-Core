const serverStats = [
  {
    id: 'total',
    title: 'Total Dedicated Servers',
    value: 8,
    valueColor: 'text-[#141b2c]',
    iconBg: 'bg-[#f1f3ff]',
    iconColor: 'text-[#44474d]',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-server">
        <rect width="20" height="8" x="2" y="2" rx="2" ry="2"/>
        <rect width="20" height="8" x="2" y="14" rx="2" ry="2"/>
        <line x1="6" x2="6.01" y1="6" y2="6"/>
        <line x1="6" x2="6.01" y1="18" y2="18"/>
      </svg>
    ),
  },
  {
    id: 'running',
    title: 'Running Servers',
    value: 5,
    valueColor: 'text-green-600',
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check">
        <circle cx="12" cy="12" r="10"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
  },
  {
    id: 'provisioning',
    title: 'Provisioning',
    value: 2,
    valueColor: 'text-[#2563EB]',
    iconBg: 'bg-[#dbe1ff]/60',
    iconColor: 'text-[#2563EB]',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-ellipsis">
        <circle cx="12" cy="12" r="10"/>
        <path d="M17 12h.01"/>
        <path d="M12 12h.01"/>
        <path d="M7 12h.01"/>
      </svg>
    ),
  },
  {
    id: 'renewal',
    title: 'Renewal Required',
    value: 1,
    valueColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search-alert">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.3-4.3"/>
        <path d="M11 7v4"/>
        <path d="M11 15h.01"/>
      </svg>
    ),
  },
];

export default serverStats;