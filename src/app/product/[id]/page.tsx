import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { AddButton } from "@/components/AddButton";
import { CartLink } from "@/components/CartLink";
import { formatPrice, type Product } from "@/components/product";
import { ProductGrid } from "@/components/ProductGrid";
import { getProducts } from "@/server/products";
import { Goods } from "@/ui/Goods";

const COUNT_OTHERS = 3;

interface PageProps {
  params: Promise<{ id: string }>;
}

async function findProduct(
  params: PageProps["params"],
): Promise<Product | undefined> {
  const [{ id }, products] = await Promise.all([params, getProducts()]);

  return products.find((product) => product.id === id);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const product = await findProduct(params);

  return { title: product?.name };
}

export default async function ProductPage({ params }: PageProps) {
  const product = await findProduct(params);

  if (!product) {
    notFound();
  }

  const { id, name, description, image, cents, currency } = product;
  const others = (await getProducts())
    .filter((other) => other.id !== id)
    .slice(0, COUNT_OTHERS);

  return (
    <>
      <section className="halves below-nav">
        <div className="showcase">
          <Goods name={name} image={image} />
        </div>
        <div className="details">
          <p className="when">{formatPrice(cents, currency)}</p>
          <h1>{name}</h1>
          {description && <p>{description}</p>}
          <div className="row">
            <AddButton id={id} />
            <CartLink isPlain />
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="band">
          <h2 className="title">Goes well with</h2>
          <ProductGrid products={others} />
        </section>
      )}
    </>
  );
}
