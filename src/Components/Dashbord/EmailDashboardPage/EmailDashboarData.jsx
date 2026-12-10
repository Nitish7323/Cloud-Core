export const sidebarNavItems = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", href: "#" },
  { id: "hosting", label: "My Hosting", icon: "dns", href: "#" },
  { id: "vps", label: "VPS Servers", icon: "storage", href: "#" },
  { id: "dedicated", label: "Dedicated Servers", icon: "developer_board", href: "#" },
  { id: "email", label: "Email Services", icon: "mail", href: "#", active: true },
  { id: "settings", label: "Settings", icon: "settings", href: "#" },
];

export const alertData = {
  title: "Email subscription renewal required",
  message: "Your Google Workspace Business Starter (rsdigitalsolutions.com) expires in 7 days. Renew now to avoid service interruption.",
  daysLeft: "7 days",
};

export const metricsData = [
  {
    title: "Active Email Services",
    value: "3",
    badge: "+1 new",
    badgeStyle: "bg-[#0051d5]/10 text-[#0051d5]",
    isError: false,
  },
  {
    title: "Active Mailboxes",
    value: "28",
    badge: "85% limit",
    badgeStyle: "bg-[#0051d5]/10 text-[#0051d5]",
    isError: false,
  },
  {
    title: "Storage Used",
    value: "184",
    total: "/ 650 GB",
    progress: "28%",
    isError: false,
  },
  {
    title: "Renewal Required",
    value: "1",
    badge: "Priority",
    badgeStyle: "bg-[#ba1a1a] text-white",
    isError: true,
  },
];

export const tabItems = [
  { id: "Overview", label: "Overview" },
  { id: "My Email Services", label: "My Email Services" },
  { id: "Compare Plans", label: "Compare Plans" },
  { id: "Domains", label: "Domains" },
  { id: "Mailboxes", label: "Mailboxes" },
  { id: "Migration", label: "Migration" },
  { id: "Email Security", label: "Email Security" },
];

export const subscriptionsData = [
  {
    id: "google-workspace",
    title: "Google Workspace",
    plan: "Business Starter",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqjS7uPaBV7HCwuNgMsSOHK7Bx1QSZjcmvWxRG-OIfGt54rPCGC02pNYewnSz2p2-XlGru0ttIPJ3xRcgRpaUihM7VSupTr0EyX9b3VsF2UTqf-BH1plSAWjf72lE2ezvVSNkZ2D84-_wS3nfMh-fHib1SXRASdMTpEXbMVHvLXH_7jOgZFyScV2uI4xzTfy6vHB4EMXt1jnL-11S-F24X__YdO63nPVQZSFHUshVRloCntIQJuJE6vYTugjH7nK4c61tS0xVlbww",
    domain: "rsdigitalsolutions.com",
    users: "12 Active",
    storageUsed: "92 GB",
    storageTotal: "360 GB",
    progress: "25%",
    badgeText: "Expires in 7d",
    badgeStyle: "bg-[#ba1a1a]/10 text-[#ba1a1a] border-[#ba1a1a]/10",
    billingCycle: "9 July 2026",
    cycleLabel: "Next Renewal",
  },
  {
    id: "microsoft-365",
    title: "Microsoft 365",
    plan: "Business Standard",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_BSJoYXXVohxjvbYcm7YPvKiPHL-fv0L1EKbxXWS9yaT_isxVf0RQzZXGZyYcx0sn8SbACQiTo-p1gJ8WD6ctOq9kBWaaY3SuYvPtQGssOxmJY9_h9UFFUp38NMRFENJG314j_lHcicBNKTJ9QJI7R2oiGKf7shOXQ_Gt978ykgY46zoCWwtozqt22N7AXXYYHkiyS3yXJMzxw4DvFamKZPW04tx6Vh68gVb-I4SnCo6RBYtCXKCtsqOkiGw6KzSTxhAKsrn37qk",
    domain: "cloudcorebusiness.in",
    users: "10 Active",
    storageUsed: "76 GB",
    storageTotal: "500 GB",
    progress: "15%",
    badgeText: "Active",
    badgeStyle: "bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/10",
    billingCycle: "Yearly",
    cycleLabel: "Billing Cycle",
  },
  {
    id: "zoho-workplace",
    title: "Zoho Workplace",
    plan: "Professional Plan",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhw2IRxVhTs70gmdHTJ1Hasw7GSGV4ZmbB8MPb5AXCVa2PITeDRDcNtAlFrlw2emOZ4R1_wNIs6kLxSZXc5W_BS1VlO4hcZZ5sxi3_m21HK_7AGyFjjm7ks_ZZNAN4KxvfnIbh8Xi9g0iK-MUzxyRZ27npeA3AteO5_PJytHlve_ZO-R5fRNiR-qaXtu0zxtIMSzJ4er2yymkGfZg5nPiN3OJ1JqJnx_RODm0H-QiAEkk7NE7Kh4bXQXlY8GLSIUtiFTlhIjMkUMI",
    domain: "rsdigitalmail.in",
    users: "6 Active",
    storageUsed: "16 GB",
    storageTotal: "120 GB",
    progress: "13%",
    badgeText: "Active",
    badgeStyle: "bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/10",
    billingCycle: "Yearly",
    cycleLabel: "Billing Cycle",
  },
];

