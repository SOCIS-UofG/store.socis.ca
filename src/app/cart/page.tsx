import { type Metadata } from "next";
import Link from "next/link";
import { CartPage } from "@/components/CartPage";
import { getProducts } from "@/server/products";
import { Header } from "@/ui/Header";

export const metadata: Metadata = { title: "Cart" };

export default async function Page() {
  const products = await getProducts();

  return (
    <>
      <Header
        word="CART"
        tools={
          <Link className="button big plain" href="/">
            Keep looking
          </Link>
        }
      >
        You pay on Stripe. We never see your card.
      </Header>
      <CartPage products={products} />
    </>
  );
}
