import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addItem } from "../../Utils/CartSlice";

export default function RamSliderCard({ plan }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentConfiguration = useSelector(
    (state) => state.configuration.currentConfiguration
  );

  const basePrice = Number(
    plan?.selectedPrice ??
      plan?.price ??
      plan?.monthlyPrice ??
      0
  );

  const [ram, setRam] = useState(Number(plan?.ram ?? 2));
  const [cpu, setCpu] = useState(
    Number(plan?.cpu ?? 1)
  );
  const [storage, setStorage] = useState(
    Number(plan?.storage ?? 50)
  );

  const minRam = 2;
  const maxRam = 512;

  const minCpu = 1;
  const maxCpu = 32;

  useEffect(() => {
    if (!plan) return;

    setRam(Number(plan.ram));
    setCpu(Number(plan.cpu));
    setStorage(Number(plan.storage));
  }, [plan]);

  const cost = useMemo(() => {
    return (
      basePrice +
      (ram - Number(plan.ram)) * 2 +
      (cpu - Number(plan.cpu)) * 5
    );
  }, [
    ram,
    cpu,
    plan,
    basePrice,
  ]);
  const handleDeploy = () => {
    dispatch(
      addItem({
        ...currentConfiguration,

        id: plan.id,

        category: "dedicated",

        title: plan.title ?? plan.name,

        subtitle:
          plan.subtitle ??
          plan.description,

        billing: "Monthly",

        selectedPrice: cost,

        quantity: 1,

        provisioningTime:
          "Instant Provisioning",

        specifications: [
          {
            label: "CPU",
            value: `${cpu} Cores`,
          },
          {
            label: "RAM",
            value: `${ram} GB`,
          },
          {
            label: "Storage",
            value: `${storage} GB`,
          },
          {
            label: "Network",
            value: `${plan.network} Gbps`,
          },
        ],
      })
    );

    navigate("/carts");
  };

  const ramPercent =
    ((ram - minRam) /
      (maxRam - minRam)) *
    100;

  const cpuPercent =
    ((cpu - minCpu) /
      (maxCpu - minCpu)) *
    100;

  return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <section className="w-full max-w-4xl rounded-xl border border-gray-100 bg-white p-8 shadow-xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row">

          {/* Left Side */}

          <div className="w-full flex-1 space-y-8">

            <h2 className="text-2xl font-bold text-gray-900">
              Customize Resource Allocation
            </h2>

            {/* RAM */}

            <div className="relative space-y-2">

              <div className="flex items-center justify-between">

                <label className="text-sm font-semibold text-gray-700">
                  RAM Allocation
                </label>

                <span className="text-lg font-bold text-indigo-600">
                  {ram} GB
                </span>

              </div>

              <div className="relative pt-7 pb-2">

                <div
                  className="absolute top-0 -translate-x-1/2 rounded bg-indigo-600 px-2 py-1 text-xs font-bold text-white after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-indigo-600"
                  style={{
                    left: `${ramPercent}%`,
                  }}
                >
                  {ram} GB
                </div>

                <input
                  type="range"
                  min={minRam}
                  max={maxRam}
                  value={ram}
                  onChange={(e) =>
                    setRam(Number(e.target.value))
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-indigo-600"
                />

              </div>

              <div className="flex justify-between text-xs text-gray-400">

                <span>{minRam} GB</span>

                <span>{maxRam} GB</span>

              </div>

            </div>

            {/* CPU */}

            <div className="relative space-y-2">

              <div className="flex items-center justify-between">

                <label className="text-sm font-semibold text-gray-700">
                  CPU Cores
                </label>

                <span className="text-lg font-bold text-emerald-600">
                  {cpu} Cores
                </span>

              </div>

              <div className="relative pt-7 pb-2">

                <div
                  className="absolute top-0 -translate-x-1/2 rounded bg-emerald-600 px-2 py-1 text-xs font-bold text-white after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-emerald-600"
                  style={{
                    left: `${cpuPercent}%`,
                  }}
                >
                  {cpu} Cores
                </div>

                <input
                  type="range"
                  min={minCpu}
                  max={maxCpu}
                  value={cpu}
                  onChange={(e) =>
                    setCpu(Number(e.target.value))
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-emerald-600"
                />

              </div>

              <div className="flex justify-between text-xs text-gray-400">

                <span>{minCpu} Core</span>

                <span>{maxCpu} Cores</span>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex w-full flex-col justify-between rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-inner lg:w-80">

            <div>

              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                Estimated Monthly Cost
              </p>

              <div className="mb-6 flex items-baseline gap-1">

                <span className="text-4xl font-extrabold text-indigo-600">
                  ${cost.toFixed(2)}
                </span>

                <span className="text-sm text-gray-500">
                  /mo
                </span>

              </div>

            </div>

            <div className="space-y-3">

              <button
                onClick={handleDeploy}
                className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Deploy Custom Instance
              </button>

              <p className="text-center text-xs text-gray-400">
                Setup time: ~2 minutes
              </p>

            </div>

          </div>

        </div>

      </section>
    </div>
  );
}