import { useSelector } from "react-redux";

const OrderDetails = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const mainServer = cartItems.find(
    (item) => item.category === "dedicated"
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Order Details
      </h2>

      <div className="divide-y divide-gray-200">

        {/* Configuration */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              Configuration
            </p>

            <p className="mt-1 font-semibold text-gray-900">
              {mainServer?.title ??
                mainServer?.name ??
                "Not Selected"}
            </p>

          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {mainServer?.category}
          </span>

        </div>

        {/* CPU */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              CPU
            </p>

            <p className="mt-1 font-semibold">
              {mainServer?.cpu} Cores
            </p>

          </div>

        </div>

        {/* RAM */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              Memory
            </p>

            <p className="mt-1 font-semibold">
              {mainServer?.ram} GB
            </p>

          </div>

        </div>

        {/* Storage */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              Storage
            </p>

            <p className="mt-1 font-semibold">
              {mainServer?.storage} GB
            </p>

          </div>

        </div>

        {/* Network */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              Network
            </p>

            <p className="mt-1 font-semibold">
              {mainServer?.network} Gbps
            </p>

          </div>

        </div>

        {/* Status */}

        <div className="flex items-center justify-between py-4">

          <div>

            <p className="text-sm text-gray-500">
              Status
            </p>

            <p className="mt-1 font-semibold text-green-600">
              Verified
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default OrderDetails;