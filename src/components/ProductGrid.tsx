import { ProductTile } from "@/ui/ProductTile";
import { type Product } from "./products";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid three shelf">
      {products.map(({ id, name }) => (
        <ProductTile key={id} href={`/product/${id}`} name={name} />
      ))}
    </div>
  );
}
