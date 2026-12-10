// mockData.js
export const serverDetails = {
  id: "DS-IND-204",
  name: "Production Application Server",
  plan: "Dedicated Business",
  location: "Mumbai, India",
  status: "Running",
  uptimeDays: 18,
  uptimePercentage: "99.99%",
  ip: "103.21.58.204",
  hostname: "prod-app-01.cloudcore...",
  sshUser: "root",
  lastLoginIp: "182.72.10.45",
  lastLoginTime: "2 hours ago via SSH",
};

export const bentoCardsData = [
  {
    title: "Status",
    value: "Running",
    subtitle: "18 days, 4 hours online",
    icon: "pulse",
  },
  {
    title: "CPU Usage",
    value: "38%",
    subtitle: "AMD EPYC 16-Core",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0055ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cpu-icon lucide-cpu"><path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>,
    color: "bg-blue-600",
    percentage: 38,
  },
  {
    title: "RAM Usage",
    value: "56%",
    subtitle: "35.8 GB / 64 GB used",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00fffb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>,
    color: "bg-cyan-500",
    percentage: 56,
  },
  {
    title: "Storage",
    value: "47%",
    subtitle: "940 GB / 2 TB used",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00b3ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-database-icon lucide-database"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>,
    color: "bg-cyan-600",
    percentage: 47,
  },
];

export const tabItems = [
  "Overview",
  "Access & Credentials",
  "Monitoring",
  "Network",
  "Storage",
  "Security",
  "Backups",
  "Activity Logs",
  "Billing",
];

export const hardwareConfigs = [
  { icon: "memory", label: "Processor", value: "AMD EPYC 7313P (16C)" },
  { icon: "memory", label: "Memory", value: "64GB DDR4 ECC" },
  { icon: "storage", label: "Storage Type", value: "2 x 1TB NVMe SSD" },
  { icon: "layers", label: "RAID Level", value: "RAID 1 Mirroring" },
];

export const networkConfigs = [
  { label: "Available IPs", value: "1 Public, 1 Private" },
  { label: "Reverse DNS", value: "Set RDNS", isAction: true },
  { label: "Port Speed", value: "10 Gbps Burst" },
];

export const serverSideData = {
  osInfo: {
    name: "Operating System",
    version: "Ubuntu 24.04 LTS",
    logoUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrKKvd8pmP0GDR3mBvomRMGuBKH6JB_fBvUOiZFsBwJkleIFrbknw2Ss5L08ckFL5UpzzRwZCHro7JCrQ1BoYlqweYUllgVYfk92E1TDfYXXK_B_aTka8-MZz2tCr3-OkdXmPFOqnbeL_Ney78gxxfg-lwlV8znG2CvPVIqz-INlFDLfW-Ocj-kmQ_9_21GKPz05kjwNr6NphMsAHRoI4ssOSFivoL1e_NeUOZus5cyC1Qt3B3CmZZ4I1prRBxtuH-t4r45dNMD8",
    architecture: "x86_64",
    kernel: "6.8.0-31-generic",
    updated: "3 days ago",
  },
  storageHealth: {
    title: "Storage & Disk Health",
    raidSync: "100% Sync",
    drives: [
      {
        id: "Physical Drive 1",
        status: "Healthy",
        model: "Samsung MZ-V8P1T0BW 1TB",
      },
      {
        id: "Physical Drive 2",
        status: "Healthy",
        model: "Samsung MZ-V8P1T0BW 1TB",
      },
    ],
  },
  security: {
    score: 92,
    maxScore: 100,
    statusList: [
      "CloudCore Firewall Active",
      "Malware Scanner Active",
    ],
  },
  backups: {
    status: "Last backup successful",
    timestamp: "2 July, 2:00 AM",
    size: "8.4 GB",
  },
  activities: [
    {
      id: 1,
      title: "Root login from 182.72.10.45",
      time: "Today, 14:24 PM",
      type: "login",
      colorClass: "border-secondary",
    },
    {
      id: 2,
      title: "Weekly backup completed",
      time: "Today, 02:00 AM",
      type: "backup",
      colorClass: "border-green-500",
    },
    {
      id: 3,
      title: "OS Security updates installed",
      time: "Yesterday, 11:15 PM",
      type: "update",
      colorClass: "border-blue-400",
    },
    {
      id: 4,
      title: "Firewall rules updated",
      time: "2 July, 09:40 AM",
      type: "firewall",
      colorClass: "border-amber-500",
    },
    {
      id: 5,
      title: "Manual reboot by Rahul Sharma",
      time: "18 days ago",
      type: "reboot",
      colorClass: "border-outline",
      opacityClass: "opacity-60",
    },
  ],
  billing: {
    nextCycleDate: "7 July 2026",
    autoRenewal: true,
    monthlyPrice: "₹16,250",
    billingUnit: "/mo",
  },
  support: {
    title: "Need help with this server?",
    description:
      "Our expert support team is available 24/7 to help with server configuration, hardware migrations, and optimization for your dedicated infrastructure.",
  },
};