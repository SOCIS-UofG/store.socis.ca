import { PRODUCTS } from "@/components/products";

export const dynamic = "force-static";

/** The home page shows a few of these. */
export function GET(): Response {
  return Response.json(PRODUCTS);
}
