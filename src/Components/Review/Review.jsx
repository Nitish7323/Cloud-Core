import CheckoutStepper from "../Checkout/CheckoutStepper";
import VerificationBanner from "./VerificationBanner";
import OrderDetails from "./OrderDetails";
import ReviewSummary from "./ReviewSummary";

const Review = () => {
  // Later this will come from Redux
  const verified = true;

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <CheckoutStepper currentStep={4} />

      <h1 className="mb-10 text-4xl font-bold text-gray-900">
        Review & Deploy
      </h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

        {/* Left Side */}

        <div className="space-y-8 lg:col-span-2">

          <VerificationBanner
            verified={verified}
          />

          <OrderDetails />

        </div>

        {/* Right Side */}

        <ReviewSummary
          verified={verified}
        />

      </div>

    </section>
  );
};

export default Review;