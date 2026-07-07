import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import { addItem, removeItem, clearCart, type Product } from "./cartSlice";
import CartSummary from "./CartSummary";

// A small catalogue used to demonstrate dispatching cart actions.
const PRODUCTS: Product[] = [
  { id: 1, name: "Keyboard", price: 49.99 },
  { id: 2, name: "Mouse", price: 24.5 },
  { id: 3, name: "Monitor", price: 199.0 },
];

export default function CartExample() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items);

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            {product.name} — ${product.price.toFixed(2)}{" "}
            {/* addItem: adds the product (or bumps its qty if already present). */}
            <button onClick={() => dispatch(addItem(product))}>Add to cart</button>
          </li>
        ))}
      </ul>

      <h2>Cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} × {item.qty}{" "}
            {/* removeItem: removes the line by product id. */}
            <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
          </li>
        ))}
      </ul>

      <CartSummary />

      {/* clearCart: empties the whole cart. */}
      <button onClick={() => dispatch(clearCart())}>Clear cart</button>
    </div>
  );
}
