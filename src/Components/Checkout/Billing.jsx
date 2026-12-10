import BillingForm from "../BillingCycle/Billing/BillingForm";
import OrderSummary from "../Hardware/OrderSummary";

const Billing = () => {
  return (
    <div className="grid grid-cols-12 gap-6 p-15">

      <div className="col-span-8">
        <BillingForm />
      </div>

      <div className="col-span-4">
        <OrderSummary
          buttonText="Continue to Documentation"
          nextRoute="/docs"
        />
      </div>

    </div>
  );
};

export default Billing;