import { ProductGrid } from "@/components/ProductGrid";
import { PRODUCTS } from "@/components/products";
import { Header } from "@/ui/Header";

export default function StorePage() {
  return (
    <>
      <Header word="STORE">
        This is just a preview. Nothing&apos;s for sale yet.
      </Header>
      <section className="band">
        <ProductGrid products={PRODUCTS} />
      </section>
    </>
  );
}
