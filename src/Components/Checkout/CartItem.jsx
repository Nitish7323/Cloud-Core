import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "../../Utils/CartSlice";

import { useDispatch } from "react-redux";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            {item.title}
          </h2>

          <p className="mt-1 text-gray-500">
            {item.subtitle}
          </p>

          <div className="mt-3 flex gap-2">

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              {item.category}
            </span>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
              {item.billing}
            </span>

          </div>

        </div>

        <button
          onClick={() => dispatch(removeItem(item.cartId))}
          className="text-red-500 hover:text-red-700"
        >
          Remove
        </button>

      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

        {item.specifications?.map((spec) => (
          <div
            key={spec.label}
            className="rounded-lg bg-gray-50 p-4"
          >
            <p className="text-xs uppercase text-gray-500">
              {spec.label}
            </p>

            <p className="mt-1 font-semibold">
              {spec.value}
            </p>

          </div>
        ))}

      </div>

      <div className="mt-8 flex items-center justify-between border-t pt-6">

        <div className="flex items-center gap-3">

          <button
            onClick={() =>
              dispatch(decreaseQuantity(item.cartId))
            }
            className="flex h-9 w-9 items-center justify-center rounded border"
          >
            -
          </button>

          <span className="w-6 text-center font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={() =>
              dispatch(increaseQuantity(item.cartId))
            }
            className="flex h-9 w-9 items-center justify-center rounded border"
          >
            +
          </button>

        </div>

        <div className="text-right">

          <p className="text-sm text-gray-500">
            Monthly Price
          </p>

          <h2 className="text-3xl font-bold text-blue-600">
            $
            {(
              item.selectedPrice *
              item.quantity
            ).toFixed(2)}
          </h2>

        </div>

      </div>

    </div>
  );
};

export default CartItem;