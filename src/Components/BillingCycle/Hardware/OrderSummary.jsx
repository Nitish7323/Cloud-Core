import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function OrderSummary({
  buttonText = "Continue",
  nextRoute = "/",
}) {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const mainServer = cartItems.find(
    (item) => item.category === "dedicated" || item.category === "vps"
  );

  const { subtotal, gst, total } = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) =>
        sum +
        Number(item.selectedPrice ?? 0) *
          Number(item.quantity ?? 1),
      0
    );

    const gst = subtotal * 0.18;

    return {
      subtotal,
      gst,
      total: subtotal + gst,
    };
  }, [cartItems]);

  return (
    <aside className="lg:col-span-4 p-10 relative px-4">
      <div className="sticky top-24 space-y-6">

        <div
          style={{
            backgroundColor: "#091c35",
            borderColor: "#374762",
          }}
          className="overflow-hidden rounded-xl border text-white shadow-xl"
        >

          {/* Header */}

          <div
            style={{ borderColor: "#374762" }}
            className="flex items-center justify-between border-b p-4"
          >
            <h2 className="text-lg font-bold">
              Order Summary
            </h2>

            <svg
              className="h-6 w-6 text-[#7484a3]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          {/* Content */}

          <div className="space-y-4 p-4">

            {/* Server */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <p
                  style={{ color: "#7484a3" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Server
                </p>

                <p className="mt-0.5 text-sm font-bold">
                  {mainServer?.title ??
                    mainServer?.name ??
                    "No Server Selected"}
                </p>

              </div>

              <span
                style={{ color: "#7484a3" }}
                className="text-sm font-medium"
              >
                ${subtotal.toFixed(2)}
              </span>

            </div>

            {/* CPU */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <p
                  style={{ color: "#7484a3" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  CPU
                </p>

                <p className="mt-0.5 text-sm font-bold">
                  {mainServer?.cpu}
                </p>

              </div>

              <span
                style={{ color: "#7484a3" }}
                className="text-sm font-medium"
              >
                Included
              </span>

            </div>

            {/* RAM */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <p
                  style={{ color: "#7484a3" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  RAM
                </p>

                <p className="mt-0.5 text-sm font-bold">
                  {mainServer?.ramtext ??
                    `${mainServer?.ram} GB`}
                </p>

              </div>

              <span
                style={{ color: "#7484a3" }}
                className="text-sm font-medium"
              >
                Included
              </span>

            </div>

            {/* Storage */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <p
                  style={{ color: "#7484a3" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Storage
                </p>

                <p className="mt-0.5 text-sm font-bold">
                  {mainServer?.storagetext ??
                    `${mainServer?.storage} GB`}
                </p>

              </div>

              <span
                style={{ color: "#7484a3" }}
                className="text-sm font-medium"
              >
                Included
              </span>

            </div>

            {/* Network */}

            <div className="flex items-start justify-between gap-4">

              <div>

                <p
                  style={{ color: "#7484a3" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Network
                </p>

                <p className="mt-0.5 text-sm font-bold">
                  {mainServer?.networktext ??
                    `${mainServer?.network} Gbps`}
                </p>

              </div>

              <span
                style={{ color: "#7484a3" }}
                className="text-sm font-medium"
              >
                Included
              </span>

            </div>

            <hr
              style={{ borderColor: "#374762" }}
            />

            {/* STOP HERE */}
                        {/* Pricing Summary */}

            <div className="pt-2 space-y-3">

              <div className="flex justify-between items-center">
                <span
                  style={{ color: "#7484a3" }}
                  className="text-sm font-medium"
                >
                  Subtotal
                </span>

                <span className="text-xl font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span
                  style={{ color: "#7484a3" }}
                  className="text-sm font-medium"
                >
                  GST (18%)
                </span>

                <span className="text-sm font-semibold">
                  ${gst.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center text-[#0090a9]">
                <span className="text-xs font-semibold">
                  Setup Fee
                </span>

                <span className="text-xs font-bold uppercase tracking-wider">
                  Waived
                </span>
              </div>

              <hr
                style={{ borderColor: "#374762" }}
              />

              <div className="flex justify-between items-center">

                <span className="text-lg font-bold">
                  Monthly Total
                </span>

                <span className="text-3xl font-extrabold">
                  ${total.toFixed(2)}
                </span>

              </div>

            </div>

            {/* Continue Button */}

            <button
              onClick={() => navigate(nextRoute)}
              style={{
                backgroundColor: "#0051d5",
                color: "#ffffff",
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold shadow-md shadow-blue-900/30 transition-transform duration-150 hover:scale-[0.98]"
            >
              {buttonText}

              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>

            </button>

          </div>

          {/* Footer */}

          <div
            style={{
              backgroundColor: "#374762",
            }}
            className="p-3 text-center"
          >
            <p
              style={{ color: "#dbe2f9" }}
              className="text-xs font-medium tracking-wide"
            >
              Estimated Provisioning Time:{" "}
              {mainServer?.provisioningTime ??
                "Instant Provisioning"}
            </p>
          </div>

        </div>

        {/* Support Card */}

        <div
          style={{
            backgroundColor: "#f1f3ff",
            borderColor: "#c5c6ce",
          }}
          className="rounded-xl border p-5 shadow-sm"
        >

          <h4
            style={{ color: "#141b2c" }}
            className="mb-1 text-sm font-bold"
          >
            Need Assistance?
          </h4>

          <p
            style={{ color: "#44474d" }}
            className="mb-4 text-xs leading-relaxed"
          >
            Our enterprise architects are available
            24/7 to help you configure the perfect
            environment.
          </p>

          <button
            style={{
              borderColor: "#0051d5",
              color: "#0051d5",
            }}
            className="w-full rounded-lg border bg-white py-2.5 text-xs font-bold transition-colors duration-150 hover:bg-blue-50"
          >
            Talk to an Expert
          </button>

        </div>

      </div>
    </aside>
  );
}