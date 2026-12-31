import { formatPrice } from "@/components/product";
import { getProducts } from "@/server/products";

/** The home page on socis.ca shows a few of these. */
export async function GET(): Promise<Response> {
  const products = await getProducts();

  return Response.json(
    products.map(({ id, name, image, cents, currency }) => ({
      id,
      name,
      image,
      price: formatPrice(cents, currency),
    })),
  );
}
