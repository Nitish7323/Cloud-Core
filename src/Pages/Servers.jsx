import React, { useEffect } from "react";
import RamSliderCard from "../Components/RamSlider/RamSliderCard";
import PricingGrid from "../Components/PricingPlan/PricingPlans";
import FAQSection from "../Components/Faq/FaqSection";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Servers = () => {
  const navigate = useNavigate();

  const selectedPlan = useSelector(
    (state) => state.configuration.currentConfiguration
  );

  useEffect(() => {
    if (!selectedPlan) {
      navigate("/dedicated-hosting", { replace: true });
    }
  }, [selectedPlan, navigate]);

  if (!selectedPlan) return null;

  return (
    <div>
      <section className="mb-xl mt-10 text-center">
        <h1 className="mb-5 text-xl font-bold">
          Scale Your Vision with High-Performance VPS
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-700">
          Next-generation virtual private servers powered by NVMe storage and
          isolated environments. Pick a plan or customize your resources below.
        </p>
      </section>

      <div className="-mt-19">
        <RamSliderCard plan={selectedPlan} />
        <PricingGrid />
      </div>

      <section className="grid grid-cols-1 gap-6 p-15 md:grid-cols-4 md:grid-rows-2 -mt-19">
        <div className="md:col-span-2 md:row-span-2 flex min-h-75 flex-col justify-end rounded-xl bg-[#091c35] p-10 text-white shadow-md">
          <svg
            className="mb-4 h-12 w-12 shrink-0 text-indigo-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>

          <h3 className="mb-2 text-xl font-bold">
            Tier 1 Network Infrastructure
          </h3>

          <p className="leading-relaxed text-sm text-indigo-100 opacity-90">
            Experience lightning-fast response times with our global network of
            data centers and 10Gbps uplinks for every rack.
          </p>
        </div>

        <div className="md:col-span-2 flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="shrink-0 rounded-lg bg-indigo-600 p-3 text-white">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900">
              Enterprise Security
            </h4>

            <p className="text-sm text-gray-500">
              DDoS protection and isolated environments standard on all plans.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          <span className="text-3xl font-extrabold text-indigo-600">
            99.9%
          </span>

          <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gray-400">
            SLA Uptime
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          <span className="text-3xl font-extrabold text-indigo-600">
            24/7
          </span>

          <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gray-400">
            Expert Support
          </p>
        </div>
      </section>

      <FAQSection />
    </div>
  );
};

export default Servers;