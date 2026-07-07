import { useSelector } from "react-redux";
import type { RootState } from "../store";

// Derive values from the cart slice with a selector.
export default function CartSummary() {
  const items = useSelector((state: RootState) => state.cart.items);

  // Derived data (total) is calculated from the selected slice.
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <p>
      {items.length} item(s) — ${total.toFixed(2)}
    </p>
  );
}
