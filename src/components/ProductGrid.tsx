import { ProductTile } from "@/ui/ProductTile";
import { formatPrice, type Product } from "./product";

const MOST_IN_THREE = 3;

export function ProductGrid({ products }: { products: Product[] }) {
  const columns = products.length > MOST_IN_THREE ? "four" : "three";

  return (
    <div className={`grid ${columns} shelf`}>
      {products.map(({ id, name, image, cents, currency }) => (
        <ProductTile
          key={id}
          href={`/product/${id}`}
          product={{ name, image, price: formatPrice(cents, currency) }}
        />
      ))}
    </div>
  );
}
