import { CartLink } from "@/components/CartLink";
import { ProductGrid } from "@/components/ProductGrid";
import { getProducts } from "@/server/products";
import { Header } from "@/ui/Header";

export default async function StorePage() {
  const products = await getProducts();
  const isClosed = products.length === 0;

  return (
    <>
      <Header word="STORE" tools={isClosed ? undefined : <CartLink />}>
        {isClosed
          ? "We're restocking. Check back soon."
          : "Merch you'd actually wear to an 8:30."}
      </Header>
      {!isClosed && (
        <section className="band">
          <ProductGrid products={products} />
        </section>
      )}
    </>
  );
}
