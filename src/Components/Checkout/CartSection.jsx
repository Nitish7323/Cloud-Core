import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";

const CartSection = ({ items }) => {
  if (!items || items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="space-y-6">
      {items.map((item) => (
        <CartItem
          key={item.cartId}
          item={item}
        />
      ))}
    </div>
  );
};

export default CartSection;