export const mailboxesData = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@rsdigitalsolutions.com",
    avatar: "RS",
    avatarStyle: "bg-[#316bf3]/10 text-[#316bf3]",
    provider: "Google (Starter)",
    providerColor: "bg-[#0051d5]",
    storageUsed: "13.5",
    storageTotal: "30",
    progress: "45%",
    progressColor: "bg-[#316bf3]",
    status: "Active",
    statusStyle: "bg-[#E8F5E9] text-[#2E7D32]",
    lastLogin: "2 hours ago",
  },
  {
    id: 2,
    name: "Ankit Verma",
    email: "ankit@cloudcorebusiness.in",
    avatar: "AV",
    avatarStyle: "bg-[#4cd7f6]/20 text-[#001f26]",
    provider: "M365 (Standard)",
    providerColor: "bg-[#316bf3]",
    storageUsed: "6.2",
    storageTotal: "50",
    progress: "12%",
    progressColor: "bg-[#316bf3]",
    status: "Active",
    statusStyle: "bg-[#E8F5E9] text-[#2E7D32]",
    lastLogin: "Just now",
  },
  {
    id: 3,
    name: "Accounts Department",
    email: "accounts@rsdigitalsolutions.com",
    avatar: "AD",
    avatarStyle: "bg-[#ba1a1a]/10 text-[#ba1a1a]",
    provider: "Google (Starter)",
    providerColor: "bg-[#0051d5]",
    storageUsed: "28.4",
    storageTotal: "30",
    progress: "94%",
    progressColor: "bg-[#ba1a1a]",
    status: "Near Limit",
    statusStyle: "bg-[#ffdad6]/40 text-[#ba1a1a]",
    isNearLimit: true,
    lastLogin: "1 day ago",
  },
];

export const domainsData = [
  {
    id: 1,
    domain: "rsdigitalsolutions.com",
    status: "Google Workspace Verified",
    verified: true,
  },
  {
    id: 2,
    domain: "cloudcorebusiness.in",
    status: "Microsoft 365 Verified",
    verified: true,
  },
  {
    id: 3,
    domain: "rsdigitalmail.in",
    status: "Action Required: DKIM Missing",
    verified: false,
    actionRequired: true,
  },
];

