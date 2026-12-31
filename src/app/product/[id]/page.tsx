import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/ProductGrid";
import { type Product, PRODUCTS } from "@/components/products";
import { Goods } from "@/ui/Goods";

const COUNT_OTHERS = 3;

interface PageProps {
  params: Promise<{ id: string }>;
}

async function findProduct(
  params: PageProps["params"],
): Promise<Product | undefined> {
  const { id } = await params;

  return PRODUCTS.find((product) => product.id === id);
}

export function generateStaticParams(): { id: string }[] {
  return PRODUCTS.map(({ id }) => ({ id }));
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

  const others = PRODUCTS.filter((other) => other !== product);

  return (
    <>
      <section className="halves below-nav">
        <div className="showcase">
          <Goods name={product.name} />
        </div>
        <div className="details">
          <h1>{product.name}</h1>
          <p>This is just a preview. You can&apos;t buy it yet.</p>
          <div className="row">
            <Link className="button big" href="/">
              Back to the store
            </Link>
          </div>
        </div>
      </section>
      <section className="band">
        <h2 className="title">Goes well with</h2>
        <ProductGrid products={others.slice(0, COUNT_OTHERS)} />
      </section>
    </>
  );
}
