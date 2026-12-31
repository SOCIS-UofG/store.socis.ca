"use client";

import { useEffect, useState } from "react";
import { addToCart } from "./cart";

const SHOW_ADDED = 1200;

export function AddButton({ id }: { id: string }) {
  const [clicks, setClicks] = useState(0);
  const isAdded = clicks > 0;

  useEffect(() => {
    const timer = setTimeout(() => setClicks(0), SHOW_ADDED);

    return () => clearTimeout(timer);
  }, [clicks]);

  const handleClick = (): void => {
    addToCart(id);
    setClicks(clicks + 1);
  };

  return (
    <button type="button" className="button big" onClick={handleClick}>
      {isAdded ? "Added" : "Add to cart"}
    </button>
  );
}
