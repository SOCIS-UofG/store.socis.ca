"use client";

import Link from "next/link";
import { checkOut } from "@/server/actions";
import { ResultLine } from "@/ui/forms/ResultLine";
import { Select } from "@/ui/forms/Select";
import { useAction } from "@/ui/forms/useAction";
import { Goods } from "@/ui/Goods";
import { setCount, useCart } from "./cart";
import { MOST_OF_ONE } from "./cartSchema";
import { formatPrice, type Product } from "./product";

const COUNTS = Array.from({ length: MOST_OF_ONE }, (_, index) =>
  String(index + 1),
);

function CartLine({ product, count }: { product: Product; count: number }) {
  const { id, name, image, cents, currency } = product;

  return (
    <div className="line">
      <Goods name={name} image={image} />
      <h2>{name}</h2>
      <b>{formatPrice(cents * count, currency)}</b>
      <div className="row">
        <Select
          label={`How many of ${name}`}
          options={COUNTS}
          value={String(count)}
          onPick={(picked) => setCount(id, Number(picked))}
        />
        <button
          type="button"
          className="button plain"
          onClick={() => setCount(id, 0)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export function CartPage({ products }: { products: Product[] }) {
  const cart = useCart();
  const { run, isBusy, result } = useAction(checkOut);
  const lines = products.filter(({ id }) => cart[id]);
  const total = lines.reduce((sum, { id, cents }) => sum + cents * cart[id], 0);

  if (lines.length === 0) {
    return (
      <section className="band raised">
        <h2 className="title">Nothing in here yet.</h2>
        <Link className="button big" href="/">
          Go to the store
        </Link>
      </section>
    );
  }

  return (
    <section className="band raised">
      <div className="lines">
        {lines.map((product) => (
          <CartLine
            key={product.id}
            product={product}
            count={cart[product.id]}
          />
        ))}
      </div>
      <div className="total">
        <h2 className="title">{formatPrice(total, lines[0].currency)}</h2>
        <button
          type="button"
          className="button big"
          disabled={isBusy}
          onClick={() => run(cart)}
        >
          {isBusy ? "One second" : "Pay"}
        </button>
      </div>
      <ResultLine result={result} />
    </section>
  );
}
