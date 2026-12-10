import { useSelector } from "react-redux";

import CheckoutStepper from "../Components/Checkout/CheckoutStepper";
import CartSection from "../Components/Checkout/CartSection";
import OrderSummary from "../Components/BillingCycle/Hardware/OrderSummary";
import RecommendedProducts from "../Components/Checkout/RecommendedProducts";

const Carts = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <CheckoutStepper currentStep={0} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">

        <div className="lg:col-span-2">
          <CartSection items={cartItems} />
        </div>

        <OrderSummary
          items={cartItems}
          buttonText="Continue"
          nextRoute="/hardware"
        />

      </div>

      {/* <RecommendedProducts /> */}

    </section>
  );
};

export default Carts;