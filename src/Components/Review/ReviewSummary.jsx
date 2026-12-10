import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ReviewSummary = ({ verified = true }) => {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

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
    <aside className="space-y-6">

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-2xl font-bold">
          Summary
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span className="text-gray-500">
              Subtotal
            </span>

            <span className="font-semibold">
              ₹{subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              GST (18%)
            </span>

            <span className="font-semibold">
              ₹{gst.toFixed(2)}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold">

            <span>Total</span>

            <span className="text-blue-600">
              ₹{total.toFixed(2)}
            </span>

          </div>

        </div>

        <button
          disabled={!verified}
          onClick={() => navigate("/success")}
          className={`mt-8 w-full rounded-lg py-3 font-semibold transition ${
            verified
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "cursor-not-allowed bg-gray-300 text-gray-500"
          }`}
        >
          {verified
            ? "Deploy Infrastructure"
            : "Fix Requirements to Deploy"}
        </button>

        <p className="mt-4 text-center text-sm text-gray-500">
          {verified
            ? "Ready for deployment."
            : "Action disabled until verification is complete."}
        </p>

      </div>

      <div className="rounded-xl border border-gray-200 bg-blue-50 p-5">

        <h3 className="font-bold text-gray-900">
          Need Help?
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          Our support engineers are available 24/7 to assist with
          deployment and verification.
        </p>

        <button className="mt-5 w-full rounded-lg border border-blue-600 py-3 font-semibold text-blue-600 hover:bg-blue-600 hover:text-white transition">
          Contact Support
        </button>

      </div>

    </aside>
  );
};

export default ReviewSummary;