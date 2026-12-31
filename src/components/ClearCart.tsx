"use client";

import { useEffect } from "react";
import { clearCart } from "./cart";

/** Empties the cart once it's paid for. */
export function ClearCart() {
  useEffect(clearCart, []);

  return null;
}
