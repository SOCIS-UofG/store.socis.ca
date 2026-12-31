"use client";

import Link from "next/link";
import { countItems, useCart } from "./cart";

export function CartLink({ isPlain = false }: { isPlain?: boolean }) {
  const count = countItems(useCart());

  return (
    <Link className={`button big${isPlain ? " plain" : ""}`} href="/cart">
      Cart ({count})
    </Link>
  );
}
