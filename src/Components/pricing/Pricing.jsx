import { useState } from "react";
import PricingCard from "./PricingCard";
import PricingToggle from "./PricingToggle";

import { pricingPlans as vpsPlans } from "../VpsHosting/vpspriceData";
import { serverPlans } from "../DedicatedServers/ServerData";
import wordpressPlans from "../Wordpress/pricingData";

const Pricing = ({ serviceSelected }) => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  // ================= VPS =================
const formattedVps = vpsPlans.map((plan) => ({
  id: plan.id,
  name: plan.title,
  monthlyPrice: plan.monthlyPrice,
  yearlyPrice: plan.yearlyPrice,

  badge: plan.popular ? "BEST VALUE" : null,

  button: plan.button,

  features: plan.features,

  cpu: plan.cpu,
  ram: plan.ram,
  storage: plan.storage,
  network: plan.network,

  category: "vps",
}));

  // ================= SERVER =================

const formattedServer = serverPlans.map((plan) => ({
  id: plan.id,
  name: plan.name,

  monthlyPrice: plan.price,
  yearlyPrice: Math.round(plan.price * 12 * 0.8),

  badge: plan.featured ? "BEST VALUE" : null,

  button: "Choose Plan",

  features: [
    plan.cpu,
    plan.ramtext,
    plan.storagetext,
    plan.networktext,
  ],

  cpu: plan.cpu,
  ram: Number(plan.ram),
  storage: Number(plan.storage),
  network: Number(plan.network),

  category: "server",
}));
  // ================= WORDPRESS =================

const formattedWordpress = wordpressPlans.map((plan) => ({
  id: plan.id,
  name: plan.name,

  monthlyPrice: plan.monthlyPrice,
  yearlyPrice: plan.yearlyPrice,

  badge: plan.featured ? "BEST VALUE" : null,

  button: plan.button,

  features: plan.features.map((feature) => feature.text),

  cpu: plan.cpu,
  ram: plan.ram,
  storage: plan.storage,

  network: 1,

  category: "wordpress",
}));

  const services = {
    vps: {
      title: "High Performance VPS Hosting",
      plans: formattedVps,
    },

    server: {
      title: "Dedicated Servers",
      plans: formattedServer,
    },

    wordpress: {
      title: "Managed WordPress Hosting",
      plans: formattedWordpress,
    },
  };

  const currentService =
    services[serviceSelected];

  return (
    <section
      id="pricing"
      className="bg-[#F8FAFF] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col items-center">

          <h2 className="text-5xl font-bold text-gray-900">

            {currentService.title}

          </h2>

          <div className="mt-8">

            <PricingToggle
              billingCycle={billingCycle}
              setBillingCycle={setBillingCycle}
            />

          </div>

        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {currentService.plans.map((plan) => (

            <PricingCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
            />

          ))}

        </div>

      </div>
    </section>
  );
};

export default Pricing;