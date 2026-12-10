export const serverPlans = [
  {
    id: 1,
    category: "dedicated",

    name: "Essential Series",
    description: "Ideal for development & staging",

    // Numeric values (used by sliders)
    cpu: 6,
    ram: 32,
    storage: 500,
    network: 1,

    // Display values
    cpuLabel: "Intel Xeon E-2276G",
    ramtext: "32 GB DDR4 ECC",
    storagetext: "2× 500GB SSD NVMe",
    networktext: "1 Gbps Unmetered",

    price: 149,
    monthlyPrice: 149,
    yearlyPrice: 149 * 12 * 0.8,

    featured: false,
  },

  {
    id: 2,
    category: "dedicated",

    name: "Business Series",
    description: "Production ready enterprise workloads",

    cpu: 16,
    ram: 128,
    storage: 2000,
    network: 10,

    cpuLabel: "Dual Intel Scalable 4210",
    ramtext: "128 GB DDR4 ECC",
    storagetext: "2× 2TB SSD NVMe (RAID 1)",
    networktext: "10 Gbps Burst",

    price: 389,
    monthlyPrice: 389,
    yearlyPrice: 389 * 12 * 0.8,

    featured: true,
  },

  {
    id: 3,
    category: "dedicated",

    name: "Enterprise Series",
    description: "High-performance database & virtualization",

    cpu: 32,
    ram: 512,
    storage: 4000,
    network: 25,

    cpuLabel: "AMD EPYC™ 7543",
    ramtext: "512 GB DDR4 ECC",
    storagetext: "4× 3.84TB SSD NVMe",
    networktext: "25 Gbps Dedicated",

    price: 899,
    monthlyPrice: 899,
    yearlyPrice: 899 * 12 * 0.8,

    featured: false,
  },
];