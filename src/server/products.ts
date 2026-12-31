import "server-only";
import { unstable_cache } from "next/cache";
import { type Product } from "@/components/product";
import { getStripe } from "./stripe";

/** The Stripe prices we sell. Names, prices and photos all come from Stripe. */
const PRICE_IDS = [
  "price_1OsVzICffd2qTSKTM0f7ejN7",
  "price_1OsW1TCffd2qTSKTCsRI2Fva",
  "price_1OsW2fCffd2qTSKTfQqded29",
  "price_1OsW3mCffd2qTSKTlFIdqKrb",
  "price_1OsW4uCffd2qTSKTwgfKMtuM",
  "price_1OsW5uCffd2qTSKTPjUMKU52",
  "price_1OsW6yCffd2qTSKTJFIxSHHt",
  "price_1OsW82Cffd2qTSKTMxQr9zbo",
];

const REFRESH_SECONDS = 300;

async function fetchProduct(priceId: string): Promise<Product | null> {
  const price = await getStripe().prices.retrieve(priceId, {
    expand: ["product"],
  });
  const { product, unit_amount: cents, currency, active } = price;
  const isGone = typeof product === "string" || product.deleted;

  if (isGone || !active || !product.active || cents === null) {
    return null;
  }

  return {
    id: priceId,
    name: product.name,
    description: product.description,
    image: product.images[0] ?? null,
    cents,
    currency,
  };
}

const fetchProducts = unstable_cache(
  async () => {
    const products = await Promise.all(PRICE_IDS.map(fetchProduct));

    return products.filter((product) => product !== null);
  },
  ["products"],
  { revalidate: REFRESH_SECONDS },
);

/** An empty store when Stripe doesn't answer, instead of a broken page. */
export async function getProducts(): Promise<Product[]> {
  try {
    return await fetchProducts();
  } catch (error) {
    console.error("Couldn't get the products from Stripe", error);

    return [];
  }
}
