import "server-only";
import Stripe from "stripe";

let stripe: Stripe | null = null;

/** Waits with the key until somebody needs it, so the site can still be built without one. */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;

  if (!key) {
    throw new Error("STRIPE_SECRET_KEY isn't set");
  }

  stripe ??= new Stripe(key);

  return stripe;
}
