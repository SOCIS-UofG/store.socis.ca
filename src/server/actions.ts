"use server";

import { redirect } from "next/navigation";
import { cartSchema } from "@/components/cartSchema";
import { type Result } from "@/ui/forms/useAction";
import { SITES } from "@/ui/sites";
import { getProducts } from "./products";
import { getStripe } from "./stripe";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? SITES.store;

/** Only takes how many of what. The prices always come from Stripe. */
export async function checkOut(rawCart: unknown): Promise<Result> {
  const parsed = cartSchema.safeParse(rawCart);

  if (!parsed.success) {
    return { error: "Something's off with your cart. Empty it and try again." };
  }

  const products = await getProducts();
  const lineItems = products
    .filter(({ id }) => parsed.data[id])
    .map(({ id }) => ({ price: id, quantity: parsed.data[id] }));

  if (lineItems.length === 0) {
    return { error: "There's nothing in your cart that we still sell." };
  }

  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${BASE_URL}/thanks?session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${BASE_URL}/cart`,
  });

  if (!session.url) {
    throw new Error("Stripe didn't give us a page to pay on");
  }

  redirect(session.url);
}