export const comparisonPlans = [
  {
    id: "google-starter",
    provider: "Google",
    name: "Business Starter",
    price: "125",
    unit: "/user/mo",
    popular: false,
    features: [
      "30GB Storage per user",
      "100 Participant video calls",
      "Standard Security",
    ],
    buttonText: "Choose Plan",
    buttonStyle: "bg-white text-[#141b2c] border border-[#c5c6ce] font-bold rounded-xl hover:bg-[#e9edff] transition-all",
    cardStyle: "bg-white border border-[#c5c6ce]/30 rounded-2xl p-6 shadow-sm hover:border-[#0051d5] transition-colors relative",
  },
  {
    id: "m365-standard",
    provider: "Microsoft 365",
    name: "Business Standard",
    price: "660",
    unit: "/user/mo",
    popular: true,
    features: [
      "1TB Storage per user",
      "Desktop versions of Apps",
      "Webinars with reporting",
    ],
    buttonText: "Choose Plan",
    buttonStyle: "bg-[#0051d5] text-white font-bold rounded-xl hover:bg-[#0051d5]/90 transition-all shadow-md",
    cardStyle: "bg-white border-2 border-[#0051d5] rounded-2xl p-6 shadow-sm relative",
  },
  {
    id: "zoho-pro",
    provider: "Zoho Workplace",
    name: "Professional",
    price: "199",
    unit: "/user/mo",
    popular: false,
    features: [
      "100GB Storage / user",
      "Built-in Office Suite",
      "Secure Email Archival",
    ],
    buttonText: "Choose Plan",
    buttonStyle: "bg-white text-[#141b2c] border border-[#c5c6ce] font-bold rounded-xl hover:bg-[#e9edff] transition-all",
    cardStyle: "bg-white border border-[#c5c6ce]/30 rounded-2xl p-6 shadow-sm hover:border-[#0051d5] transition-colors",
  },
  {
    id: "cloudcore-enterprise",
    provider: "CloudCore Native",
    name: "Business Enterprise",
    price: "85",
    unit: "/user/mo",
    popular: false,
    features: [
      "Unlimited Mailboxes",
      "White-label Webmail",
      "Private Cloud Infrastructure",
    ],
    buttonText: "Deploy Now",
    buttonStyle: "bg-[#8ce7ff] text-[#001f26] font-bold rounded-xl hover:bg-white transition-all",
    cardStyle: "bg-[#091c35] text-white border border-white/10 rounded-2xl p-6 shadow-sm group",
  },
];





// DnsAndPlansData.js

export const quickStats = [
  {
    icon: "mail",
    label: "Total Mailboxes",
    value: "28 / 50",
    subtext: "22 licenses remaining",
  },
  {
    icon: "storage",
    label: "Storage Allocated",
    value: "1.4 TB",
    subtext: "68% total capacity used",
  },
  {
    icon: "verified_user",
    label: "Security Score",
    value: "91/100",
    subtext: "MFA enabled across domains",
  },
  {
    icon: "mark_email_read",
    label: "Avg. Deliverability",
    value: "99.4%",
    subtext: "Optimal SPF & DKIM setup",
  },
];

export const mailboxes = [
  {
    id: 1,
    name: "Rajesh Sharma",
    email: "rajesh@rsdigitalsolutions.com",
    role: "Administrator",
    usedStorage: 42,
    totalStorage: 50,
    status: "Active",
  },
  {
    id: 2,
    name: "Sales Desk",
    email: "sales@rsdigitalsolutions.com",
    role: "Shared Mailbox",
    usedStorage: 12,
    totalStorage: 30,
    status: "Active",
  },
  {
    id: 3,
    name: "Accounts & Billing",
    email: "accounts@rsdigitalsolutions.com",
    role: "Shared Mailbox",
    usedStorage: 28.5,
    totalStorage: 30,
    status: "Active",
  },
  {
    id: 4,
    name: "Priya Mehta",
    email: "priya@rsdigitalsolutions.com",
    role: "User",
    usedStorage: 18,
    totalStorage: 30,
    status: "Active",
  },
  {
    id: 5,
    name: "Legacy Support",
    email: "old-support@rsdigitalsolutions.com",
    role: "User",
    usedStorage: 29.1,
    totalStorage: 30,
    status: "Suspended",
  },
];

export const aliasDomains = [
  {
    id: 1,
    domain: "rsdigitalmail.in",
    status: "Verified & Active",
  },
  {
    id: 2,
    domain: "cloudcorebusiness.in",
    status: "Verified & Active",
  },
  {
    id: 3,
    domain: "rsdigital-tech.com",
    status: "Pending MX Verification",
  },
];



export const recentActivities = [
  {
    id: 1,
    title: "New Mailbox Created",
    description: "sales@rsdigitalsolutions.com was provisioned.",
    time: "24 Mins Ago",
    icon: "person_add",
    iconStyle: "bg-[#0051d5]/10 border-[#0051d5] text-[#0051d5]",
  },
  {
    id: 2,
    title: "Storage Alert",
    description: "accounts@ mailbox reached 95% capacity.",
    time: "2 Hours Ago",
    icon: "warning",
    iconStyle: "bg-[#ba1a1a]/20 border-[#ba1a1a] text-[#ba1a1a]",
  },
  {
    id: 3,
    title: "DNS Verification",
    description: "SPF records verified for cloudcorebusiness.in",
    time: "Yesterday, 14:20",
    icon: "dns",
    iconStyle: "bg-[#e9edff] border-[#c5c6ce] text-[#75777e]",
  },
];